# Simply

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

Simply is a collection of [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli) plugins built by [SimplySF](https://github.com/SimplySF) that add commands for working with Apex, Apex Enterprise Patterns, CI/CD pipelines, Communities, data, documentation generation, Flows, packages, permissions, projects, schema visualization, Settings (State and Country/Territory picklists), and SObjects in Salesforce orgs.

📖 **[Documentation site](https://simplysf.github.io/simply-plugins/)** — guides and command reference for every plugin, with [`simply-cicd`](https://simplysf.github.io/simply-plugins/cicd/) covered in the most depth.

This repo holds the oclif CLI plugins themselves. The underlying, framework-independent libraries they're built on (querying/bulk-export/CSV utilities, AT4DX scan logic, Apex execute/log logic, document rendering, HTML report scaffolding) live in the sibling [`simply-plugins-core`](https://github.com/SimplySF/simply-plugins-core) repo and are consumed here as ordinary npm dependencies.

## Packages

This repository is a monorepo. Fifteen packages are published independently to npm as CLI plugins, plus an MCP server and one shared internal library used by them:

| Package                                                       | Description                                                                                |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [`@simplysf/simply`](packages/simply)                         | Orchestrator plugin — bundles the plugins marked ✅ below                                  |
| [`@simplysf/simply-aep`](packages/simply-aep)                 | Commands for Apex Enterprise Patterns tooling (fflib, force-di, AT4DX) ✅                  |
| [`@simplysf/simply-analytics`](packages/simply-analytics)     | Commands for working with reports, like converting a report into SOQL ✅                   |
| [`@simplysf/simply-apex`](packages/simply-apex)               | Commands for working with Apex ✅                                                          |
| [`@simplysf/simply-cicd`](packages/simply-cicd)               | Commands for Salesforce CI/CD pipelines                                                    |
| [`@simplysf/simply-community`](packages/simply-community)     | Commands for working with Salesforce Communities ✅                                        |
| [`@simplysf/simply-data`](packages/simply-data)               | Commands for uploading and downloading files in a Salesforce org ✅                        |
| [`@simplysf/simply-document`](packages/simply-document)       | Commands for generating project documentation ✅                                           |
| [`@simplysf/simply-flow`](packages/simply-flow)               | Commands for working with Flows ✅                                                         |
| [`@simplysf/simply-org`](packages/simply-org)                 | Commands for logging in to orgs with client credentials ✅                                 |
| [`@simplysf/simply-package`](packages/simply-package)         | Commands for package dependencies, versions, and installed package components ✅           |
| [`@simplysf/simply-permissions`](packages/simply-permissions) | Commands for working with permissions ✅                                                   |
| [`@simplysf/simply-project`](packages/simply-project)         | Commands for working with Salesforce projects ✅                                           |
| [`@simplysf/simply-schema`](packages/simply-schema)           | Commands for visualizing Salesforce schema ✅                                              |
| [`@simplysf/simply-settings`](packages/simply-settings)       | Commands for working with Settings metadata, like State and Country/Territory picklists ✅ |
| [`@simplysf/simply-sobject`](packages/simply-sobject)         | Commands for working with SObjects ✅                                                      |

MCP server for coding agents. It isn't a Salesforce CLI plugin; see its README for setup:

| Package                                             | Description                                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------- |
| [`@simplysf/simply-sf-mcp`](packages/simply-sf-mcp) | MCP server exposing Apex, AT4DX and package tools to Claude Code, Codex, Cursor |

Internal library — consumed by the plugins above, not a Salesforce CLI plugin itself:

| Package                                                     | Description                          |
| ----------------------------------------------------------- | ------------------------------------ |
| [`@simplysf/simply-plugin-kit`](packages/simply-plugin-kit) | Shared oclif command building blocks |

See each package's README for its full command reference.

`@simplysf/simply-cicd` is published on its own and is **not** bundled into the orchestrator — install it directly if you want its commands.

## Installation

Install the orchestrator plugin to get every command in one shot, or install an individual plugin for just the commands you need:

```sh
sf plugins install @simplysf/simply
```

```sh
sf plugins install @simplysf/simply-aep
sf plugins install @simplysf/simply-analytics
sf plugins install @simplysf/simply-apex
sf plugins install @simplysf/simply-cicd
sf plugins install @simplysf/simply-community
sf plugins install @simplysf/simply-data
sf plugins install @simplysf/simply-document
sf plugins install @simplysf/simply-flow
sf plugins install @simplysf/simply-org
sf plugins install @simplysf/simply-package
sf plugins install @simplysf/simply-permissions
sf plugins install @simplysf/simply-project
sf plugins install @simplysf/simply-schema
sf plugins install @simplysf/simply-settings
sf plugins install @simplysf/simply-sobject
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the repo structure, how to set up and build the project, our commit conventions, and how to submit a pull request. Each package also has its own `CONTRIBUTING.md` covering what's specific to it — read the root one first, then that package's. Please also read our [Code of Conduct](CODE_OF_CONDUCT.md).

## Issues

Please report bugs or request features by [opening an issue](https://github.com/SimplySF/simply-plugins/issues) in this repository.

## License

Licensed under the [Apache-2.0](LICENSE.txt) license.
