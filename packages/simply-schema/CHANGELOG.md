# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.0.2](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-schema@1.0.1...@simplysf/simply-schema@1.0.2) (2026-12-27)

**Note:** Version bump only for package @simplysf/simply-schema

## [1.0.1](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-schema@1.0.0...@simplysf/simply-schema@1.0.1) (2026-12-24)

**Note:** Version bump only for package @simplysf/simply-schema

## [1.0.0](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-schema@0.5.0...@simplysf/simply-schema@1.0.0) (2026-12-24)

### Features

- move the remaining 0.x plugins to a 1.0.0 baseline ([#213](https://github.com/SimplySF/simply-plugins/issues/213)) ([7a3629a](https://github.com/SimplySF/simply-plugins/commit/7a3629a00318e6ace3c149fa38d2a4246412d3d9))

# [0.5.0](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.10...%40simplysf%2Fsimply-schema%400.5.0) (2026-12-24)

### Features

- **simply-cicd:** add --target-org and --target-dev-hub, and move to the 1.x core libraries ([#210](https://github.com/SimplySF/simply-plugins/issues/210)) ([76d5d25](https://github.com/SimplySF/simply-plugins/commit/76d5d251f73f8ad82f2a263155ddd6bb03a94cef))

## [0.4.10](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.9...%40simplysf%2Fsimply-schema%400.4.10) (2026-12-21)

### Bug Fixes

- **deps:** bump @simplysf/simply-core from 1.7.0 to 1.13.3 ([#204](https://github.com/SimplySF/simply-plugins/issues/204)) ([eda10b6](https://github.com/SimplySF/simply-plugins/commit/eda10b656b2e8ec0ca1875d5d6ae3dc681f093bc))

## [0.4.9](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.8...%40simplysf%2Fsimply-schema%400.4.9) (2026-12-21)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.4.8](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.7...%40simplysf%2Fsimply-schema%400.4.8) (2026-12-15)

### Bug Fixes

- **deps:** bump @simplysf/simply-schema-core from 0.2.5 to 0.2.6 ([#196](https://github.com/SimplySF/simply-plugins/issues/196)) ([e7f7fed](https://github.com/SimplySF/simply-plugins/commit/e7f7fed377d5c8c6cdbab6fbe55994bc496c6d9b))

## [0.4.7](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.6...%40simplysf%2Fsimply-schema%400.4.7) (2026-12-07)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.4.6](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.5...%40simplysf%2Fsimply-schema%400.4.6) (2026-11-16)

### Bug Fixes

- **deps:** bump handlebars from 4.7.9 to 4.7.10 ([#150](https://github.com/SimplySF/simply-plugins/issues/150)) ([48d71fc](https://github.com/SimplySF/simply-plugins/commit/48d71fc4d269590ae2d845aaa7f87db8b921205d))

## [0.4.5](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.4...%40simplysf%2Fsimply-schema%400.4.5) (2026-11-12)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.4.4](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.3...%40simplysf%2Fsimply-schema%400.4.4) (2026-11-10)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.4.3](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.2...%40simplysf%2Fsimply-schema%400.4.3) (2026-11-06)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.4.2](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.1...%40simplysf%2Fsimply-schema%400.4.2) (2026-10-28)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.4.1](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.4.0...%40simplysf%2Fsimply-schema%400.4.1) (2026-10-26)

### Bug Fixes

- **deps:** bump csv-parse from 7.0.2 to 7.0.3 ([#104](https://github.com/SimplySF/simply-plugins/issues/104)) ([0badfeb](https://github.com/SimplySF/simply-plugins/commit/0badfebbf03fddd2b11d915f1f089c0868215800))

# [0.4.0](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.34...%40simplysf%2Fsimply-schema%400.4.0) (2026-10-22)

- fix(deps)!: bump @simplysf core packages to their latest versions (#101), closes [#101](https://github.com/SimplySF/simply-plugins/issues/101)

### BREAKING CHANGES

- simply-cicd's check-permission-sets now loads
  .psbuild.json files with simply-permissions-core 0.10.0, so config
  overrides must use the PermissionSet metadata names (objectPermissions,
  fieldPermissions, tabSettings, viewAllRecords, modifyAllRecords, and tab
  visibility). Files with the old names fail with a "renamed to" message,
  as they already do in simply-permissions 3.0.0.

## [0.3.34](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.33...%40simplysf%2Fsimply-schema%400.3.34) (2026-10-14)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.33](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.32...%40simplysf%2Fsimply-schema%400.3.33) (2026-10-14)

### Bug Fixes

- ship oclif.manifest.json with every plugin ([#65](https://github.com/SimplySF/simply-plugins/issues/65)) ([fb62440](https://github.com/SimplySF/simply-plugins/commit/fb6244073d6b55f43b83c6ecaa219aae29a4ec8e))

## [0.3.32](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.31...%40simplysf%2Fsimply-schema%400.3.32) (2026-10-13)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.31](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.30...%40simplysf%2Fsimply-schema%400.3.31) (2026-09-28)

### Bug Fixes

- **deps:** bump @simplysf/simply-core from 1.5.1 to 1.6.7 ([#46](https://github.com/SimplySF/simply-plugins/issues/46)) ([5e241cc](https://github.com/SimplySF/simply-plugins/commit/5e241cc94a003f0f8aee87b4c0d0a6e0be42fb32))

## [0.3.30](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.29...%40simplysf%2Fsimply-schema%400.3.30) (2026-09-18)

### Bug Fixes

- **deps:** bump @simplysf/simply-schema-core from 0.1.0 to 0.2.3 ([#35](https://github.com/SimplySF/simply-plugins/issues/35)) ([6d3e551](https://github.com/SimplySF/simply-plugins/commit/6d3e5517181eac15cb369bb4a85e434c64443f87))

## [0.3.29](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.28...%40simplysf%2Fsimply-schema%400.3.29) (2026-09-11)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.28](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.27...%40simplysf%2Fsimply-schema%400.3.28) (2026-09-09)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.27](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.26...%40simplysf%2Fsimply-schema%400.3.27) (2026-09-09)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.26](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.25...%40simplysf%2Fsimply-schema%400.3.26) (2026-09-06)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.25](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.24...%40simplysf%2Fsimply-schema%400.3.25) (2026-09-03)

### Bug Fixes

- **docs:** repoint docs site and package docs from simply-node to simply-plugins ([#17](https://github.com/SimplySF/simply-plugins/issues/17)) ([0957e72](https://github.com/SimplySF/simply-plugins/commit/0957e72c110f94fb7ef0d1d7940ae35c4c98d814))

## [0.3.24](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.23...%40simplysf%2Fsimply-schema%400.3.24) (2026-09-03)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.23](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-schema%400.3.22...%40simplysf%2Fsimply-schema%400.3.23) (2026-09-03)

### Bug Fixes

- correct repository.url/homepage/bugs to point at simply-plugins ([#9](https://github.com/SimplySF/simply-plugins/issues/9)) ([9b64939](https://github.com/SimplySF/simply-plugins/commit/9b649390589c26e1333176ffec24b5fe9ad41dc9))

## [0.3.22](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.21...%40simplysf%2Fsimply-schema%400.3.22) (2026-09-02)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.21](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.20...%40simplysf%2Fsimply-schema%400.3.21) (2026-09-01)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.20](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.19...%40simplysf%2Fsimply-schema%400.3.20) (2026-08-31)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.19](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.18...%40simplysf%2Fsimply-schema%400.3.19) (2026-08-30)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.18](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.17...%40simplysf%2Fsimply-schema%400.3.18) (2026-08-27)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.17](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.16...%40simplysf%2Fsimply-schema%400.3.17) (2026-08-24)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.16](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.15...%40simplysf%2Fsimply-schema%400.3.16) (2026-08-21)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.15](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.14...%40simplysf%2Fsimply-schema%400.3.15) (2026-08-21)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.14](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.13...%40simplysf%2Fsimply-schema%400.3.14) (2026-08-20)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.13](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.12...%40simplysf%2Fsimply-schema%400.3.13) (2026-08-20)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.12](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.11...%40simplysf%2Fsimply-schema%400.3.12) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.11](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.10...%40simplysf%2Fsimply-schema%400.3.11) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.10](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.9...%40simplysf%2Fsimply-schema%400.3.10) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.9](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.8...%40simplysf%2Fsimply-schema%400.3.9) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.8](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.7...%40simplysf%2Fsimply-schema%400.3.8) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.7](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.6...%40simplysf%2Fsimply-schema%400.3.7) (2026-08-17)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.6](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.5...%40simplysf%2Fsimply-schema%400.3.6) (2026-08-17)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.5](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.4...%40simplysf%2Fsimply-schema%400.3.5) (2026-08-17)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.4](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.3...%40simplysf%2Fsimply-schema%400.3.4) (2026-08-17)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.3](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.2...%40simplysf%2Fsimply-schema%400.3.3) (2026-08-17)

**Note:** Version bump only for package @simplysf/simply-schema

## [0.3.2](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.1...%40simplysf%2Fsimply-schema%400.3.2) (2026-08-16)

### Bug Fixes

- documentation fixes ([7855aac](https://github.com/SimplySF/simply-plugins-core/commit/7855aac511916147d3ab542e5c4d660b2a348386))

## [0.3.1](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-schema%400.3.0...%40simplysf%2Fsimply-schema%400.3.1) (2026-08-16)

**Note:** Version bump only for package @simplysf/simply-schema

# 0.3.0 (2026-08-16)

### Bug Fixes

- failing build ([71b151b](https://github.com/SimplySF/simply-plugins-core/commit/71b151bf6b9b5e271dc838f101037d92962e348c))
- update repository urls ([bfae56d](https://github.com/SimplySF/simply-plugins-core/commit/bfae56d1f6526c5627746b56cd69120cf75b3c1c))

### Features

- add schema command ([6356c79](https://github.com/SimplySF/simply-plugins-core/commit/6356c794c03cb31bea29e5a477026cdf57b6aabb))
- add schema generator ([d2f1d81](https://github.com/SimplySF/simply-plugins-core/commit/d2f1d81da69d8e6af1ceeaed0d027e039a2ac9e3))
- reset document and schema versions ([754ffee](https://github.com/SimplySF/simply-plugins-core/commit/754ffeed3afd9ba29bfa70aecbb6ac21393e2579))
