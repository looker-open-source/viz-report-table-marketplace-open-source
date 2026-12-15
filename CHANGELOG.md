# Changelog

## [1.1.8](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.7...v1.1.8) (2026-12-15)


### Bug Fixes

* standardize column header tooltip rendering ([#109](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/109)) ([a25dc39](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/a25dc39bdc5272bc2e8a7978b5742ee2602e87e7))

## [1.1.7](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.6...v1.1.7) (2026-11-04)


### Bug Fixes

* support hidden pivoted measures with supermeasures and resolve subtotal, row-span, and transpose edge cases  ([#103](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/103)) ([acd2ae3](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/acd2ae3389009df98ea15ddda09f7a3ea9f90463))

## [1.1.6](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.5...v1.1.6) (2026-10-21)


### Bug Fixes

* preserve LookML-hidden fields, fix transpose/subtotal regressions, and add defensive fallbacks (b/568342728) ([#98](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/98)) ([871286b](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/871286bd7768928f88648cb2524a62eeaa74a3a3))

## [1.1.5](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.4...v1.1.5) (2026-09-23)


### Bug Fixes

* resolve blank render on dashboards with hidden measures and pivoted fields ([#96](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/96)) ([807cf7c](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/807cf7cba0b7c68700df695d150d21870dd342ec))
* resolve PDF export rendering hangups, scope selectors, upgrade dependencies and add unit test ([#93](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/93)) ([9d6081b](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/9d6081b1a5affd8cca7ab3ba4db76520677561c9))

## [1.1.4](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.3...v1.1.4) (2026-08-19)


### Bug Fixes

* resolve hidden measure pivot check and disappearing viz bug ([#87](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/87)) ([b8ca420](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/b8ca4203d5a18ff23b210189282485caf57768fc))
* resolve visualization blank screen crash when switching back from other viz ([#90](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/90)) ([315f70e](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/315f70e730bb8676c072c0e60c3b80e22e68e17f))

## [1.1.3](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.2...v1.1.3) (2026-05-29)


### Bug Fixes

* blank tiles in pdf mitigation  ([#81](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/81)) ([9b27ca3](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/9b27ca38f4a88b70db55703a4d799c88c365a6db))
* **fix:** visualization not being rendered correctly in PDF delivery schedule fix ([#71](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/71)) ([670585e](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/670585ecbf82d2316e8798624a1f077fadda4bb4))
* update manifest.lkml to point to GCP CDN ([#83](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/83)) ([d553943](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/d553943aa48e33089277a4ffa6cdc2ed3b4bebc1))

## [1.1.2](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.1...v1.1.2) (2025-05-21)


### Bug Fixes

* **bug:** Value format column subtotal issue ([#67](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/67)) ([039ca62](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/039ca6246890a3718f84502181bae5d5bd50fa32))

## [1.1.1](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.1.0...v1.1.1) (2025-04-22)


### Bug Fixes

* **bug:** blank screen showing up with merged query value ([#65](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/65)) ([c95212e](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/c95212e0f79ab5811d6caa2fed5f3623954ee4c2))
* **bug:** Value Format in Table Report Visualization Col and Row Subtotal Issue ([#64](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/64)) ([2600907](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/26009079a546b52407863fc717fd4ab8803b3e16))

## [1.1.0](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/compare/v1.0.0...v1.1.0) (2024-10-22)


### Features

* **view:** adding tooltips to headers and align them to the left ([#60](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/60)) ([93a0a86](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/93a0a86d47686673181b6d6031d3688c2041a664))

## 1.0.0 (2024-02-06)


### Features

* add unit testing library as dependency ([#26](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/26)) ([e9e4e4b](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/e9e4e4bf74505e591cfec57177e6bbfa4bd1fd43))
* adds scripts to make it easier to build and format ([e3079a3](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/e3079a3b323eecb332c68d99e60b6e3436d5119c))


### Bug Fixes

* Added no results message using looker API ([ec27ab5](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/ec27ab5186489cbfcaad5f29d85dc7a4ddd5309e))
* Build failing due to unsupported syntax. ([#53](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/53)) ([6be02ac](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/6be02ac3bd582846a04ce59af04368d71028e3a7))
* clean up stack trace for ERR_OSSL_EVP_UNSUPPORTED error in readme ([1d8e6dc](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/1d8e6dce02bdbf429c981618c766668d9e187c5c))
* Fixed No Results header position and updated build ([cf14e06](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/cf14e065f15a1b482dca0c5e0a1671d856be7487))
* No result message styling ([#23](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/23)) ([ea68b10](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/ea68b10e3524d10e3f8bc0d7c12552c5631c747c))
* Remove format for zero values to avoid rendered value to be blank ([#49](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/issues/49)) ([c68e27a](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/c68e27a4717f81578dc6a5634ef98ddd1e5bddea))
* Removed old no results message logic ([10a0e42](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/10a0e429cc641cf9704f2f7ac92b23cb14c55188))


### Reverts

* undo changes for sort column series order ([e4db791](https://github.com/looker-open-source/viz-report-table-marketplace-open-source/commit/e4db79162ec6a7b50f25c8ed7e26b04eac80cc20))
