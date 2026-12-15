/**
 * @jest-environment jsdom
 */

// Mock global looker object before importing report_table
const mockAdd = jest.fn();
global.looker = {
  plugins: {
    visualizations: {
      add: mockAdd,
    },
  },
};

// Mock CSS imports required by report_table.js
jest.mock('./theme_traditional.css', () => ({ use: jest.fn(), unuse: jest.fn() }), { virtual: true });
jest.mock('./theme_looker.css', () => ({ use: jest.fn(), unuse: jest.fn() }), { virtual: true });
jest.mock('./theme_contemporary.css', () => ({ use: jest.fn(), unuse: jest.fn() }), { virtual: true });
jest.mock('./layout_fixed.css', () => ({ use: jest.fn(), unuse: jest.fn() }), { virtual: true });
jest.mock('./layout_auto.css', () => ({ use: jest.fn(), unuse: jest.fn() }), { virtual: true });

require('./report_table');

describe('report_table visualization plugin', () => {
  let vizPlugin;
  let element;
  let mockDone;
  let mockTrigger;

  beforeEach(() => {
    expect(mockAdd).toHaveBeenCalled();
    vizPlugin = mockAdd.mock.calls[0][0];
    
    element = document.createElement('div');
    element.getBoundingClientRect = () => ({
      x: 0,
      y: 0,
      width: 800,
      height: 600,
      top: 0,
      left: 0,
      right: 800,
      bottom: 600,
    });
    
    // Create visualization container elements
    vizPlugin.create(element, {});

    mockDone = jest.fn();
    mockTrigger = jest.fn();
    vizPlugin.clearErrors = jest.fn();
    vizPlugin.addError = jest.fn();
    vizPlugin.trigger = mockTrigger;
  });

  describe('defensive done() callback execution', () => {
    test('should call done() when queryResponse has pivots but no measures, supermeasures, or dimensions', async () => {
      const queryResponse = {
        fields: {
          pivots: [{ name: 'p1' }],
          measure_like: [],
          dimension_like: [],
        },
      };
      const data = [{ 'd1': { value: 'val1' } }];

      await vizPlugin.updateAsync(data, element, {}, queryResponse, {}, mockDone);

      expect(vizPlugin.addError).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Empty Pivot(s)' })
      );
      expect(mockDone).toHaveBeenCalledTimes(1);
    });

    test('should render visible dimensions and call done() when queryResponse has pivots and dimensions but all measures and table calculations are hidden', async () => {
      const queryResponse = {
        fields: {
          pivots: [{ name: 'user.created_year', label: 'User Created Year' }],
          dimension_like: [
            { name: 'role.name', label: 'User Role Name', type: 'string' },
            { name: 'folders.name', label: 'Folders Name', type: 'string' },
          ],
          measure_like: [],
          supermeasure_like: [],
        },
        sorts: [],
        pivots: [{ key: '2021', data: {} }],
      };
      const data = [
        {
          'role.name': { value: 'Admin', rendered: 'Admin' },
          'folders.name': { value: 'Martino Buffolino', rendered: 'Martino Buffolino' },
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        { theme: 'traditional' },
        queryResponse,
        {},
        mockDone
      );

      expect(vizPlugin.addError).not.toHaveBeenCalled();
      expect(mockDone).toHaveBeenCalledTimes(1);
      expect(element.querySelector('#reportTable')).not.toBeNull();
    });

    test('should call done() when pivots count exceeds 2', async () => {
      const queryResponse = {
        fields: {
          pivots: [{ name: 'p1' }, { name: 'p2' }, { name: 'p3' }],
          measure_like: [{ name: 'm1' }],
          dimension_like: [{ name: 'd1' }],
        },
      };
      const data = [{ 'd1': { value: 'val1' } }];

      await vizPlugin.updateAsync(data, element, {}, queryResponse, {}, mockDone);

      expect(vizPlugin.addError).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Max Two Pivots' })
      );
      expect(mockDone).toHaveBeenCalledTimes(1);
    });

    test('should call done() when data is empty', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          measure_like: [{ name: 'm1' }],
          dimension_like: [{ name: 'd1' }],
        },
      };

      await vizPlugin.updateAsync([], element, {}, queryResponse, {}, mockDone);

      expect(vizPlugin.addError).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'No Results' })
      );
      expect(mockDone).toHaveBeenCalledTimes(1);
    });

    test('should call done() when queryResponse has no valid fields', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          measure_like: [],
          dimension_like: [],
        },
      };
      const data = [{ 'd1': { value: 'val1' } }];

      await vizPlugin.updateAsync(data, element, {}, queryResponse, {}, mockDone);

      expect(vizPlugin.addError).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'No Fields' })
      );
      expect(mockDone).toHaveBeenCalledTimes(1);
    });

    test('should call done() on successful render with valid data and fields', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            { name: 'dim1', label: 'Dimension 1', type: 'string' }
          ],
          measure_like: [
            { name: 'meas1', label: 'Measure 1', type: 'number', is_numeric: true }
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          dim1: { value: 'Category A', rendered: 'Category A' },
          meas1: { value: 100, rendered: '$100' },
        },
      ];

      await vizPlugin.updateAsync(data, element, { theme: 'traditional' }, queryResponse, {}, mockDone);

      expect(mockDone).toHaveBeenCalledTimes(1);
      expect(element.querySelector('#reportTable')).not.toBeNull();
    });

    test('should call done() even if an exception occurs during table rendering', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            { name: 'dim1', label: 'Dimension 1', type: 'string' }
          ],
          measure_like: [
            { name: 'meas1', label: 'Measure 1', type: 'number', is_numeric: true }
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          dim1: { value: 'Category A' },
          meas1: { value: 100 },
        },
      ];

      // Break element.querySelector to simulate an unexpected runtime error
      const brokenElement = {
        ...element,
        querySelector: () => { throw new Error('Simulated DOM failure'); },
        getBoundingClientRect: element.getBoundingClientRect,
      };

      await vizPlugin.updateAsync(data, brokenElement, { theme: 'traditional' }, queryResponse, {}, mockDone);

      expect(vizPlugin.addError).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'Rendering Error' })
      );
      expect(mockDone).toHaveBeenCalledTimes(1);
    });

    test('should render cleanly and call done() when details.print is set (PDF export mode)', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            { name: 'dim1', label: 'Dimension 1', type: 'string' }
          ],
          measure_like: [
            { name: 'meas1', label: 'Measure 1', type: 'number', is_numeric: true }
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          dim1: { value: 'PDF Test', rendered: 'PDF Test' },
          meas1: { value: 500, rendered: '$500' },
        },
      ];
      const details = { print: true };

      await vizPlugin.updateAsync(
        data,
        element,
        { theme: 'traditional', customTheme: 'animate' },
        queryResponse,
        details,
        mockDone
      );

      expect(mockDone).toHaveBeenCalledTimes(1);
      expect(element.querySelector('#reportTable')).not.toBeNull();
    });

    test('should render and call done() when pivoted measures are hidden (measure_like is empty) but supermeasure_like table calculations exist', async () => {
      const queryResponse = {
        fields: {
          pivots: [{ name: 'transactions.transaction_quarter', label: 'Transaction Quarter' }],
          dimension_like: [
            { name: 'products.brand', label: 'Brand', type: 'string' },
          ],
          measure_like: [],
          supermeasure_like: [
            {
              name: 'profit_calc',
              label: 'Profit Calc',
              type: 'number',
              is_numeric: true,
              is_table_calculation: true,
              can_pivot: false,
            },
          ],
        },
        sorts: [],
        pivots: [{ key: '2024-Q1', data: {} }],
      };
      const data = [
        {
          'products.brand': { value: 'Acme', rendered: 'Acme' },
          profit_calc: { value: 42.5, rendered: '$42.5K' },
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        { theme: 'traditional' },
        queryResponse,
        {},
        mockDone
      );

      expect(vizPlugin.addError).not.toHaveBeenCalled();
      expect(mockDone).toHaveBeenCalledTimes(1);
      expect(element.querySelector('#reportTable')).not.toBeNull();
    });

    test('should render and call done() when dimension_like and measure_like are empty but supermeasure_like has fields', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [],
          measure_like: [],
          supermeasure_like: [
            {
              name: 'super_calc',
              label: 'Super Calc',
              type: 'number',
              is_numeric: true,
              is_table_calculation: true,
            },
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          super_calc: { value: 99, rendered: '99' },
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        { theme: 'traditional' },
        queryResponse,
        {},
        mockDone
      );

      expect(vizPlugin.addError).not.toHaveBeenCalled();
      expect(mockDone).toHaveBeenCalledTimes(1);
      expect(element.querySelector('#reportTable')).not.toBeNull();
    });

    test('should render and call done() when both measure_like and supermeasure_like coexist on a pivoted query', async () => {
      const queryResponse = {
        fields: {
          pivots: [{ name: 'transactions.transaction_quarter', label: 'Transaction Quarter' }],
          dimension_like: [
            { name: 'products.brand', label: 'Brand', type: 'string' },
          ],
          measure_like: [
            {
              name: 'transactions.total_profit',
              label: 'Total Profit',
              type: 'number',
              is_numeric: true,
              can_pivot: true,
            },
          ],
          supermeasure_like: [
            {
              name: 'profit_calc',
              label: 'Profit Calc',
              type: 'number',
              is_numeric: true,
              is_table_calculation: true,
              can_pivot: false,
            },
          ],
        },
        sorts: [],
        pivots: [
          {
            key: '2024-Q1',
            metadata: { 'transactions.transaction_quarter': { value: '2024-Q1', rendered: '2024-Q1' } },
            sort_values: { 'transactions.transaction_quarter': '2024-Q1' },
            data: {},
          },
        ],
      };
      const data = [
        {
          'products.brand': { value: 'Acme', rendered: 'Acme' },
          'transactions.total_profit': {
            '2024-Q1': { value: 100, rendered: '$100' },
          },
          profit_calc: { value: 42.5, rendered: '$42.5K' },
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        { theme: 'traditional' },
        queryResponse,
        {},
        mockDone
      );

      expect(vizPlugin.addError).not.toHaveBeenCalled();
      expect(mockDone).toHaveBeenCalledTimes(1);
      expect(element.querySelector('#reportTable')).not.toBeNull();
    });

    test('should compute valid numeric col widths (not NaNpx) when minWidthForIndexColumns is enabled for 1-row and transposed tables', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            { name: 'dim1', label: 'Dimension 1', type: 'string' },
          ],
          measure_like: [
            { name: 'meas1', label: 'Measure 1', type: 'number', is_numeric: true },
          ],
        },
        sorts: [],
        pivots: [],
      };
      const singleRowData = [
        {
          dim1: { value: 'Single Row Category', rendered: 'Single Row Category' },
          meas1: { value: 100, rendered: '$100' },
        },
      ];

      await vizPlugin.updateAsync(
        singleRowData,
        element,
        { theme: 'traditional', minWidthForIndexColumns: true },
        queryResponse,
        {},
        mockDone
      );

      const flatCol = element.querySelector('#coldim1');
      expect(flatCol).not.toBeNull();
      expect(flatCol.style.width).not.toContain('NaN');

      await vizPlugin.updateAsync(
        singleRowData,
        element,
        {
          theme: 'traditional',
          minWidthForIndexColumns: true,
          transposeTable: true,
        },
        queryResponse,
        {},
        mockDone
      );

      const transposedCol = element.querySelector('#colfield');
      expect(transposedCol).not.toBeNull();
      expect(transposedCol.style.width).not.toContain('NaN');
      expect(
        element.querySelectorAll('#reportTable tbody tr').length
      ).toBe(1);
      expect(parseInt(transposedCol.style.width, 10)).toBeGreaterThan(25);
    });
  });

  describe('header tooltip text rendering', () => {
    test('renders transposed header dimension values as plain text on mouseover', async () => {
      const markupValue = '<b>Widget</b> & "Item"';
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            {name: 'products.name', label: 'Product Name', type: 'string'},
          ],
          measure_like: [
            {
              name: 'orders.count',
              label: 'Order Count',
              type: 'number',
              is_numeric: true,
            },
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          'products.name': {value: markupValue, rendered: markupValue},
          'orders.count': {value: 42, rendered: '42'},
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        {theme: 'traditional', transposeTable: true},
        queryResponse,
        {},
        mockDone
      );

      const headers = Array.from(element.querySelectorAll('#reportTable thead th'));
      const transposedHeader = headers.find(
        th => th.textContent === markupValue
      );
      expect(transposedHeader).toBeDefined();

      transposedHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 20, clientY: 30})
      );

      const tooltip = element.querySelector('#tooltip');
      expect(tooltip.classList.contains('hidden')).toBe(false);
      expect(tooltip.textContent).toBe(markupValue);
      expect(tooltip.children.length).toBe(0);
    });

    test('renders column header labels as plain text on hover and drag start', async () => {
      const markupLabel = '<i>Region</i> & <Area>';
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            {name: 'users.region', label: markupLabel, type: 'string'},
          ],
          measure_like: [
            {
              name: 'orders.count',
              label: 'Count',
              type: 'number',
              is_numeric: true,
            },
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          'users.region': {value: 'West', rendered: 'West'},
          'orders.count': {value: 10, rendered: '10'},
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        {theme: 'traditional'},
        queryResponse,
        {},
        mockDone
      );

      const headers = Array.from(element.querySelectorAll('#reportTable thead th'));
      const regionHeader = headers.find(th => th.textContent === markupLabel);
      expect(regionHeader).toBeDefined();

      regionHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 15, clientY: 25})
      );

      const tooltip = element.querySelector('#tooltip');
      expect(tooltip.classList.contains('hidden')).toBe(false);
      expect(tooltip.textContent).toBe(markupLabel);
      expect(tooltip.children.length).toBe(0);

      regionHeader.dispatchEvent(
        new MouseEvent('mouseout', {bubbles: true})
      );
      expect(tooltip.classList.contains('hidden')).toBe(true);

      document.body.appendChild(element);
      try {
        regionHeader.dispatchEvent(
          new MouseEvent('mousedown', {
            bubbles: true,
            button: 0,
            view: window,
            clientX: 15,
            clientY: 25,
          })
        );
        expect(tooltip.classList.contains('hidden')).toBe(false);
        expect(tooltip.textContent).toBe(markupLabel);
        expect(tooltip.children.length).toBe(0);

        window.dispatchEvent(
          new MouseEvent('mouseup', {bubbles: true, view: window})
        );
        expect(tooltip.classList.contains('hidden')).toBe(true);
      } finally {
        element.remove();
      }
    });

    test('clears and hides header tooltip cleanly when a header cell label is empty or nullish', async () => {
      const queryResponse = {
        fields: {
          pivots: [],
          dimension_like: [
            {name: 'products.name', label: 'Product Name', type: 'string'},
          ],
          measure_like: [
            {
              name: 'orders.count',
              label: 'Order Count',
              type: 'number',
              is_numeric: true,
            },
          ],
        },
        sorts: [],
        pivots: [],
      };
      const data = [
        {
          'products.name': {value: 'First', rendered: 'First'},
          'orders.count': {value: 1, rendered: '1'},
        },
        {
          'products.name': {value: '', rendered: ''},
          'orders.count': {value: 2, rendered: '2'},
        },
        {
          'products.name': {value: null, rendered: null},
          'orders.count': {value: 3, rendered: '3'},
        },
        {
          'products.name': {value: 0, rendered: '0'},
          'orders.count': {value: 4, rendered: '4'},
        },
      ];

      await vizPlugin.updateAsync(
        data,
        element,
        {theme: 'traditional', transposeTable: true},
        queryResponse,
        {},
        mockDone
      );

      const headers = Array.from(element.querySelectorAll('#reportTable thead th'));
      const firstHeader = headers.find(th => th.textContent === 'First');
      const emptyHeader = headers.find(th => th.textContent === '');
      const nullSymbolHeader = headers.find(th => th.textContent === '∅');
      const zeroHeader = headers.find(th => th.textContent === '0');
      expect(firstHeader).toBeDefined();
      expect(emptyHeader).toBeDefined();
      expect(nullSymbolHeader).toBeDefined();
      expect(zeroHeader).toBeDefined();

      const tooltip = element.querySelector('#tooltip');

      firstHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 10, clientY: 10})
      );
      expect(tooltip.classList.contains('hidden')).toBe(false);
      expect(tooltip.textContent).toBe('First');

      // Empty string label clears text and keeps tooltip hidden
      emptyHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 20, clientY: 20})
      );
      expect(tooltip.textContent).toBe('');
      expect(tooltip.classList.contains('hidden')).toBe(true);
      expect(tooltip.children.length).toBe(0);

      // Looker null cell renders the null symbol cleanly
      nullSymbolHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 25, clientY: 25})
      );
      expect(tooltip.textContent).toBe('∅');
      expect(tooltip.classList.contains('hidden')).toBe(false);

      // Numeric 0 label stays visible
      zeroHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 30, clientY: 30})
      );
      expect(tooltip.textContent).toBe('0');
      expect(tooltip.classList.contains('hidden')).toBe(false);

      // Explicit null and undefined HeaderCell.label values clear and hide tooltip
      for (const nullishLabel of [null, undefined]) {
        firstHeader.dispatchEvent(
          new MouseEvent('mouseover', {bubbles: true, clientX: 10, clientY: 10})
        );
        expect(tooltip.classList.contains('hidden')).toBe(false);

        emptyHeader.__data__.label = nullishLabel;
        emptyHeader.dispatchEvent(
          new MouseEvent('mouseover', {bubbles: true, clientX: 20, clientY: 20})
        );
        expect(tooltip.textContent).toBe('');
        expect(tooltip.classList.contains('hidden')).toBe(true);
        expect(tooltip.children.length).toBe(0);
      }

      // Drag start with nullish header label clears and hides tooltip
      firstHeader.dispatchEvent(
        new MouseEvent('mouseover', {bubbles: true, clientX: 10, clientY: 10})
      );
      expect(tooltip.classList.contains('hidden')).toBe(false);

      const originalGetter = emptyHeader.__data__.column.getHeaderCellLabelByType;
      emptyHeader.__data__.column.getHeaderCellLabelByType = () => undefined;
      document.body.appendChild(element);
      try {
        emptyHeader.dispatchEvent(
          new MouseEvent('mousedown', {
            bubbles: true,
            button: 0,
            view: window,
            clientX: 20,
            clientY: 20,
          })
        );
        expect(tooltip.textContent).toBe('');
        expect(tooltip.classList.contains('hidden')).toBe(true);
        expect(tooltip.children.length).toBe(0);

        window.dispatchEvent(
          new MouseEvent('mouseup', {bubbles: true, view: window})
        );
      } finally {
        emptyHeader.__data__.column.getHeaderCellLabelByType = originalGetter;
        element.remove();
      }
    });
  });
});
