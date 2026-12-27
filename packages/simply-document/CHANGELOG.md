# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [1.1.0](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-document@1.0.4...@simplysf/simply-document@1.1.0) (2026-12-27)

### Features

- **simply-document:** generate documentation from an org ([#227](https://github.com/SimplySF/simply-plugins/issues/227)) ([6367a15](https://github.com/SimplySF/simply-plugins/commit/6367a15b2c1598d951cc8130b760d62d052f32b5))

## [1.0.4](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-document@1.0.3...@simplysf/simply-document@1.0.4) (2026-12-27)

**Note:** Version bump only for package @simplysf/simply-document

## [1.0.3](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-document@1.0.2...@simplysf/simply-document@1.0.3) (2026-12-27)

### Bug Fixes

- **simply-document:** list custom labels, sharing rule details, and full layout names ([#226](https://github.com/SimplySF/simply-plugins/issues/226)) ([9973774](https://github.com/SimplySF/simply-plugins/commit/99737744245d7beaac849dfb9a4a6dfe3d77bbb6))

## [1.0.2](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-document@1.0.1...@simplysf/simply-document@1.0.2) (2026-12-24)

**Note:** Version bump only for package @simplysf/simply-document

## [1.0.1](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-document@1.0.0...@simplysf/simply-document@1.0.1) (2026-12-24)

**Note:** Version bump only for package @simplysf/simply-document

## [1.0.0](https://github.com/SimplySF/simply-plugins/compare/@simplysf/simply-document@0.7.0...@simplysf/simply-document@1.0.0) (2026-12-24)

### Features

- move the remaining 0.x plugins to a 1.0.0 baseline ([#213](https://github.com/SimplySF/simply-plugins/issues/213)) ([7a3629a](https://github.com/SimplySF/simply-plugins/commit/7a3629a00318e6ace3c149fa38d2a4246412d3d9))

# [0.7.0](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.7...%40simplysf%2Fsimply-document%400.7.0) (2026-12-24)

### Features

- **simply-cicd:** add --target-org and --target-dev-hub, and move to the 1.x core libraries ([#210](https://github.com/SimplySF/simply-plugins/issues/210)) ([76d5d25](https://github.com/SimplySF/simply-plugins/commit/76d5d251f73f8ad82f2a263155ddd6bb03a94cef))

## [0.6.7](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.6...%40simplysf%2Fsimply-document%400.6.7) (2026-12-21)

**Note:** Version bump only for package @simplysf/simply-document

## [0.6.6](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.5...%40simplysf%2Fsimply-document%400.6.6) (2026-12-15)

### Bug Fixes

- **deps:** bump all simply-plugins-core dependencies to latest ([#200](https://github.com/SimplySF/simply-plugins/issues/200)) ([e6f9fff](https://github.com/SimplySF/simply-plugins/commit/e6f9fffe7615159151fa7cfed2dc016be52c803d))

## [0.6.5](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.4...%40simplysf%2Fsimply-document%400.6.5) (2026-12-15)

**Note:** Version bump only for package @simplysf/simply-document

## [0.6.4](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.3...%40simplysf%2Fsimply-document%400.6.4) (2026-12-07)

**Note:** Version bump only for package @simplysf/simply-document

## [0.6.3](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.2...%40simplysf%2Fsimply-document%400.6.3) (2026-11-12)

**Note:** Version bump only for package @simplysf/simply-document

## [0.6.2](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.1...%40simplysf%2Fsimply-document%400.6.2) (2026-11-10)

**Note:** Version bump only for package @simplysf/simply-document

## [0.6.1](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.6.0...%40simplysf%2Fsimply-document%400.6.1) (2026-11-06)

**Note:** Version bump only for package @simplysf/simply-document

# [0.6.0](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.5.0...%40simplysf%2Fsimply-document%400.6.0) (2026-10-30)

### Features

- **simply-document:** add `sf simply document erd` Mermaid ERD command ([#118](https://github.com/SimplySF/simply-plugins/issues/118)) ([b511c18](https://github.com/SimplySF/simply-plugins/commit/b511c1871ef4a47b7f81d56a4102f82090465a6d))

# [0.5.0](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.13...%40simplysf%2Fsimply-document%400.5.0) (2026-10-22)

- fix(deps)!: bump @simplysf core packages to their latest versions (#101), closes [#101](https://github.com/SimplySF/simply-plugins/issues/101)

### BREAKING CHANGES

- simply-cicd's check-permission-sets now loads
  .psbuild.json files with simply-permissions-core 0.10.0, so config
  overrides must use the PermissionSet metadata names (objectPermissions,
  fieldPermissions, tabSettings, viewAllRecords, modifyAllRecords, and tab
  visibility). Files with the old names fail with a "renamed to" message,
  as they already do in simply-permissions 3.0.0.

## [0.4.13](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.12...%40simplysf%2Fsimply-document%400.4.13) (2026-10-14)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.12](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.11...%40simplysf%2Fsimply-document%400.4.12) (2026-10-14)

### Bug Fixes

- ship oclif.manifest.json with every plugin ([#65](https://github.com/SimplySF/simply-plugins/issues/65)) ([fb62440](https://github.com/SimplySF/simply-plugins/commit/fb6244073d6b55f43b83c6ecaa219aae29a4ec8e))

## [0.4.11](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.10...%40simplysf%2Fsimply-document%400.4.11) (2026-10-13)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.10](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.9...%40simplysf%2Fsimply-document%400.4.10) (2026-10-13)

### Bug Fixes

- **simply-document:** match the FlexiPage metadata type name in generate ([#60](https://github.com/SimplySF/simply-plugins/issues/60)) ([ee676cd](https://github.com/SimplySF/simply-plugins/commit/ee676cdf40e627e23e86bb6f63f0ef677f811fc0))

## [0.4.9](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.8...%40simplysf%2Fsimply-document%400.4.9) (2026-09-18)

### Bug Fixes

- **deps:** bump @simplysf/simply-document-core from 0.2.0 to 0.2.4 ([#38](https://github.com/SimplySF/simply-plugins/issues/38)) ([2c98d9d](https://github.com/SimplySF/simply-plugins/commit/2c98d9dd14ee983a8fce24790bd16d5e59a7f249))

## [0.4.8](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.7...%40simplysf%2Fsimply-document%400.4.8) (2026-09-11)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.7](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.6...%40simplysf%2Fsimply-document%400.4.7) (2026-09-09)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.6](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.5...%40simplysf%2Fsimply-document%400.4.6) (2026-09-09)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.5](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.4...%40simplysf%2Fsimply-document%400.4.5) (2026-09-06)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.4](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.3...%40simplysf%2Fsimply-document%400.4.4) (2026-09-03)

### Bug Fixes

- **docs:** repoint docs site and package docs from simply-node to simply-plugins ([#17](https://github.com/SimplySF/simply-plugins/issues/17)) ([0957e72](https://github.com/SimplySF/simply-plugins/commit/0957e72c110f94fb7ef0d1d7940ae35c4c98d814))

## [0.4.3](https://github.com/SimplySF/simply-plugins/compare/%40simplysf%2Fsimply-document%400.4.2...%40simplysf%2Fsimply-document%400.4.3) (2026-09-03)

### Bug Fixes

- correct repository.url/homepage/bugs to point at simply-plugins ([#9](https://github.com/SimplySF/simply-plugins/issues/9)) ([9b64939](https://github.com/SimplySF/simply-plugins/commit/9b649390589c26e1333176ffec24b5fe9ad41dc9))

## [0.4.2](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.4.1...%40simplysf%2Fsimply-document%400.4.2) (2026-09-02)

**Note:** Version bump only for package @simplysf/simply-document

## [0.4.1](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.4.0...%40simplysf%2Fsimply-document%400.4.1) (2026-09-01)

**Note:** Version bump only for package @simplysf/simply-document

# [0.4.0](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.7...%40simplysf%2Fsimply-document%400.4.0) (2026-08-31)

### Features

- **simply-document-core:** extract library package from simply-document ([453d3f2](https://github.com/SimplySF/simply-plugins-core/commit/453d3f29ce3dcbc01f9b1705b105af83b49ec803))

## [0.3.7](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.6...%40simplysf%2Fsimply-document%400.3.7) (2026-08-30)

**Note:** Version bump only for package @simplysf/simply-document

## [0.3.6](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.5...%40simplysf%2Fsimply-document%400.3.6) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-document

## [0.3.5](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.4...%40simplysf%2Fsimply-document%400.3.5) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-document

## [0.3.4](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.3...%40simplysf%2Fsimply-document%400.3.4) (2026-08-18)

**Note:** Version bump only for package @simplysf/simply-document

## [0.3.3](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.2...%40simplysf%2Fsimply-document%400.3.3) (2026-08-17)

**Note:** Version bump only for package @simplysf/simply-document

## [0.3.2](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.1...%40simplysf%2Fsimply-document%400.3.2) (2026-08-16)

### Bug Fixes

- documentation fixes ([7855aac](https://github.com/SimplySF/simply-plugins-core/commit/7855aac511916147d3ab542e5c4d660b2a348386))

## [0.3.1](https://github.com/SimplySF/simply-plugins-core/compare/%40simplysf%2Fsimply-document%400.3.0...%40simplysf%2Fsimply-document%400.3.1) (2026-08-16)

**Note:** Version bump only for package @simplysf/simply-document

# 0.3.0 (2026-08-16)

### Bug Fixes

- update repository urls ([bfae56d](https://github.com/SimplySF/simply-plugins-core/commit/bfae56d1f6526c5627746b56cd69120cf75b3c1c))

### Features

- add ability to specify own template ([5c63e8c](https://github.com/SimplySF/simply-plugins-core/commit/5c63e8c2d624b0b87511672c5f352b53d9e83fe9))
- add document tool ([2c739ca](https://github.com/SimplySF/simply-plugins-core/commit/2c739cafe8280e1ac5f1a4374766897a3e0a2e22))
- add future support for other format types ([be74f41](https://github.com/SimplySF/simply-plugins-core/commit/be74f41c415b05903993cbf83d9de5822bdd9dce))
- reset document and schema versions ([754ffee](https://github.com/SimplySF/simply-plugins-core/commit/754ffeed3afd9ba29bfa70aecbb6ac21393e2579))
