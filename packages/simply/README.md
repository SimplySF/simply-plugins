# simply

[![NPM](https://img.shields.io/npm/v/@simplysf/simply.svg?label=@simplysf/simply)](https://www.npmjs.com/package/@simplysf/simply) [![Downloads/week](https://img.shields.io/npm/dw/@simplysf/simply.svg)](https://npmjs.org/package/@simplysf/simply) [![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt)

## Install

```bash
sf plugins install @simplysf/simply
```

## Issues

Please report any issues at https://github.com/SimplySF/simply-plugins/issues

## Contributing

This package is part of the [`@simplysf/simply`](https://github.com/SimplySF/simply-plugins) monorepo. See [CONTRIBUTING.md](CONTRIBUTING.md) for what's specific to this package, and the repo's [root CONTRIBUTING.md](https://github.com/SimplySF/simply-plugins/blob/main/CONTRIBUTING.md) for repo structure, setup, commit conventions, and how to submit a pull request. Please also read our [Code of Conduct](https://github.com/SimplySF/simply-plugins/blob/main/CODE_OF_CONDUCT.md).

## Commands

<!-- commands -->

- [`sf simply aep at4dx binding create`](#sf-simply-aep-at4dx-binding-create)
- [`sf simply aep at4dx binding list`](#sf-simply-aep-at4dx-binding-list)
- [`sf simply aep at4dx binding update`](#sf-simply-aep-at4dx-binding-update)
- [`sf simply aep at4dx binding validate`](#sf-simply-aep-at4dx-binding-validate)
- [`sf simply aep at4dx domain-process-binding create`](#sf-simply-aep-at4dx-domain-process-binding-create)
- [`sf simply aep at4dx domain-process-binding list`](#sf-simply-aep-at4dx-domain-process-binding-list)
- [`sf simply aep at4dx domain-process-binding update`](#sf-simply-aep-at4dx-domain-process-binding-update)
- [`sf simply aep at4dx domain-process-binding validate`](#sf-simply-aep-at4dx-domain-process-binding-validate)
- [`sf simply aep at4dx field-set-inclusion create`](#sf-simply-aep-at4dx-field-set-inclusion-create)
- [`sf simply aep at4dx field-set-inclusion list`](#sf-simply-aep-at4dx-field-set-inclusion-list)
- [`sf simply aep at4dx field-set-inclusion update`](#sf-simply-aep-at4dx-field-set-inclusion-update)
- [`sf simply aep at4dx field-set-inclusion validate`](#sf-simply-aep-at4dx-field-set-inclusion-validate)
- [`sf simply aep at4dx platform-event-subscription create`](#sf-simply-aep-at4dx-platform-event-subscription-create)
- [`sf simply aep at4dx platform-event-subscription list`](#sf-simply-aep-at4dx-platform-event-subscription-list)
- [`sf simply aep at4dx platform-event-subscription simulate`](#sf-simply-aep-at4dx-platform-event-subscription-simulate)
- [`sf simply aep at4dx platform-event-subscription update`](#sf-simply-aep-at4dx-platform-event-subscription-update)
- [`sf simply aep at4dx platform-event-subscription validate`](#sf-simply-aep-at4dx-platform-event-subscription-validate)
- [`sf simply aep generate`](#sf-simply-aep-generate)
- [`sf simply aep generate domain`](#sf-simply-aep-generate-domain)
- [`sf simply aep generate selector`](#sf-simply-aep-generate-selector)
- [`sf simply aep generate service`](#sf-simply-aep-generate-service)
- [`sf simply aep generate unit-of-work`](#sf-simply-aep-generate-unit-of-work)
- [`sf simply analytics report soql`](#sf-simply-analytics-report-soql)
- [`sf simply apex execute`](#sf-simply-apex-execute)
- [`sf simply apex logs purge`](#sf-simply-apex-logs-purge)
- [`sf simply apex test-suite generate`](#sf-simply-apex-test-suite-generate)
- [`sf simply apex trace setup`](#sf-simply-apex-trace-setup)
- [`sf simply apex trace silence`](#sf-simply-apex-trace-silence)
- [`sf simply community publish`](#sf-simply-community-publish)
- [`sf simply community url set`](#sf-simply-community-url-set)
- [`sf simply data export`](#sf-simply-data-export)
- [`sf simply data file upload`](#sf-simply-data-file-upload)
- [`sf simply data files download`](#sf-simply-data-files-download)
- [`sf simply data files upload`](#sf-simply-data-files-upload)
- [`sf simply data import`](#sf-simply-data-import)
- [`sf simply document diff`](#sf-simply-document-diff)
- [`sf simply document erd`](#sf-simply-document-erd)
- [`sf simply document generate`](#sf-simply-document-generate)
- [`sf simply flow delete`](#sf-simply-flow-delete)
- [`sf simply flow version prune`](#sf-simply-flow-version-prune)
- [`sf simply org login client-credentials`](#sf-simply-org-login-client-credentials)
- [`sf simply package component list`](#sf-simply-package-component-list)
- [`sf simply package component remove`](#sf-simply-package-component-remove)
- [`sf simply package dependencies clone`](#sf-simply-package-dependencies-clone)
- [`sf simply package dependencies install`](#sf-simply-package-dependencies-install)
- [`sf simply package dependencies manage`](#sf-simply-package-dependencies-manage)
- [`sf simply package dependencies sync`](#sf-simply-package-dependencies-sync)
- [`sf simply package version cleanup`](#sf-simply-package-version-cleanup)
- [`sf simply package version get`](#sf-simply-package-version-get)
- [`sf simply permissions analyze`](#sf-simply-permissions-analyze)
- [`sf simply permissions assignment delete`](#sf-simply-permissions-assignment-delete)
- [`sf simply permissions build`](#sf-simply-permissions-build)
- [`sf simply project release create`](#sf-simply-project-release-create)
- [`sf simply project release roll-forward`](#sf-simply-project-release-roll-forward)
- [`sf simply project update api-version`](#sf-simply-project-update-api-version)
- [`sf simply schema generate`](#sf-simply-schema-generate)
- [`sf simply schema visualize`](#sf-simply-schema-visualize)
- [`sf simply settings address state activate`](#sf-simply-settings-address-state-activate)
- [`sf simply settings address state create`](#sf-simply-settings-address-state-create)
- [`sf simply sobject backup`](#sf-simply-sobject-backup)
- [`sf simply sobject deduplicate`](#sf-simply-sobject-deduplicate)
- [`sf simply sobject history export`](#sf-simply-sobject-history-export)
- [`sf simply sobject history query`](#sf-simply-sobject-history-query)
- [`sf simply sobject history schema`](#sf-simply-sobject-history-schema)

## `sf simply aep at4dx binding create`

Create a new AT4DX Application Factory binding (Service, Selector, Domain, or UnitOfWork) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx binding create -t service|selector|domain|unit-of-work -n <value> [--json] [--flags-dir <value>] [-d <value>]
    [-o <value>] [--api-version <value>] [--wait <value>] [--label <value>] [-c <value>] [--binding-interface <value>]
    [-s <value>] [--sobject-alternate] [--priority <value>] [--sequence <value>] [--force]

FLAGS
  -c, --to=<value>                 The interface/SObject's implementing Apex class (To__c). Required, and only allowed,
                                   when --type is service, selector, or domain — UnitOfWork has no To__c field.
  -d, --source-dir=<value>         The package directory to create the binding's .md-meta.xml under. Created if the
                                   customMetadata folder doesn't exist yet.
  -n, --developer-name=<value>     (required) The binding's DeveloperName. Must start with a letter, contain only
                                   letters, numbers, and single underscores, not end with an underscore, and be 40
                                   characters or fewer.
  -o, --target-org=<value>         Deploy the generated binding to this org after writing it.
  -s, --sobject=<value>            The SObject API name to bind against (BindingSObject__c, or
                                   BindingSObjectAlternate__c with --sobject-alternate). Required, and only allowed,
                                   when --type is selector, domain, or unit-of-work.
  -t, --type=<option>              (required) Which Application Factory binding type to create: service, selector,
                                   domain, or unit-of-work.
                                   <options: service|selector|domain|unit-of-work>
      --api-version=<value>        Override the api version used for api requests made by this command
      --binding-interface=<value>  BindingInterface__c — the Apex interface this binding maps to. Required, and only
                                   allowed, when --type is service.
      --force                      Write (and deploy) even if validation finds an error-severity issue. Validation still
                                   runs and its issues are still printed and returned.
      --label=<value>              The binding's label. Defaults to --developer-name. Must be 40 characters or fewer.
      --priority=<value>           Priority__c. Higher numbers are higher priority; omit for least priority. Only
                                   allowed when --type is service or selector — Domain and UnitOfWork have no
                                   Priority__c field.
      --sequence=<value>           BindingSequence__c — where this SObject falls in the Unit of Work's commit order
                                   (lower runs first). Only allowed when --type is unit-of-work.
      --[no-]sobject-alternate     Write --sobject to BindingSObjectAlternate__c instead of BindingSObject__c. Use this
                                   for a SObject that can't be referenced through an EntityDefinition field at all (for
                                   example ServiceResource and other Setup objects). Only allowed when --type is
                                   selector, domain, or unit-of-work.
      --wait=<value>               [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a new AT4DX Application Factory binding (Service, Selector, Domain, or UnitOfWork) in local source and/or a
  connected org.

  Generates a `<LocalObjectName>.<DeveloperName>.md-meta.xml` file from the given flags and writes it under
  --source-dir, deploys it to --target-org, or both. Validates the resulting binding — alongside everything else of the
  same --type already in scope — with the same rules `simply aep at4dx binding validate` uses, and refuses to write if
  that introduces an error-severity issue unless --force is passed. At least one of --source-dir/--target-org is
  required; both may be given at once (write to source and deploy it live in the same run). Given --target-org alone,
  the file is written to a temporary directory, deployed, and discarded — no working-tree footprint.

  `--type service` uses --binding-interface (BindingInterface__c) and rejects --sobject/--sobject-alternate; `--type
  selector`/`domain`/`unit-of-work` use --sobject and write it to BindingSObject__c by default (pass --sobject-alternate
  to write BindingSObjectAlternate__c instead, for a SObject — such as ServiceResource and other Setup objects — that
  can't be referenced through an EntityDefinition field at all). `--to` is required for `--type
  service`/`selector`/`domain` and rejected for `--type unit-of-work`, which has no To__c field at all. `--priority` is
  accepted for `--type service`/`selector` only; Domain and UnitOfWork have no such field. `--sequence`
  (BindingSequence__c) is accepted for `--type unit-of-work` only.

EXAMPLES
  $ sf simply aep at4dx binding create --source-dir sfdx-source/core --type service --developer-name My_Service_Binding --binding-interface IMyService --to MyServiceImpl

  $ sf simply aep at4dx binding create --target-org myOrg --type selector --developer-name Account_Selector --sobject Account --to AccountsSelector --priority 1

  $ sf simply aep at4dx binding create --source-dir sfdx-source/core --type domain --developer-name Account_Domain --sobject Account --to AccountDomain

  $ sf simply aep at4dx binding create --source-dir sfdx-source/core --type selector --developer-name ServiceResource_Selector --sobject ServiceResource --sobject-alternate --to ServiceResourceSelector

  $ sf simply aep at4dx binding create --source-dir sfdx-source/core --type unit-of-work --developer-name Account_UOW --sobject Account --sequence 10
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/binding/create.js)_

## `sf simply aep at4dx binding list`

List the AT4DX Application Factory bindings configured in an org or local source, resolved to show which record wins for each binding key.

```
USAGE
  $ sf simply aep at4dx binding list [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d <value>...] [-t
    service|selector|domain|unit-of-work...] [--effective-only]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read bindings from. Use this for live-org discovery.
  -t, --type=<option>...       Binding type(s) to include: service, selector, domain, unit-of-work.
                               <options: service|selector|domain|unit-of-work>
      --api-version=<value>    Override the api version used for api requests made by this command
      --effective-only         Only show the bindings that actually win for their key; hide shadowed/non-winning
                               records.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the AT4DX Application Factory bindings configured in an org or local source, resolved to show which record wins
  for each binding key.

  Reads the four AT4DX Application Factory Custom Metadata Types — `ApplicationFactory_ServiceBinding__mdt`,
  `ApplicationFactory_SelectorBinding__mdt`, `ApplicationFactory_DomainBinding__mdt`, and
  `ApplicationFactory_UnitOfWorkBinding__mdt` — either from a live org or from local Salesforce DX source, and
  reproduces the resolution rules AT4DX applies at runtime so you can see which record actually wins for a given
  interface or SObject, and which ones are shadowed. Exactly one of `--target-org` or `--source-dir` must be specified.

  Service and Selector bindings resolve deterministically on `Priority__c` (highest wins). Domain bindings have no
  priority field, so a duplicated key is flagged `ambiguous` rather than reporting a guessed winner. UnitOfWork bindings
  have no winner concept at all — every record contributes to one ordered registration list.

EXAMPLES
  $ sf simply aep at4dx binding list --target-org myOrg

  $ sf simply aep at4dx binding list --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx binding list --target-org myOrg --type service,selector

  $ sf simply aep at4dx binding list --target-org myOrg --effective-only --json

FLAG DESCRIPTIONS
  -t, --type=service|selector|domain|unit-of-work...

    Binding type(s) to include: service, selector, domain, unit-of-work.

    Comma-separated list of binding types to include. If not specified, all four are included.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/binding/list.js)_

## `sf simply aep at4dx binding update`

Update an existing AT4DX Application Factory binding (Service, Selector, Domain, or UnitOfWork) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx binding update -t service|selector|domain|unit-of-work -n <value> [--json] [--flags-dir <value>] [-d
    <value>...] [-o <value>] [--api-version <value>] [--wait <value>] [--label <value>] [-c <value>]
    [--binding-interface <value>] [-s <value>] [--sobject-alternate] [--priority <value>] [--sequence <value>] [--force]

FLAGS
  -c, --to=<value>                 The interface/SObject's implementing Apex class (To__c). Only allowed when --type is
                                   service, selector, or domain — UnitOfWork has no To__c field. If not given, the
                                   existing value is kept.
  -d, --source-dir=<value>...      One or more paths to directories containing Salesforce DX source, searched for the
                                   binding to update.
  -n, --developer-name=<value>     (required) The DeveloperName of the binding to update.
  -o, --target-org=<value>         Locate (when --source-dir isn't given) and/or deploy the binding to this org.
  -s, --sobject=<value>            The SObject API name to bind against. Only allowed when --type is selector, domain,
                                   or unit-of-work. If not given, the existing value is kept.
  -t, --type=<option>              (required) Which Application Factory binding type to look in: service, selector,
                                   domain, or unit-of-work.
                                   <options: service|selector|domain|unit-of-work>
      --api-version=<value>        Override the api version used for api requests made by this command
      --binding-interface=<value>  BindingInterface__c — the Apex interface this binding maps to. Only allowed when
                                   --type is service. If not given, the existing value is kept.
      --force                      Write (and deploy) even if validation finds an error-severity issue. Validation still
                                   runs and its issues are still printed and returned.
      --label=<value>              The binding's label. If not given, the existing label is kept.
      --priority=<value>           Priority__c. Only allowed when --type is service or selector — Domain and UnitOfWork
                                   have no Priority__c field. If not given, the existing value is kept.
      --sequence=<value>           BindingSequence__c — where this SObject falls in the Unit of Work's commit order
                                   (lower runs first). Only allowed when --type is unit-of-work. If not given, the
                                   existing value is kept.
      --[no-]sobject-alternate     Write --sobject to BindingSObjectAlternate__c instead of BindingSObject__c, for a
                                   SObject that can't be referenced through an EntityDefinition field at all (for
                                   example ServiceResource and other Setup objects). Only allowed when --type is
                                   selector, domain, or unit-of-work. If not given, the binding keeps whichever field it
                                   already uses — this flag only needs to be passed to change it.
      --wait=<value>               [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update an existing AT4DX Application Factory binding (Service, Selector, Domain, or UnitOfWork) in local source and/or
  a connected org.

  Finds the binding named --developer-name (of the given --type) in local source and/or a connected org, applies only
  the fields given as flags — everything else, including which SObject reference field a Selector/Domain binding uses,
  is preserved from the found record — and rewrites its `.md-meta.xml` file. Validates the resulting binding — alongside
  everything else of the same --type already in scope — with the same rules `simply aep at4dx binding validate` uses,
  and refuses to write if that introduces an error-severity issue unless --force is passed.

  When --source-dir is given, the binding is located there (searched across every directory given, same as
  `list`/`validate`) and that exact file is rewritten; the found file is also deployed if --target-org is given. When
  only --target-org is given, the binding is located and updated directly in the org via a temporary file, deployed,
  then discarded — no working-tree footprint.

  --developer-name identifies the binding to update and can't itself be changed by this command. --type identifies which
  Application Factory Custom Metadata Type to look in and can't be changed either — bindings don't move between types.

EXAMPLES
  $ sf simply aep at4dx binding update --source-dir sfdx-source/core --source-dir sfdx-source/app --type selector --developer-name Account_Selector --priority 5

  $ sf simply aep at4dx binding update --target-org myOrg --type domain --developer-name Account_Domain --to AccountDomainV2

  $ sf simply aep at4dx binding update --target-org myOrg --type unit-of-work --developer-name Account_UOW --sequence 20
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/binding/update.js)_

## `sf simply aep at4dx binding validate`

Validate the AT4DX Application Factory bindings configured in an org or local source, failing when a wiring problem is found.

```
USAGE
  $ sf simply aep at4dx binding validate [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d <value>...] [-t
    service|selector|domain|unit-of-work...]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read bindings from. Use this for live-org discovery.
  -t, --type=<option>...       Binding type(s) to include: service, selector, domain, unit-of-work.
                               <options: service|selector|domain|unit-of-work>
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate the AT4DX Application Factory bindings configured in an org or local source, failing when a wiring problem is
  found.

  Reads `ApplicationFactory_ServiceBinding__mdt`, `ApplicationFactory_SelectorBinding__mdt`,
  `ApplicationFactory_DomainBinding__mdt`, and `ApplicationFactory_UnitOfWorkBinding__mdt` — either from a live org or
  from local Salesforce DX source — and checks them for problems `simply aep at4dx binding list` doesn't fail on: a
  binding with no resolvable key, a Selector/Domain/UnitOfWork binding whose SObject reference is ambiguous or names a
  standard object that can't actually go through an EntityDefinition metadata relationship, two Service/Selector/Domain
  records sharing a platform-unique `To__c`, two Domain (or two UnitOfWork) records resolving to the same SObject, two
  UnitOfWork records sharing a `BindingSequence__c`, the same DeveloperName defined more than once within one binding
  type, and — when `Domain` is among the requested types — a `Domain` binding whose SObject has no Active Apex trigger
  wiring it up via `fflib_SObjectDomain.triggerHandler(...)`. Exactly one of `--target-org` or `--source-dir` must be
  specified.

  Prints a table of every issue found. Exits non-zero when any issue is an error (a warning alone doesn't fail the
  command) — use this in CI to gate on AT4DX Application Factory wiring problems before they reach an org.

EXAMPLES
  $ sf simply aep at4dx binding validate --target-org myOrg

  $ sf simply aep at4dx binding validate --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx binding validate --target-org myOrg --type service,selector

  $ sf simply aep at4dx binding validate --target-org myOrg --json

FLAG DESCRIPTIONS
  -t, --type=service|selector|domain|unit-of-work...

    Binding type(s) to include: service, selector, domain, unit-of-work.

    Comma-separated list of binding types to include. If not specified, all four are included.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/binding/validate.js)_

## `sf simply aep at4dx domain-process-binding create`

Create a new AT4DX Trigger Action Framework binding (DomainProcessBinding__mdt) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx domain-process-binding create -n <value> -s <value> --process-context TriggerExecution|DomainMethodExecution -t
    Action|Criteria -c <value> --order <value> [--json] [--flags-dir <value>] [-d <value>] [-o <value>] [--api-version
    <value>] [--wait <value>] [--label <value>] [--sobject-alternate] [--trigger-operation
    Before_Insert|After_Insert|Before_Update|After_Update|Before_Delete|After_Delete|After_Undelete]
    [--domain-method-token <value>] [--active] [--execute-asynchronous] [--logical-inverse] [--prevent-recursive]
    [--description <value>] [--force]

FLAGS
  -c, --class-to-inject=<value>      (required) The Apex class this binding wires in.
  -d, --source-dir=<value>           The package directory to create
                                     customMetadata/DomainProcessBinding.<name>.md-meta.xml under. Created if the
                                     customMetadata folder doesn't exist yet.
  -n, --developer-name=<value>       (required) The binding's DeveloperName. Must start with a letter, contain only
                                     letters, numbers, and single underscores, not end with an underscore, and be 40
                                     characters or fewer.
  -o, --target-org=<value>           Deploy the generated binding to this org after writing it.
  -s, --sobject=<value>              (required) The SObject API name to bind against.
  -t, --type=<option>                (required) Whether this binding contributes a Criteria filter or an Action.
                                     <options: Action|Criteria>
      --[no-]active                  IsActive__c.
      --api-version=<value>          Override the api version used for api requests made by this command
      --description=<value>          Description__c.
      --domain-method-token=<value>  The domain method's process token this binding matches. Required, and only allowed,
                                     when --process-context is DomainMethodExecution.
      --execute-asynchronous         ExecuteAsynchronous__c.
      --force                        Write (and deploy) even if validation finds an error-severity issue. Validation
                                     still runs and its issues are still printed and returned.
      --label=<value>                The binding's label. Defaults to --developer-name. Must be 40 characters or fewer.
      --logical-inverse              LogicalInverse__c.
      --order=<value>                (required) OrderOfExecution__c. Numeric; decimals are allowed.
      --prevent-recursive            PreventRecursive__c.
      --process-context=<option>     (required) What kind of process invokes this binding: TriggerExecution or
                                     DomainMethodExecution.
                                     <options: TriggerExecution|DomainMethodExecution>
      --[no-]sobject-alternate       Write --sobject to RelatedDomainBindingSObjectAlternate__c instead of
                                     RelatedDomainBindingSObject__c. Use this for a SObject that can't be referenced
                                     through an EntityDefinition field at all (for example ServiceResource and other
                                     Setup objects).
      --trigger-operation=<option>   The trigger event this binding fires on. Required, and only allowed, when
                                     --process-context is TriggerExecution.
                                     <options: Before_Insert|After_Insert|Before_Update|After_Update|Before_Delete|After
                                     _Delete|After_Undelete>
      --wait=<value>                 [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a new AT4DX Trigger Action Framework binding (DomainProcessBinding__mdt) in local source and/or a connected
  org.

  Generates a `DomainProcessBinding.<DeveloperName>.md-meta.xml` file from the given flags and writes it under
  --source-dir, deploys it to --target-org, or both. Validates the resulting binding — alongside everything else already
  in scope — with the same rules `simply aep at4dx domain-process-binding validate` uses, and refuses to write if that
  introduces an error-severity issue unless --force is passed. At least one of --source-dir/--target-org is required;
  unlike `list`/`validate`, both may be given at once (write to source and deploy it live in the same run). Given
  --target-org alone, the file is written to a temporary directory, deployed, and discarded — no working-tree footprint.

  Writes RelatedDomainBindingSObject__c by default. Pass --sobject-alternate to write
  RelatedDomainBindingSObjectAlternate__c instead, for a SObject (such as ServiceResource and other Setup objects) that
  can't be referenced through an EntityDefinition field at all.

EXAMPLES
  $ sf simply aep at4dx domain-process-binding create --source-dir sfdx-source/core --developer-name Account_Before_Insert_Assign_Owner --sobject Account --process-context TriggerExecution --trigger-operation Before_Insert --type Action --class-to-inject AccountAssignOwnerAction --order 10

  $ sf simply aep at4dx domain-process-binding create --target-org myOrg --developer-name Account_Before_Insert_Assign_Owner --sobject Account --process-context TriggerExecution --trigger-operation Before_Insert --type Action --class-to-inject AccountAssignOwnerAction --order 10

  $ sf simply aep at4dx domain-process-binding create --source-dir sfdx-source/core --target-org myOrg --developer-name Account_Before_Insert_Assign_Owner --sobject Account --process-context TriggerExecution --trigger-operation Before_Insert --type Action --class-to-inject AccountAssignOwnerAction --order 10

  $ sf simply aep at4dx domain-process-binding create --source-dir sfdx-source/core --developer-name ServiceResource_Before_Update_Sync --sobject ServiceResource --sobject-alternate --process-context TriggerExecution --trigger-operation Before_Update --type Action --class-to-inject ServiceResourceSyncAction --order 10
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/domain-process-binding/create.js)_

## `sf simply aep at4dx domain-process-binding list`

List the AT4DX Trigger Action Framework bindings configured in an org or local source, in execution order.

```
USAGE
  $ sf simply aep at4dx domain-process-binding list [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d <value>...] [-s
    <value>...] [--active-only]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read bindings from. Use this for live-org discovery.
  -s, --sobject=<value>...     SObject API name(s) to filter to. If not specified, bindings for every SObject are
                               included.
      --active-only            Only show active bindings; hide inactive records.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the AT4DX Trigger Action Framework bindings configured in an org or local source, in execution order.

  Reads AT4DX's Trigger Action Framework Custom Metadata Type — `DomainProcessBinding__mdt` — either from a live org or
  from local Salesforce DX source, showing which criteria/action classes are bound to each SObject's trigger events (or
  domain method tokens), and the order they run in. Exactly one of `--target-org` or `--source-dir` must be specified.

  Unlike `simply aep at4dx binding list`, there's no "winner" here — every active record in a group (same SObject,
  process context, and trigger operation or domain method token) runs, in `OrderOfExecution__c` order. Two active
  records sharing the same order within a group are flagged as a collision, since AT4DX doesn't guarantee which one runs
  first in that case.

EXAMPLES
  $ sf simply aep at4dx domain-process-binding list --target-org myOrg

  $ sf simply aep at4dx domain-process-binding list --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx domain-process-binding list --target-org myOrg --sobject Account

  $ sf simply aep at4dx domain-process-binding list --target-org myOrg --active-only --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/domain-process-binding/list.js)_

## `sf simply aep at4dx domain-process-binding update`

Update an existing AT4DX Trigger Action Framework binding (DomainProcessBinding__mdt) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx domain-process-binding update -n <value> [--json] [--flags-dir <value>] [-d <value>...] [-o <value>] [--api-version <value>]
    [--wait <value>] [--label <value>] [-s <value>] [--sobject-alternate] [--process-context
    TriggerExecution|DomainMethodExecution] [--trigger-operation
    Before_Insert|After_Insert|Before_Update|After_Update|Before_Delete|After_Delete|After_Undelete]
    [--domain-method-token <value>] [-t Action|Criteria] [-c <value>] [--order <value>] [--active]
    [--execute-asynchronous] [--logical-inverse] [--prevent-recursive] [--description <value>] [--force]

FLAGS
  -c, --class-to-inject=<value>      The Apex class this binding wires in. If not given, the existing value is kept.
  -d, --source-dir=<value>...        One or more paths to directories containing Salesforce DX source, searched for the
                                     binding to update.
  -n, --developer-name=<value>       (required) The DeveloperName of the binding to update.
  -o, --target-org=<value>           Locate (when --source-dir isn't given) and/or deploy the binding to this org.
  -s, --sobject=<value>              The SObject API name to bind against. If not given, the existing value is kept.
  -t, --type=<option>                Whether this binding contributes a Criteria filter or an Action. If not given, the
                                     existing value is kept.
                                     <options: Action|Criteria>
      --[no-]active                  IsActive__c. If not given, the existing value is kept.
      --api-version=<value>          Override the api version used for api requests made by this command
      --description=<value>          Description__c. If not given, the existing value is kept.
      --domain-method-token=<value>  The domain method's process token this binding matches. If you change
                                     --process-context to DomainMethodExecution, pass this too.
      --[no-]execute-asynchronous    ExecuteAsynchronous__c. If not given, the existing value is kept.
      --force                        Write (and deploy) even if validation finds an error-severity issue. Validation
                                     still runs and its issues are still printed and returned.
      --label=<value>                The binding's label. If not given, the existing label is kept.
      --[no-]logical-inverse         LogicalInverse__c. If not given, the existing value is kept.
      --order=<value>                OrderOfExecution__c. Numeric; decimals are allowed. If not given, the existing
                                     value is kept.
      --[no-]prevent-recursive       PreventRecursive__c. If not given, the existing value is kept.
      --process-context=<option>     What kind of process invokes this binding: TriggerExecution or
                                     DomainMethodExecution. If not given, the existing value is kept.
                                     <options: TriggerExecution|DomainMethodExecution>
      --[no-]sobject-alternate       Write --sobject to RelatedDomainBindingSObjectAlternate__c instead of
                                     RelatedDomainBindingSObject__c, for a SObject that can't be referenced through an
                                     EntityDefinition field at all (for example ServiceResource and other Setup
                                     objects). If not given, the binding keeps whichever field it already uses — this
                                     flag only needs to be passed to change it.
      --trigger-operation=<option>   The trigger event this binding fires on. If you change --process-context to
                                     TriggerExecution, pass this too.
                                     <options: Before_Insert|After_Insert|Before_Update|After_Update|Before_Delete|After
                                     _Delete|After_Undelete>
      --wait=<value>                 [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update an existing AT4DX Trigger Action Framework binding (DomainProcessBinding__mdt) in local source and/or a
  connected org.

  Finds the binding named --developer-name in local source and/or a connected org, applies only the fields given as
  flags — everything else, including which SObject reference field the binding uses, is preserved from the found record
  — and rewrites the `DomainProcessBinding.<DeveloperName>.md-meta.xml` file. Validates the resulting binding —
  alongside everything else already in scope — with the same rules `simply aep at4dx domain-process-binding validate`
  uses, and refuses to write if that introduces an error-severity issue unless --force is passed.

  When --source-dir is given, the binding is located there (searched across every directory given, same as
  `list`/`validate`) and that exact file is rewritten; the found file is also deployed if --target-org is given. When
  only --target-org is given, the binding is located and updated directly in the org via a temporary file, deployed,
  then discarded — no working-tree footprint.

  --developer-name identifies the binding to update and can't itself be changed by this command.

EXAMPLES
  $ sf simply aep at4dx domain-process-binding update --source-dir sfdx-source/core --source-dir sfdx-source/app --developer-name Account_Before_Insert_Assign_Owner --order 20 --no-active

  $ sf simply aep at4dx domain-process-binding update --target-org myOrg --developer-name Account_Before_Insert_Assign_Owner --class-to-inject AccountAssignOwnerActionV2
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/domain-process-binding/update.js)_

## `sf simply aep at4dx domain-process-binding validate`

Validate the AT4DX Trigger Action Framework bindings configured in an org or local source, failing when a wiring problem is found.

```
USAGE
  $ sf simply aep at4dx domain-process-binding validate [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d <value>...] [-s
    <value>...]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read bindings from. Use this for live-org discovery.
  -s, --sobject=<value>...     SObject API name(s) to filter to. Applies only to issues that name an SObject; issues
                               that span the whole scan (a duplicate DeveloperName, or a binding with no resolvable
                               SObject) are always reported, since filtering could hide the exact conflict they exist to
                               catch. If not specified, every issue is included.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate the AT4DX Trigger Action Framework bindings configured in an org or local source, failing when a wiring
  problem is found.

  Reads AT4DX's Trigger Action Framework Custom Metadata Type — `DomainProcessBinding__mdt` — either from a live org or
  from local Salesforce DX source, and checks it for problems `simply aep at4dx domain-process-binding list` doesn't
  fail on: two active records silently fighting over the same execution slot, a binding with no resolvable SObject, a
  binding whose declared process context doesn't match the field that's actually populated (so it never runs), the same
  DeveloperName defined more than once, an ambiguous SObject reference, RelatedDomainBindingSObject__c set to a standard
  object that can't actually go through an EntityDefinition relationship, and RelatedDomainBindingSObjectAlternate__c
  set to an object that didn't need the Alternate field. Exactly one of `--target-org` or `--source-dir` must be
  specified.

  Prints a table of every issue found. When --sobject is specified, scan-wide issues (a duplicate DeveloperName, or a
  binding with no resolvable SObject) print in their own section below the filtered table, since they can't be
  attributed to one SObject. Exits non-zero when any issue is an error (a warning alone doesn't fail the command) — use
  this in CI to gate on AT4DX wiring problems before they reach an org.

EXAMPLES
  $ sf simply aep at4dx domain-process-binding validate --target-org myOrg

  $ sf simply aep at4dx domain-process-binding validate --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx domain-process-binding validate --target-org myOrg --sobject Account

  $ sf simply aep at4dx domain-process-binding validate --target-org myOrg --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/domain-process-binding/validate.js)_

## `sf simply aep at4dx field-set-inclusion create`

Create a new AT4DX Selector field set inclusion (SelectorConfig_FieldSetInclusion__mdt) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx field-set-inclusion create -n <value> -s <value> -f <value> [--json] [--flags-dir <value>] [-d <value>] [-o <value>]
    [--api-version <value>] [--wait <value>] [--label <value>] [--sobject-alternate] [--active] [--force]

FLAGS
  -d, --source-dir=<value>      The package directory to create the field set inclusion's .md-meta.xml under. Created if
                                the customMetadata folder doesn't exist yet.
  -f, --fieldset-name=<value>   (required) FieldsetName__c — the field set to add to the selector's queried field list.
                                Unique org-wide across every SObject, not per-SObject.
  -n, --developer-name=<value>  (required) The record's DeveloperName. Must start with a letter, contain only letters,
                                numbers, and single underscores, not end with an underscore, and be 40 characters or
                                fewer.
  -o, --target-org=<value>      Deploy the generated field set inclusion to this org after writing it.
  -s, --sobject=<value>         (required) The SObject API name to bind the field set to (BindingSObject__c, or
                                BindingSObjectAlternate__c with --sobject-alternate).
      --[no-]active             IsActive__c. Defaults to true, matching the Custom Metadata Type's own default. Pass
                                --no-active to create it inactive.
      --api-version=<value>     Override the api version used for api requests made by this command
      --force                   Write (and deploy) even if validation finds an error-severity issue. Validation still
                                runs and its issues are still printed and returned.
      --label=<value>           The record's label. Defaults to --developer-name. Must be 40 characters or fewer.
      --[no-]sobject-alternate  Write --sobject to BindingSObjectAlternate__c instead of BindingSObject__c. Use this for
                                a SObject that can't be referenced through an EntityDefinition field at all (for example
                                ServiceResource and other Setup objects).
      --wait=<value>            [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a new AT4DX Selector field set inclusion (SelectorConfig_FieldSetInclusion__mdt) in local source and/or a
  connected org.

  Generates a `SelectorConfig_FieldSetInclusion.<DeveloperName>.md-meta.xml` file from the given flags and writes it
  under --source-dir, deploys it to --target-org, or both. Validates the resulting record — alongside everything else
  already in scope — with the same rules `simply aep at4dx field-set-inclusion validate` uses, and refuses to write if
  that introduces an error-severity issue unless --force is passed. At least one of --source-dir/--target-org is
  required; both may be given at once (write to source and deploy it live in the same run). Given --target-org alone,
  the file is written to a temporary directory, deployed, and discarded — no working-tree footprint.

  --sobject writes BindingSObject__c by default (pass --sobject-alternate to write BindingSObjectAlternate__c instead,
  for a SObject — such as ServiceResource and other Setup objects — that can't be referenced through an EntityDefinition
  field at all).

EXAMPLES
  $ sf simply aep at4dx field-set-inclusion create --source-dir sfdx-source/core --developer-name Account_Contact_Fields --sobject Account --fieldset-name ContactRelatedFields

  $ sf simply aep at4dx field-set-inclusion create --target-org myOrg --developer-name ServiceResource_Skills --sobject ServiceResource --sobject-alternate --fieldset-name SkillFields
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/field-set-inclusion/create.js)_

## `sf simply aep at4dx field-set-inclusion list`

List the AT4DX Selector field set inclusions configured in an org or local source.

```
USAGE
  $ sf simply aep at4dx field-set-inclusion list [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d
  <value>...]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read field set inclusions from. Use this for live-org
                               discovery.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the AT4DX Selector field set inclusions configured in an org or local source.

  Reads `SelectorConfig_FieldSetInclusion__mdt` — either from a live org or from local Salesforce DX source — and lists
  every record found. Unlike `simply aep at4dx binding list`, there's no priority/winner concept: every `IsActive__c:
  true` record for a selector's SObject contributes its field set simultaneously, so this is a flat table, not a
  resolved one. Exactly one of `--target-org` or `--source-dir` must be specified.

EXAMPLES
  $ sf simply aep at4dx field-set-inclusion list --target-org myOrg

  $ sf simply aep at4dx field-set-inclusion list --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx field-set-inclusion list --target-org myOrg --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/field-set-inclusion/list.js)_

## `sf simply aep at4dx field-set-inclusion update`

Update an existing AT4DX Selector field set inclusion (SelectorConfig_FieldSetInclusion__mdt) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx field-set-inclusion update -n <value> [--json] [--flags-dir <value>] [-d <value>...] [-o <value>] [--api-version <value>]
    [--wait <value>] [--label <value>] [-s <value>] [--sobject-alternate] [-f <value>] [--active] [--force]

FLAGS
  -d, --source-dir=<value>...   One or more paths to directories containing Salesforce DX source, searched for the
                                record to update.
  -f, --fieldset-name=<value>   FieldsetName__c — the field set to add to the selector's queried field list. Changing it
                                changes which field set is included. If not given, the existing value is kept.
  -n, --developer-name=<value>  (required) The DeveloperName of the record to update.
  -o, --target-org=<value>      Locate (when --source-dir isn't given) and/or deploy the record to this org.
  -s, --sobject=<value>         The SObject API name to bind the field set to. If not given, the existing value is kept.
      --[no-]active             IsActive__c. If not given, the existing value is kept. Pass --no-active to deactivate.
      --api-version=<value>     Override the api version used for api requests made by this command
      --force                   Write (and deploy) even if validation finds an error-severity issue. Validation still
                                runs and its issues are still printed and returned.
      --label=<value>           The record's label. If not given, the existing label is kept.
      --[no-]sobject-alternate  Write --sobject to BindingSObjectAlternate__c instead of BindingSObject__c, for a
                                SObject that can't be referenced through an EntityDefinition field at all (for example
                                ServiceResource and other Setup objects). If not given, the record keeps whichever field
                                it already uses — this flag only needs to be passed to change it.
      --wait=<value>            [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update an existing AT4DX Selector field set inclusion (SelectorConfig_FieldSetInclusion__mdt) in local source and/or a
  connected org.

  Finds the field set inclusion named --developer-name in local source and/or a connected org, applies only the fields
  given as flags — everything else, including which SObject reference field it uses, is preserved from the found record
  — and rewrites its `.md-meta.xml` file. Validates the resulting record — alongside everything else already in scope —
  with the same rules `simply aep at4dx field-set-inclusion validate` uses, and refuses to write if that introduces an
  error-severity issue unless --force is passed.

  When --source-dir is given, the record is located there (searched across every directory given, same as
  `list`/`validate`) and that exact file is rewritten; the found file is also deployed if --target-org is given. When
  only --target-org is given, the record is located and updated directly in the org via a temporary file, deployed, then
  discarded — no working-tree footprint.

  --developer-name identifies the record to update and can't itself be changed by this command.

EXAMPLES
  $ sf simply aep at4dx field-set-inclusion update --source-dir sfdx-source/core --source-dir sfdx-source/app --developer-name Account_Contact_Fields --no-active

  $ sf simply aep at4dx field-set-inclusion update --target-org myOrg --developer-name Account_Contact_Fields --fieldset-name ContactRelatedFieldsV2
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/field-set-inclusion/update.js)_

## `sf simply aep at4dx field-set-inclusion validate`

Validate the AT4DX Selector field set inclusions configured in an org or local source, failing when a wiring problem is found.

```
USAGE
  $ sf simply aep at4dx field-set-inclusion validate [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>]
  [-d <value>...]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read field set inclusions from. Use this for live-org
                               discovery.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate the AT4DX Selector field set inclusions configured in an org or local source, failing when a wiring problem
  is found.

  Reads `SelectorConfig_FieldSetInclusion__mdt` — either from a live org or from local Salesforce DX source — and checks
  them for problems `simply aep at4dx field-set-inclusion list` doesn't fail on: a record with no resolvable SObject, an
  ambiguous SObject reference, a SObject reference naming a standard object that can't actually go through an
  EntityDefinition metadata relationship, two records sharing a FieldsetName__c value (unique org-wide, not
  per-SObject), and the same DeveloperName defined more than once. Exactly one of `--target-org` or `--source-dir` must
  be specified.

  Prints a table of every issue found. Exits non-zero when any issue is an error (a warning alone doesn't fail the
  command) — use this in CI to gate on AT4DX field set inclusion wiring problems before they reach an org.

EXAMPLES
  $ sf simply aep at4dx field-set-inclusion validate --target-org myOrg

  $ sf simply aep at4dx field-set-inclusion validate --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx field-set-inclusion validate --target-org myOrg --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/field-set-inclusion/validate.js)_

## `sf simply aep at4dx platform-event-subscription create`

Create a new AT4DX Platform Event Distributor subscription (PlatformEvents_Subscription__mdt) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx platform-event-subscription create -n <value> --event-bus <value> --consumer <value> --matcher-rule
    MatchEventBus|MatchEventBusAndCategory|MatchEventBusAndEventName|MatchEventBusAndCategoryAndEventName [--json]
    [--flags-dir <value>] [-d <value>] [-o <value>] [--api-version <value>] [--wait <value>] [--label <value>]
    [--event-category <value>] [--event-name <value>] [--active] [--synchronous] [--force]

FLAGS
  -d, --source-dir=<value>
      The package directory to create the platform event subscription's .md-meta.xml under. Created if the customMetadata
      folder doesn't exist yet.

  -n, --developer-name=<value>
      (required) The record's DeveloperName. Must start with a letter, contain only letters, numbers, and single
      underscores, not end with an underscore, and be 40 characters or fewer.

  -o, --target-org=<value>
      Deploy the generated platform event subscription to this org after writing it.

  --[no-]active
      IsActive__c. Defaults to true, matching the Custom Metadata Type's own default. Pass --no-active to create it
      inactive.

  --api-version=<value>
      Override the api version used for api requests made by this command

  --consumer=<value>
      (required) Consumer__c — the IEventsConsumer-implementing Apex class name. Unique org-wide across every
      subscription.

  --event-bus=<value>
      (required) EventBus__c — the platform event object API name this subscription registers against, e.g. My_Event__e.

  --event-category=<value>
      EventCategory__c. Required when --matcher-rule is MatchEventBusAndCategory or MatchEventBusAndCategoryAndEventName —
      leaving it blank for those raises matcher-rule-missing-field.

  --event-name=<value>
      Event__c. Required when --matcher-rule is MatchEventBusAndEventName or MatchEventBusAndCategoryAndEventName —
      leaving it blank for those raises matcher-rule-missing-field.

  --force
      Write (and deploy) even if validation finds an error-severity issue. Validation still runs and its issues are still
      printed and returned.

  --label=<value>
      The record's label. Defaults to --developer-name. Must be 40 characters or fewer.

  --matcher-rule=<option>
      (required) MatcherRule__c — which of --event-category/--event-name the distributor's matcher dereferences for this
      subscription. One of MatchEventBus, MatchEventBusAndCategory, MatchEventBusAndEventName,
      MatchEventBusAndCategoryAndEventName.
      <options: MatchEventBus|MatchEventBusAndCategory|MatchEventBusAndEventName|MatchEventBusAndCategoryAndEventName>

  --[no-]synchronous
      Execute_Synchronous__c. Defaults to false. Pass --synchronous to have the distributor invoke this consumer
      synchronously.

  --wait=<value>
      [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a new AT4DX Platform Event Distributor subscription (PlatformEvents_Subscription__mdt) in local source and/or a
  connected org.

  Generates a `PlatformEvents_Subscription.<DeveloperName>.md-meta.xml` file from the given flags and writes it under
  --source-dir, deploys it to --target-org, or both. Validates the resulting record — alongside everything else already
  in scope — with the same rules `simply aep at4dx platform-event-subscription validate` uses, and refuses to write if
  that introduces an error-severity issue unless --force is passed. At least one of --source-dir/--target-org is
  required; both may be given at once (write to source and deploy it live in the same run). Given --target-org alone,
  the file is written to a temporary directory, deployed, and discarded — no working-tree footprint.

  --matcher-rule controls which of --event-category/--event-name the distributor's matcher dereferences for this
  subscription: MatchEventBus dereferences neither (the whole bus matches, once a category or event name gets it past
  the distributor's pre-filter — see `simply aep at4dx platform-event-subscription validate`'s unreachable-subscription
  rule for why at least one should usually be set anyway), MatchEventBusAndCategory requires --event-category,
  MatchEventBusAndEventName requires --event-name, and MatchEventBusAndCategoryAndEventName requires both. Leaving the
  field a MatcherRule needs blank is exactly the matcher-rule-missing-field hazard validation catches — see that
  command's description for why it matters at runtime.

EXAMPLES
  $ sf simply aep at4dx platform-event-subscription create --source-dir sfdx-source/core --developer-name Account_Change_Subscriber --event-bus Account_Change__e --consumer AccountChangeConsumer --matcher-rule MatchEventBusAndCategory --event-category Finance

  $ sf simply aep at4dx platform-event-subscription create --target-org myOrg --developer-name Account_Change_Subscriber --event-bus Account_Change__e --consumer AccountChangeConsumer --matcher-rule MatchEventBusAndCategoryAndEventName --event-category Finance --event-name AccountUpdated
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/platform-event-subscription/create.js)_

## `sf simply aep at4dx platform-event-subscription list`

List the AT4DX Platform Event Distributor subscriptions configured in an org or local source.

```
USAGE
  $ sf simply aep at4dx platform-event-subscription list [--json] [--flags-dir <value>] [-o <value>] [--api-version
  <value>] [-d <value>...]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read platform event subscriptions from. Use this for
                               live-org discovery.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the AT4DX Platform Event Distributor subscriptions configured in an org or local source.

  Reads `PlatformEvents_Subscription__mdt` — either from a live org or from local Salesforce DX source — and lists every
  record found, grouped by event bus then category. Unlike `simply aep at4dx binding list`, there's no priority/winner
  concept: every `IsActive__c: true` subscription for a matching event is invoked by the distributor, so this is a flat
  table, not a resolved one. Exactly one of `--target-org` or `--source-dir` must be specified.

EXAMPLES
  $ sf simply aep at4dx platform-event-subscription list --target-org myOrg

  $ sf simply aep at4dx platform-event-subscription list --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx platform-event-subscription list --target-org myOrg --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/platform-event-subscription/list.js)_

## `sf simply aep at4dx platform-event-subscription simulate`

Simulate the AT4DX Platform Event Distributor's consumer resolution for a hypothetical event, and show which subscriptions would receive it and why the rest wouldn't.

```
USAGE
  $ sf simply aep at4dx platform-event-subscription simulate --event-bus <value> [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d
    <value>...] [--category <value>] [--event-name <value>]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read platform event subscriptions from. Use this for
                               live-org discovery.
      --api-version=<value>    Override the api version used for api requests made by this command
      --category=<value>       The hypothetical event's Category__c value. Omit to simulate an event with no category.
      --event-bus=<value>      (required) The platform event object API name (EventBus__c) of the hypothetical event to
                               simulate, e.g. My_Event__e.
      --event-name=<value>     The hypothetical event's EventName__c value. Omit to simulate an event with no event
                               name.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Simulate the AT4DX Platform Event Distributor's consumer resolution for a hypothetical event, and show which
  subscriptions would receive it and why the rest wouldn't.

  Reads `PlatformEvents_Subscription__mdt` — either from a live org or from local Salesforce DX source — and
  reimplements `PlatformEventDistributor`'s decision sequence against a hypothetical event you describe with
  `--event-bus`, `--category`, and `--event-name`: restrict to subscriptions on that bus, drop inactive records the
  distributor's own query never loads, apply `triggerHandler`'s pre-filter, then each record's `MatcherRule__c` branch.
  Exactly one of `--target-org` or `--source-dir` must be specified.

  Prints the exact consumer set the distributor would build, in order, tagged synchronous or asynchronous from
  `Execute_Synchronous__c`, plus every subscription on that bus that would _not_ receive the event and the structured
  reason why: `inactive`, `prefiltered` (the pre-filter rejected it before any matcher rule ran),
  `matcher-rule-missing-field` (the matcher rule dereferences a blank match field — a real NullPointerException in the
  org), or `no-match` (every field the matcher rule needs is present, but the values don't match this event).

  This is the same evaluation `simply aep at4dx platform-event-subscription validate` uses to derive
  `matcher-rule-missing-field` and `unreachable-subscription` — running it here against a concrete hypothetical event is
  how you confirm a subscription actually receives what you expect it to, beyond what `validate`'s static checks can
  tell you.

EXAMPLES
  $ sf simply aep at4dx platform-event-subscription simulate --target-org myOrg --event-bus Account_Change__e --category Finance --event-name AccountUpdated

  $ sf simply aep at4dx platform-event-subscription simulate --source-dir sfdx-source/core --event-bus Account_Change__e --event-name AccountUpdated

  $ sf simply aep at4dx platform-event-subscription simulate --target-org myOrg --event-bus Account_Change__e --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/platform-event-subscription/simulate.js)_

## `sf simply aep at4dx platform-event-subscription update`

Update an existing AT4DX Platform Event Distributor subscription (PlatformEvents_Subscription__mdt) in local source and/or a connected org.

```
USAGE
  $ sf simply aep at4dx platform-event-subscription update -n <value> [--json] [--flags-dir <value>] [-d <value>...] [-o <value>] [--api-version <value>]
    [--wait <value>] [--label <value>] [--event-bus <value>] [--consumer <value>] [--matcher-rule
    MatchEventBus|MatchEventBusAndCategory|MatchEventBusAndEventName|MatchEventBusAndCategoryAndEventName]
    [--event-category <value>] [--event-name <value>] [--active] [--synchronous] [--force]

FLAGS
  -d, --source-dir=<value>...   One or more paths to directories containing Salesforce DX source, searched for the
                                record to update.
  -n, --developer-name=<value>  (required) The DeveloperName of the record to update.
  -o, --target-org=<value>      Locate (when --source-dir isn't given) and/or deploy the record to this org.
      --[no-]active             IsActive__c. If not given, the existing value is kept. Pass --no-active to deactivate.
      --api-version=<value>     Override the api version used for api requests made by this command
      --consumer=<value>        Consumer__c. If not given, the existing value is kept. Unique org-wide across every
                                subscription.
      --event-bus=<value>       EventBus__c. If not given, the existing value is kept.
      --event-category=<value>  EventCategory__c. If not given, the existing value is kept. Required when the record's
                                MatcherRule__c is MatchEventBusAndCategory or MatchEventBusAndCategoryAndEventName —
                                leaving it blank for those raises matcher-rule-missing-field.
      --event-name=<value>      Event__c. If not given, the existing value is kept. Required when the record's
                                MatcherRule__c is MatchEventBusAndEventName or MatchEventBusAndCategoryAndEventName —
                                leaving it blank for those raises matcher-rule-missing-field.
      --force                   Write (and deploy) even if validation finds an error-severity issue. Validation still
                                runs and its issues are still printed and returned.
      --label=<value>           The record's label. If not given, the existing label is kept.
      --matcher-rule=<option>   MatcherRule__c — which of --event-category/--event-name the distributor's matcher
                                dereferences for this subscription. If not given, the existing value is kept.
                                <options: MatchEventBus|MatchEventBusAndCategory|MatchEventBusAndEventName|MatchEventBus
                                AndCategoryAndEventName>
      --[no-]synchronous        Execute_Synchronous__c. If not given, the existing value is kept. Pass --no-synchronous
                                to have the distributor invoke this consumer asynchronously.
      --wait=<value>            [default: 33] Deploy poll timeout, in minutes. Only meaningful with --target-org.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update an existing AT4DX Platform Event Distributor subscription (PlatformEvents_Subscription__mdt) in local source
  and/or a connected org.

  Finds the platform event subscription named --developer-name in local source and/or a connected org, applies only the
  fields given as flags — everything else is preserved from the found record — and rewrites its `.md-meta.xml` file.
  Validates the resulting record — alongside everything else already in scope — with the same rules `simply aep at4dx
  platform-event-subscription validate` uses, and refuses to write if that introduces an error-severity issue unless
  --force is passed.

  When --source-dir is given, the record is located there (searched across every directory given, same as
  `list`/`validate`) and that exact file is rewritten; the found file is also deployed if --target-org is given. When
  only --target-org is given, the record is located and updated directly in the org via a temporary file, deployed, then
  discarded — no working-tree footprint.

  --developer-name identifies the record to update and can't itself be changed by this command. --consumer, unlike
  --developer-name, is an ordinary field on this record — changing it is a plain value update, not a
  delete-and-recreate, even though it reads as the subscription's identity in most tooling.

EXAMPLES
  $ sf simply aep at4dx platform-event-subscription update --source-dir sfdx-source/core --developer-name Account_Change_Subscriber --no-active

  $ sf simply aep at4dx platform-event-subscription update --target-org myOrg --developer-name Account_Change_Subscriber --consumer AccountChangeConsumerV2
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/platform-event-subscription/update.js)_

## `sf simply aep at4dx platform-event-subscription validate`

Validate the AT4DX Platform Event Distributor subscriptions configured in an org or local source, failing when a wiring problem is found.

```
USAGE
  $ sf simply aep at4dx platform-event-subscription validate [--json] [--flags-dir <value>] [-o <value>] [--api-version
  <value>] [-d <value>...]

FLAGS
  -d, --source-dir=<value>...  One or more paths to directories containing Salesforce DX source. Use this for
                               local-source discovery.
  -o, --target-org=<value>     Username or alias of the org to read platform event subscriptions from. Use this for
                               live-org discovery.
      --api-version=<value>    Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate the AT4DX Platform Event Distributor subscriptions configured in an org or local source, failing when a
  wiring problem is found.

  Reads `PlatformEvents_Subscription__mdt` — either from a live org or from local Salesforce DX source — and checks them
  for problems `simply aep at4dx platform-event-subscription list` doesn't fail on: a blank or unrecognized
  EventBus__c/Consumer__c/MatcherRule__c, a matcher rule that dereferences a blank match field (a real
  NullPointerException risk at runtime), a MatchEventBus record the distributor's own pre-filter can never admit, an
  event bus missing fields the distributor reads (only checked for a bus this command can see the field list of), two
  records sharing a Consumer__c value (unique org-wide), and the same DeveloperName defined more than once. Exactly one
  of `--target-org` or `--source-dir` must be specified.

  Several of these problems fail silently at runtime in a real org — PlatformEventDistributor's consumer construction
  only logs to System.debug on failure, and one malformed record can take down every subscription's DI module. Catching
  them here, before deploy, is the whole point of this command.

  Prints a table of every issue found. Exits non-zero when any issue is an error (a warning alone doesn't fail the
  command) — use this in CI to gate on AT4DX platform event subscription wiring problems before they reach an org.

EXAMPLES
  $ sf simply aep at4dx platform-event-subscription validate --target-org myOrg

  $ sf simply aep at4dx platform-event-subscription validate --source-dir sfdx-source/core --source-dir sfdx-source/app

  $ sf simply aep at4dx platform-event-subscription validate --target-org myOrg --json
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/at4dx/platform-event-subscription/validate.js)_

## `sf simply aep generate`

Generate selector, domain, and unit-of-work layers for an SObject in one run.

```
USAGE
  $ sf simply aep generate -o <value> -s <value> -f at4dx|fflib [--json] [--flags-dir <value>] [-a <value>] [--prefix
    <value>] [--selector] [--domain] [--unit-of-work] [--sequence <value>] [-d <value>] [--dry-run] [--overwrite]
    [--force]

FLAGS
  -a, --api-version=<value>  Override the api version used for api requests made by this command
  -d, --output-dir=<value>   [default: generated-files] Directory to write into, relative to the project root unless
                             absolute.
  -f, --flavor=<option>      (required) Framework to generate for: at4dx or fflib.
                             <options: at4dx|fflib>
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -s, --sobject=<value>      (required) API name of the SObject to generate for. The generators describe it in
                             --target-org.
      --domain               Generate the domain layer and its trigger.
      --dry-run              Show the files that would be written, and any validation issues, without writing anything.
      --force                Write even if validation finds an error-severity issue the generated binding records would
                             introduce. The issues are still printed and returned.
      --overwrite            Replace files that already exist at a planned path. Without it, the command refuses before
                             writing anything.
      --prefix=<value>       Class-name prefix, upper-cased and joined with an underscore (--prefix acme gives
                             ACME_Accounts).
      --selector             Generate the selector layer.
      --sequence=<value>     BindingSequence__c for the unit-of-work binding (at4dx only): where the SObject falls in
                             the commit order, lower first.
      --unit-of-work         Generate the unit-of-work binding (at4dx) or print the Application entry to add (fflib).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate selector, domain, and unit-of-work layers for an SObject in one run.

  Describes --sobject in --target-org once and scaffolds every layer you select (at least one of --selector, --domain,
  or --unit-of-work) into --output-dir, sharing --flavor and --prefix. With --flavor at4dx each layer also gets its
  Application Factory binding record.

  Before writing, the binding records are checked against the project's package directories and --output-dir with the
  rules `simply aep at4dx binding validate` uses. An error-severity issue they would introduce — a second Domain binding
  for the same SObject, say — stops the run unless you pass --force; problems that were already there don't. Existing
  files stop it too unless you pass --overwrite. Nothing is written in either case.

  With --flavor fflib, --unit-of-work writes no file: fflib has no unit-of-work binding, so the command prints the
  Application factory entry to add by hand, and returns it as manualSteps.

EXAMPLES
  Generate all three AT4DX layers for Account:

    $ sf simply aep generate --target-org myOrg --sobject Account --flavor at4dx --selector --domain --unit-of-work

  Preview an fflib selector and domain with a class prefix, writing nothing:

    $ sf simply aep generate --target-org myOrg --sobject Property__c --flavor fflib --prefix acme --selector \
      --domain --dry-run

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write into, relative to the project root unless absolute.

    Files go under main/classes, main/schema, and test/classes inside it. Defaults to generated-files, as apx's
    --output-path did, so generated paths don't move.

  -f, --flavor=at4dx|fflib  Framework to generate for: at4dx or fflib.

    Sets the templates for every file: the interface and implementation shape, base classes, and whether Application
    Factory binding records are written. fflib writes none; at4dx writes one per layer.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/generate.js)_

## `sf simply aep generate domain`

Generate a domain class, its interface, test, and trigger, and its AT4DX binding for an SObject.

```
USAGE
  $ sf simply aep generate domain -o <value> -s <value> -f at4dx|fflib [--json] [--flags-dir <value>] [-a <value>] [--prefix
    <value>] [-d <value>] [--dry-run] [--overwrite] [--force]

FLAGS
  -a, --api-version=<value>  Override the api version used for api requests made by this command
  -d, --output-dir=<value>   [default: generated-files] Directory to write into, relative to the project root unless
                             absolute.
  -f, --flavor=<option>      (required) Framework to generate for: at4dx or fflib.
                             <options: at4dx|fflib>
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -s, --sobject=<value>      (required) API name of the SObject to generate for. The generators describe it in
                             --target-org.
      --dry-run              Show the files that would be written, and any validation issues, without writing anything.
      --force                Write even if validation finds an error-severity issue the generated binding records would
                             introduce. The issues are still printed and returned.
      --overwrite            Replace files that already exist at a planned path. Without it, the command refuses before
                             writing anything.
      --prefix=<value>       Class-name prefix, upper-cased and joined with an underscore (--prefix acme gives
                             ACME_Accounts).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a domain class, its interface, test, and trigger, and its AT4DX binding for an SObject.

  Describes --sobject in --target-org and scaffolds the domain into --output-dir: the implementation, its interface, a
  unit test, the trigger that hands every event to fflib_SObjectDomain.triggerHandler, and their -meta.xml files. With
  --flavor at4dx it also writes the ApplicationFactory_DomainBinding record.

  An SObject can have only one Domain binding, so generating one where the project already has one fails validation;
  pass --force to write it anyway. See `simply aep generate --help` for the full --force and --overwrite rules.

EXAMPLES
  Generate an AT4DX domain for Account:

    $ sf simply aep generate domain --target-org myOrg --sobject Account --flavor at4dx

  Preview the files without writing them:

    $ sf simply aep generate domain --target-org myOrg --sobject Account --flavor at4dx --dry-run

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write into, relative to the project root unless absolute.

    Files go under main/classes, main/schema, and test/classes inside it. Defaults to generated-files, as apx's
    --output-path did, so generated paths don't move.

  -f, --flavor=at4dx|fflib  Framework to generate for: at4dx or fflib.

    Sets the templates for every file: the interface and implementation shape, base classes, and whether Application
    Factory binding records are written. fflib writes none; at4dx writes one per layer.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/generate/domain.js)_

## `sf simply aep generate selector`

Generate a selector class, its interface and test, and its AT4DX binding for an SObject.

```
USAGE
  $ sf simply aep generate selector -o <value> -s <value> -f at4dx|fflib [--json] [--flags-dir <value>] [-a <value>] [--prefix
    <value>] [-d <value>] [--dry-run] [--overwrite] [--force]

FLAGS
  -a, --api-version=<value>  Override the api version used for api requests made by this command
  -d, --output-dir=<value>   [default: generated-files] Directory to write into, relative to the project root unless
                             absolute.
  -f, --flavor=<option>      (required) Framework to generate for: at4dx or fflib.
                             <options: at4dx|fflib>
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -s, --sobject=<value>      (required) API name of the SObject to generate for. The generators describe it in
                             --target-org.
      --dry-run              Show the files that would be written, and any validation issues, without writing anything.
      --force                Write even if validation finds an error-severity issue the generated binding records would
                             introduce. The issues are still printed and returned.
      --overwrite            Replace files that already exist at a planned path. Without it, the command refuses before
                             writing anything.
      --prefix=<value>       Class-name prefix, upper-cased and joined with an underscore (--prefix acme gives
                             ACME_Accounts).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a selector class, its interface and test, and its AT4DX binding for an SObject.

  Describes --sobject in --target-org and scaffolds the selector into --output-dir: the implementation (selecting every
  filterable, non-textarea field), its interface, a unit test, and their -meta.xml files. With --flavor at4dx it also
  writes the ApplicationFactory_SelectorBinding record, using BindingSObject__c when EntityDefinition can reference the
  object and BindingSObjectAlternate__c when it can't.

  The binding is checked against the project's package directories and --output-dir before anything is written; see
  `simply aep generate --help` for the --force and --overwrite rules.

EXAMPLES
  Generate an AT4DX selector for Account:

    $ sf simply aep generate selector --target-org myOrg --sobject Account --flavor at4dx

  Generate an fflib selector with a class prefix:

    $ sf simply aep generate selector --target-org myOrg --sobject Property__c --flavor fflib --prefix acme

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write into, relative to the project root unless absolute.

    Files go under main/classes, main/schema, and test/classes inside it. Defaults to generated-files, as apx's
    --output-path did, so generated paths don't move.

  -f, --flavor=at4dx|fflib  Framework to generate for: at4dx or fflib.

    Sets the templates for every file: the interface and implementation shape, base classes, and whether Application
    Factory binding records are written. fflib writes none; at4dx writes one per layer.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/generate/selector.js)_

## `sf simply aep generate service`

Generate a service facade, interface, implementation, exception, and test, and its AT4DX binding.

```
USAGE
  $ sf simply aep generate service --service-basename <value> -f at4dx|fflib [--json] [--flags-dir <value>] [-o <value>] [-a
    <value>] [--prefix <value>] [-d <value>] [--dry-run] [--overwrite] [--force]

FLAGS
  -a, --api-version=<value>       Override the api version used for api requests made by this command
  -d, --output-dir=<value>        [default: generated-files] Directory to write into, relative to the project root
                                  unless absolute.
  -f, --flavor=<option>           (required) Framework to generate for: at4dx or fflib.
                                  <options: at4dx|fflib>
  -o, --target-org=<value>        Org whose API version the generated metadata declares, when --api-version isn't given.
                                  Nothing is read from it.
      --dry-run                   Show the files that would be written, and any validation issues, without writing
                                  anything.
      --force                     Write even if validation finds an error-severity issue the generated binding records
                                  would introduce. The issues are still printed and returned.
      --overwrite                 Replace files that already exist at a planned path. Without it, the command refuses
                                  before writing anything.
      --prefix=<value>            Class-name prefix, upper-cased and joined with an underscore (--prefix acme gives
                                  ACME_Accounts).
      --service-basename=<value>  (required) Base name for the generated classes, used as given (not pluralized).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a service facade, interface, implementation, exception, and test, and its AT4DX binding.

  Scaffolds a service named from --service-basename into --output-dir — `--service-basename Billing` gives
  BillingService, IBillingService, BillingServiceImpl, BillingServiceException, and BillingServiceTest — with their
  -meta.xml files. With --flavor at4dx it also writes the ApplicationFactory_ServiceBinding record mapping the interface
  to the implementation.

  A service isn't tied to an SObject, so nothing is described and no org is needed. The generated -meta.xml files
  declare --api-version, else the version of --target-org if one is given, else 60.0.

EXAMPLES
  Generate an AT4DX service without an org:

    $ sf simply aep generate service --service-basename LimitMonitors --flavor at4dx --api-version 62.0

  Generate an fflib service at a connected org's API version:

    $ sf simply aep generate service --target-org myOrg --service-basename Billing --flavor fflib

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write into, relative to the project root unless absolute.

    Files go under main/classes, main/schema, and test/classes inside it. Defaults to generated-files, as apx's
    --output-path did, so generated paths don't move.

  -f, --flavor=at4dx|fflib  Framework to generate for: at4dx or fflib.

    Sets the templates for every file: the interface and implementation shape, base classes, and whether Application
    Factory binding records are written. fflib writes none; at4dx writes one per layer.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/generate/service.js)_

## `sf simply aep generate unit-of-work`

Generate an AT4DX unit-of-work binding for an SObject, or print the fflib Application entry to add.

```
USAGE
  $ sf simply aep generate unit-of-work -o <value> -s <value> -f at4dx|fflib [--json] [--flags-dir <value>] [-a <value>] [--prefix
    <value>] [--sequence <value>] [-d <value>] [--dry-run] [--overwrite] [--force]

FLAGS
  -a, --api-version=<value>  Override the api version used for api requests made by this command
  -d, --output-dir=<value>   [default: generated-files] Directory to write into, relative to the project root unless
                             absolute.
  -f, --flavor=<option>      (required) Framework to generate for: at4dx or fflib.
                             <options: at4dx|fflib>
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -s, --sobject=<value>      (required) API name of the SObject to generate for. The generators describe it in
                             --target-org.
      --dry-run              Show the files that would be written, and any validation issues, without writing anything.
      --force                Write even if validation finds an error-severity issue the generated binding records would
                             introduce. The issues are still printed and returned.
      --overwrite            Replace files that already exist at a planned path. Without it, the command refuses before
                             writing anything.
      --prefix=<value>       Class-name prefix, upper-cased and joined with an underscore (--prefix acme gives
                             ACME_Accounts).
      --sequence=<value>     BindingSequence__c: where the SObject falls in the commit order, lower first. Defaults to
                             1000.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an AT4DX unit-of-work binding for an SObject, or print the fflib Application entry to add.

  With --flavor at4dx, writes the ApplicationFactory_UnitOfWorkBinding record registering --sobject with the Unit of
  Work at --sequence. With --flavor fflib nothing is written, since fflib has no unit-of-work binding: the command
  prints the Application.UnitOfWorkFactory entry to add by hand, and returns it as manualSteps.

  Two unit-of-work bindings can't share a sequence or an SObject, so a run that would introduce either fails validation
  unless you pass --force.

EXAMPLES
  Register Account with the AT4DX Unit of Work:

    $ sf simply aep generate unit-of-work --target-org myOrg --sobject Account --flavor at4dx --sequence 1000

  Print the fflib Application entry for Account:

    $ sf simply aep generate unit-of-work --target-org myOrg --sobject Account --flavor fflib

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to write into, relative to the project root unless absolute.

    Files go under main/classes, main/schema, and test/classes inside it. Defaults to generated-files, as apx's
    --output-path did, so generated paths don't move.

  -f, --flavor=at4dx|fflib  Framework to generate for: at4dx or fflib.

    Sets the templates for every file: the interface and implementation shape, base classes, and whether Application
    Factory binding records are written. fflib writes none; at4dx writes one per layer.
```

_See code: [@simplysf/simply-aep](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-aep@1.0.2/packages/simply-aep/lib/commands/simply/aep/generate/unit-of-work.js)_

## `sf simply analytics report soql`

Convert a Salesforce report into the SOQL query for the same records.

```
USAGE
  $ sf simply analytics report soql [--json] [--flags-dir <value>] [-f <value>] [-r <value>] [-o <value>] [--api-version <value>]
    [--aggregate] [--strict] [--output-file <value>]

FLAGS
  -f, --file=<value>         Path to a report's .report-meta.xml file.
  -o, --target-org=<value>   Org to read the report from, and to look up field types, custom report types and the
                             running user in.
  -r, --report=<value>       Report in the org to convert: its ID (00O...) or its full name,
                             <FolderDeveloperName>/<ReportDeveloperName>.
      --aggregate            For a summary or matrix report, group the rows as the report does, with a record count and
                             each column's summaries.
      --api-version=<value>  Override the api version used for api requests made by this command
      --output-file=<value>  Write the query to this file instead of standard output.
      --strict               Fail if any part of the report can't be expressed in SOQL, instead of leaving it out with a
                             warning.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Convert a Salesforce report into the SOQL query for the same records.

  Reads a report from a `.report-meta.xml` file (`--file`) or from an org (`--report`), and prints the SOQL query that
  returns the same records: its columns, filters and filter logic, time frame, standard filters, cross filters,
  groupings and sort.

  Standard output gets the query and nothing else, so it can be piped into `sf data query` or saved as a `.soql` file.
  Anything SOQL can't express, such as a bucket field, a row-level formula or a role hierarchy filter, is left out of
  the query and listed as a warning on standard error. Use `--strict` to fail instead.

  A "My" report (for example, "My opportunities") becomes `OwnerId = '<ID>'`, using the ID of the target org's user, and
  the command says so on standard error. Without an org, that condition is left out with a warning.

  Supported report types: any custom report type, and the standard Opportunities, Accounts, Contacts & Accounts, Leads
  and Cases report types. Joined reports aren't supported.

  For a report from a file, custom report types and custom fields are read from the project the file is in. The target
  org, when there is one, supplies everything else, such as standard field types: without it, values on fields whose
  type isn't known are written as text, with a warning.

  A summary or matrix report converts to one row per record, ordered by its groupings. Use `--aggregate` to group the
  rows instead, with `GROUP BY`, a record count, and each column's summaries.

EXAMPLES
  Convert a report in the project:

    $ sf simply analytics report soql --file force-app/main/default/reports/Sales/Open_Pipeline.report-meta.xml

  Convert a report in an org, by ID:

    $ sf simply analytics report soql --report 00O5e000008AbCdEAF --target-org my-org

  Convert a report by its full name, and run the query:

    $ sf data query --target-org my-org --query "$(sf simply analytics report soql --report Sales/Open_Pipeline \
      --target-org my-org)"

  Convert a summary report into a grouped query, and save it:

    $ sf simply analytics report soql --report Sales/Pipeline_By_Stage --aggregate --output-file pipeline.soql

  Fail if anything can't be converted exactly:

    $ sf simply analytics report soql --file force-app/main/default/reports/Sales/Open_Pipeline.report-meta.xml \
      --target-org my-org --strict
```

_See code: [@simplysf/simply-analytics](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-analytics@1.0.2/packages/simply-analytics/lib/commands/simply/analytics/report/soql.js)_

## `sf simply apex execute`

Execute anonymous Apex code.

```
USAGE
  $ sf simply apex execute -o <value> -f <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -f, --file=<value>         (required) Path to Apex file
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Execute anonymous Apex code.

  Executes an anonymous block of Apex code from a local .apex file against a target org and reports the compile and
  execution results, including any debug logs produced.

EXAMPLES
  $ sf simply apex execute --target-org myOrg --file scripts/apex/data-fix.apex

FLAG DESCRIPTIONS
  -f, --file=<value>  Path to Apex file

    The path to the local .apex file containing the anonymous Apex code to execute.
```

_See code: [@simplysf/simply-apex](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-apex@2.1.2/packages/simply-apex/lib/commands/simply/apex/execute.js)_

## `sf simply apex logs purge`

Purge Apex debug logs.

```
USAGE
  $ sf simply apex logs purge -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-w <value>] [-b] [--wait
    <value>]

FLAGS
  -b, --use-bulk-api         Use Bulk API v2 to query and delete the logs.
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -w, --where=<value>        SOQL WHERE clause
      --api-version=<value>  Override the api version used for api requests made by this command
      --wait=<value>         Number of minutes to wait for the Bulk API jobs to finish.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Purge Apex debug logs.

  Deletes ApexLog records from the target org. By default all logs are purged; use --where to scope the deletion to a
  subset of logs.

EXAMPLES
  $ sf simply apex logs purge --target-org myOrg

  $ sf simply apex logs purge --target-org myOrg --where "Status = 'Success'"

  $ sf simply apex logs purge --target-org myOrg --use-bulk-api

  $ sf simply apex logs purge --target-org myOrg --use-bulk-api --wait 60

FLAG DESCRIPTIONS
  -b, --use-bulk-api  Use Bulk API v2 to query and delete the logs.

    Runs the whole purge as two Bulk API v2 jobs instead of a Tooling API query followed by chunked REST deletes. Bulk
    API processes the deletion asynchronously and does not consume the org's REST API request limit, which suits purges
    of tens of thousands of logs. For small purges the default REST path is faster, since it avoids the overhead of
    creating, uploading, and polling a job.

  -w, --where=<value>  SOQL WHERE clause

    A WHERE clause used to filter which ApexLog records are purged (e.g. "Status = 'Success'").

  --wait=<value>  Number of minutes to wait for the Bulk API jobs to finish.

    Only applies with --use-bulk-api. The command polls the query and delete jobs until they complete or this timeout
    elapses, then throws.
```

_See code: [@simplysf/simply-apex](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-apex@2.1.2/packages/simply-apex/lib/commands/simply/apex/logs/purge.js)_

## `sf simply apex test-suite generate`

Generate an Apex test suite from source.

```
USAGE
  $ sf simply apex test-suite generate -d <value>... -n <value> --output-dir <value> [--json] [--flags-dir <value>]

FLAGS
  -d, --source-dir=<value>...  (required) Directories to scan for Apex classes
  -n, --name=<value>           (required) API name for the test suite
      --output-dir=<value>     (required) Output directory

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate an Apex test suite from source.

  Scans one or more source directories for Apex classes, keeps only the ones whose first meaningful line (skipping
  leading blank lines and comments) is an @IsTest annotation, and writes an ApexTestSuite metadata file listing them.
  Every run regenerates the file from scratch based on the current state of --source-dir; an existing file with the same
  name is always overwritten.

EXAMPLES
  $ sf simply apex test-suite generate --source-dir force-app/main/default/classes --name My_Suite --output-dir force-app/main/default/testSuites

  $ sf simply apex test-suite generate --source-dir force-app/main/default/classes --source-dir force-app/extra/classes --name All_Tests --output-dir force-app/main/default/testSuites

FLAG DESCRIPTIONS
  -d, --source-dir=<value>...  Directories to scan for Apex classes

    One or more directories to scan, recursively, for Apex classes. Only classes whose first meaningful line is an
    @IsTest annotation are included in the generated suite.

  -n, --name=<value>  API name for the test suite

    The API name for the generated test suite; also used to derive the output filename, <name>.testSuite-meta.xml.

  --output-dir=<value>  Output directory

    The directory to write the generated ApexTestSuite metadata file to. Not automatically suffixed with testSuites/ —
    pass that directory explicitly, e.g. force-app/main/default/testSuites.
```

_See code: [@simplysf/simply-apex](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-apex@2.1.2/packages/simply-apex/lib/commands/simply/apex/test-suite/generate.js)_

## `sf simply apex trace setup`

Configure a debug log trace flag for the current user, or another user.

```
USAGE
  $ sf simply apex trace setup -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [--on-behalf-of <value>]
    [--log-level <value>] [--start-date <value>] [--end-date <value>]

FLAGS
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
      --api-version=<value>   Override the api version used for api requests made by this command
      --end-date=<value>      Expiration date/time of the trace flag, as an ISO 8601 date-time.
      --log-level=<value>     Developer name of an existing debug level to use for the trace flag.
      --on-behalf-of=<value>  Configure the trace flag for another user, identified by a "Field:Value" pair.
      --start-date=<value>    Start date/time of the trace flag, as an ISO 8601 date-time.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Configure a debug log trace flag for the current user, or another user.

  Creates or updates a DEVELOPER_LOG trace flag for the target user, using the FINEST/FINER "ReplayDebuggerLevels" debug
  level suitable for the Apex Replay Debugger and running for 24 hours starting now, by default. Use --on-behalf-of to
  configure the trace flag for a different user instead; --log-level, --start-date, and --end-date override the other
  defaults.

EXAMPLES
  $ sf simply apex trace setup --target-org myOrg

  $ sf simply apex trace setup --target-org myOrg --on-behalf-of Username:someuser@example.com

  $ sf simply apex trace setup --target-org myOrg --on-behalf-of FederationIdentifier:123456

  $ sf simply apex trace setup --target-org myOrg --log-level MyCustomDebugLevel --start-date 2026-08-18T09:00:00Z --end-date 2026-08-19T09:00:00Z

FLAG DESCRIPTIONS
  --end-date=<value>  Expiration date/time of the trace flag, as an ISO 8601 date-time.

    Defaults to 24 hours after the start date/time.

  --log-level=<value>  Developer name of an existing debug level to use for the trace flag.

    Must already exist in the org; it's looked up but never created or modified. Defaults to the "ReplayDebuggerLevels"
    debug level, which is created automatically if it doesn't exist.

  --on-behalf-of=<value>  Configure the trace flag for another user, identified by a "Field:Value" pair.

    Any unique User field can be used, for example "Username:someuser@example.com" or "FederationIdentifier:123456".

  --start-date=<value>  Start date/time of the trace flag, as an ISO 8601 date-time.

    Defaults to the current date/time.
```

_See code: [@simplysf/simply-apex](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-apex@2.1.2/packages/simply-apex/lib/commands/simply/apex/trace/setup.js)_

## `sf simply apex trace silence`

Silence debug logs for specific Apex classes.

```
USAGE
  $ sf simply apex trace silence -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-c <value> | --classes-file
    <value>] [--fflib] [--at4dx] [--force-di]

FLAGS
  -c, --classes=<value>       Comma-separated Apex class names
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
      --api-version=<value>   Override the api version used for api requests made by this command
      --at4dx                 Silence at4dx base classes
      --classes-file=<value>  Path to a JSON file listing classes to silence
      --fflib                 Silence fflib base classes
      --force-di              Silence force-di base classes

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Silence debug logs for specific Apex classes.

  Creates or updates a 24-hour CLASS_TRACING trace flag with a fully suppressed (NONE) debug level for each specified
  Apex class, preventing those classes from generating debug log output. If a class already has a trace flag, its
  expiration is extended instead of creating a duplicate.

EXAMPLES
  $ sf simply apex trace silence --target-org myOrg --classes NoisyClass,ChattyTrigger

  $ sf simply apex trace silence --target-org myOrg --classes-file classesToSilence.json

  $ sf simply apex trace silence --target-org myOrg --fflib --at4dx --force-di

  $ sf simply apex trace silence --target-org myOrg --classes NoisyClass --fflib

FLAG DESCRIPTIONS
  -c, --classes=<value>  Comma-separated Apex class names

    A comma-separated list of Apex class names to silence.

  --at4dx  Silence at4dx base classes

    Adds ApplicationSObjectDomain to the classes to silence.

  --classes-file=<value>  Path to a JSON file listing classes to silence

    The path to a JSON file with the shape { "classes": ["ClassOne", "ClassTwo"] } listing the Apex class names to
    silence.

  --fflib  Silence fflib base classes

    Adds fflib_SObjectDescribe and fflib_SObjectDomain to the classes to silence.

  --force-di  Silence force-di base classes

    Adds di_Binding, di_Module, di_PlatformCache, and di_Injector to the classes to silence.
```

_See code: [@simplysf/simply-apex](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-apex@2.1.2/packages/simply-apex/lib/commands/simply/apex/trace/silence.js)_

## `sf simply community publish`

Publish a Salesforce Community (Experience Cloud site), waiting until the publish completes.

```
USAGE
  $ sf simply community publish -o <value> --name <value> [--json] [--flags-dir <value>] [--api-version <value>] [--wait
    <value>] [--retry-attempts <value>] [--retry-backoff <value>] [--ignore-errors]

FLAGS
  -o, --target-org=<value>      (required) Username or alias of the target org. Not required if the `target-org`
                                configuration variable is already set.
      --api-version=<value>     Override the api version used for api requests made by this command
      --ignore-errors           Log a warning and exit successfully if the publish fails, instead of throwing an error.
      --name=<value>            (required) Name of the community (Experience Cloud site) to publish.
      --retry-attempts=<value>  Number of additional attempts to make if the initial publish request fails, before
                                giving up. Defaults to 0 (no retries). Does not apply to polling for the publish job's
                                completion, which already retries until --wait elapses.
      --retry-backoff=<value>   [default: 2] Factor the delay between publish request retries grows by after each failed
                                attempt (e.g. 2 doubles the delay each time). Only relevant when --retry-attempts is
                                greater than 0.
      --wait=<value>            [default: 15] Minutes to wait for the publish to complete before giving up. Salesforce's
                                own publish jobs time out after 15 minutes server-side, so waiting longer than that has
                                no effect.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Publish a Salesforce Community (Experience Cloud site), waiting until the publish completes.

  Looks up the community by `--name`, triggers a publish via the Connect REST API, then polls until the publish job
  reaches a terminal state — throwing an error if it fails, rather than returning as soon as the publish request is
  accepted. The Salesforce CLI's own `sf community publish` command does not wait for completion; this command exists to
  fill that gap for pipelines that need to know publishing actually succeeded before continuing.

EXAMPLES
  $ sf simply community publish --target-org my-org --name "My Community"

  $ sf simply community publish --target-org my-org --name "My Community" --wait 20

  $ sf simply community publish --target-org my-org --name "My Community" --retry-attempts 3 --retry-backoff 2

  $ sf simply community publish --target-org my-org --name "My Community" --ignore-errors
```

_See code: [@simplysf/simply-community](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-community@1.0.2/packages/simply-community/lib/commands/simply/community/publish.js)_

## `sf simply community url set`

Set an Experience Cloud site's custom domain (and optionally its URL path prefix) by patching the site's metadata in place.

```
USAGE
  $ sf simply community url set -s <value> -d <value> [--json] [--flags-dir <value>] [-p <value>] [--primary] [--directory
    <value>] [--deploy] [--publish] [-o <value>] [--api-version <value>] [-w <value>] [--ignore-missing-domain]

FLAGS
  -d, --domain=<value>         (required) Fully qualified custom domain to set, e.g. `partners.acme.com`. Must already
                               be registered in the target org (Setup → Custom URLs); this command cannot register one.
  -o, --target-org=<value>     Username or alias of the target org.
  -p, --path-prefix=<value>    URL path prefix. When given, written to both the site file and the `Network` metadata
                               file that references the site.
  -s, --site=<value>           (required) CustomSite API name — the basename of `sites/<name>.site-meta.xml`.
  -w, --wait=<value>           [default: 33] Minutes to wait for the deploy to complete before giving up. Matches `sf
                               project deploy start`'s default of 33. Only relevant with --deploy.
      --api-version=<value>    Override the api version used for api requests made by this command
      --deploy                 Deploy the files this command changed, then restore their original contents so the
                               working tree ends up unmodified. Requires --target-org.
      --directory=<value>      Root directory to search for the site (and, if needed, network) metadata files. Defaults
                               to searching every package directory listed in sfdx-project.json. Also used as the
                               destination if the site file needs to be retrieved from --target-org, defaulting in that
                               case to the project's default package directory.
      --ignore-missing-domain  Downgrade "domain is not registered in this org" from an error to a warning, and proceed
                               anyway. Has no effect without --target-org, since there's no check to ignore.
      --[no-]primary           Whether the custom domain entry is the site's primary URL. Pass --no-primary to set it
                               false. Defaults to true.
      --publish                After a successful deploy, publish the site and wait for the publish to complete.
                               Requires --deploy.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Set an Experience Cloud site's custom domain (and optionally its URL path prefix) by patching the site's metadata in
  place.

  Patches `sites/<Site>.site-meta.xml` — replacing its `customWebAddresses` with a single entry for `--domain` — and,
  when `--path-prefix` is given, also patches `urlPathPrefix` on both that file and the `Network` metadata file that
  references the site. It does not touch anything else, and by default it does not deploy: this is a pre-deploy step
  meant to run right before whatever deploy command the pipeline already runs.

  Pass `--deploy` to also deploy just the files this command changed and restore their original contents afterwards, so
  the working tree is left exactly as it found it — the only lasting change is in the org. Add `--publish` to publish
  the site after a successful deploy.

  A domain must already be registered in the target org (Setup → Custom URLs) before a site can be pointed at it; this
  command cannot register one. When `--target-org` is given, it checks the domain is registered before writing anything,
  so a typo surfaces immediately instead of as an opaque deploy failure.

  If the site file isn't found locally and `--target-org` is given, it's retrieved from the org instead of erroring — a
  warning says so, since a `--site` typo now triggers a retrieve rather than a fast local error. This only applies to
  the site file; a missing `Network` metadata file (needed for `--path-prefix` or `--publish`) still errors even with
  `--target-org`.

EXAMPLES
  $ sf simply community url set --site Partner_Portal --domain partners.acme.com

  $ sf simply community url set --site Partner_Portal --domain partners.acme.com --path-prefix partners

  $ sf simply community url set --site Partner_Portal --domain partners.acme.com --target-org my-org --ignore-missing-domain

  $ sf simply community url set --site Partner_Portal --domain partners.acme.com --deploy --target-org my-org

  $ sf simply community url set --site Partner_Portal --domain partners.acme.com --path-prefix partners --deploy --publish --target-org my-org

  $ sf simply community url set --site Partner_Portal --domain partners.acme.com --deploy --target-org my-org # retrieves the site file first if it isn't found locally
```

_See code: [@simplysf/simply-community](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-community@1.0.2/packages/simply-community/lib/commands/simply/community/url/set.js)_

## `sf simply data export`

Export a query's results to a CSV file, choosing the API.

```
USAGE
  $ sf simply data export -o <value> --output-file <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--column-delimiter BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB] [--line-ending LF|CRLF] [-q <value>] [--query-file
    <value>] [--api auto|rest|bulk2] [--all-rows] [-w <value>]

FLAGS
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
  -q, --query=<value>              SOQL query to run.
  -w, --wait=<value>               [default: 30] Minutes to wait for a Bulk job to finish.
      --all-rows                   Include deleted and archived records.
      --api=<option>               [default: auto] API to run the query through: auto, rest, or bulk2.
                                   <options: auto|rest|bulk2>
      --api-version=<value>        Override the api version used for api requests made by this command
      --column-delimiter=<option>  [default: COMMA] Column delimiter of the CSV file.
                                   <options: BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB>
      --line-ending=<option>       Line ending of the written CSV file. Defaults to CRLF on Windows and LF elsewhere.
                                   <options: LF|CRLF>
      --output-file=<value>        (required) CSV file to write the records to.
      --query-file=<value>         File containing the SOQL query to run.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Export a query's results to a CSV file, choosing the API.

  Works like "sf data export bulk", which always uses Bulk API 2.0, but you choose the API:

  - auto (the default): the REST API at or under 2,000 records, Bulk API 2.0 above. It counts the records first, which
  costs one extra API request.
  - rest: always the REST API. Use it for queries Bulk API 2.0 can't run, such as aggregate functions or OFFSET, and for
  small queries where a Bulk job's startup time dominates.
  - bulk2: always Bulk API 2.0. It skips the count request.

  The file has the same shape as "sf data export bulk" writes: relationship fields as dotted columns (Owner.Name), and
  an empty cell for null. The columns follow the query's SELECT list. Subqueries and TYPEOF can't be written as CSV
  columns, so they're rejected.

EXAMPLES
  Export accounts, letting the command choose the API:

    $ sf simply data export --query "SELECT Id, Name, Owner.Name FROM Account" --output-file accounts.csv \
      --target-org myOrg

  Export an aggregate query, which only the REST API can run:

    $ sf simply data export --query "SELECT StageName, COUNT(Id) total FROM Opportunity GROUP BY StageName" \
      --output-file stages.csv --api rest --target-org myOrg

  Export with semicolons and Windows line endings, for Excel in some locales:

    $ sf simply data export --query-file accounts.soql --output-file accounts.csv --column-delimiter SEMICOLON \
      --line-ending CRLF --target-org myOrg

FLAG DESCRIPTIONS
  --api=auto|rest|bulk2  API to run the query through: auto, rest, or bulk2.

    auto uses the REST API at or under 2,000 records and Bulk API 2.0 above.
```

_See code: [@simplysf/simply-data](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@4.0.1/packages/simply-data/lib/commands/simply/data/export.js)_

## `sf simply data file upload`

Upload a file to a Salesforce org.

```
USAGE
  $ sf simply data file upload -o <value> --file-path <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--max-api-usage <value>] [--first-publish-location-id <value>] [--title <value>]

FLAGS
  -o, --target-org=<value>                 (required) Username or alias of the target org. Not required if the
                                           `target-org` configuration variable is already set.
      --api-version=<value>                Override the api version used for api requests made by this command
      --file-path=<value>                  (required) Path to the file to upload. May be relative or absolute; only the
                                           file's name is sent to the org.
      --first-publish-location-id=<value>  Specify a record Id that the file should be linked to.
      --max-api-usage=<value>              [default: 20] Maximum percentage of the org's remaining API requests this run
                                           may consume.
      --title=<value>                      Specify the title for the file being uploaded.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Upload a file to a Salesforce org.

  Uploads a file to a Salesforce org.

  Only the file's name is sent to the org — Salesforce stores it as the ContentVersion's PathOnClient and derives
  FileExtension and FileType from it — so the local directory the file came from is never uploaded.

EXAMPLES
  $ sf simply data file upload --file-path fileToUpload.txt --target-org myTargetOrg

  $ sf simply data file upload --file-path fileToUpload.txt --first-publish-location-id 0019000000DmehK --target-org myTargetOrg

FLAG DESCRIPTIONS
  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.
```

_See code: [@simplysf/simply-data](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@4.0.1/packages/simply-data/lib/commands/simply/data/file/upload.js)_

## `sf simply data files download`

Download files from a Salesforce org.

```
USAGE
  $ sf simply data files download -o <value> --where-content-version <value> [--json] [--flags-dir <value>] [--api-version
    <value>] [--max-api-usage <value>] [--max-parallel-jobs <value>]

FLAGS
  -o, --target-org=<value>             (required) Username or alias of the target org. Not required if the `target-org`
                                       configuration variable is already set.
      --api-version=<value>            Override the api version used for api requests made by this command
      --max-api-usage=<value>          [default: 20] Maximum percentage of the org's remaining API requests this run may
                                       consume.
      --max-parallel-jobs=<value>      [default: 1] Maximum number of parallel jobs.
      --where-content-version=<value>  (required) WHERE clause for ContentVersion query.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Download files from a Salesforce org.

  Downloads files specified by a where clause for a ContentVersion query from a Salesforce org. By default, the plugin
  uses the REST API for the download as to allow for the streaming of large files without issue. This means that each
  file will use one REST API request.

EXAMPLES
  $ sf simply data files download --where-content-version "IsLatest=true" --target-org myTargetOrg

  $ sf simply data files download --where-content-version "IsLatest=true" --max-parallel-jobs 5 --target-org myTargetOrg

FLAG DESCRIPTIONS
  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.

  --max-parallel-jobs=<value>  Maximum number of parallel jobs.

    By default the plugin will only process a single file download at a time. You can increase this value to allow for
    quasi concurrent downloads. Please note that setting this value too high can cause performance issues.

  --where-content-version=<value>  WHERE clause for ContentVersion query.

    Provide a WHERE clause to allow the plugin to specify which ContentVersion records should be downloaded.
```

_See code: [@simplysf/simply-data](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@4.0.1/packages/simply-data/lib/commands/simply/data/files/download.js)_

## `sf simply data files upload`

Upload files to a Salesforce org.

```
USAGE
  $ sf simply data files upload -o <value> --file-path <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--max-api-usage <value>] [--max-parallel-jobs <value>]

FLAGS
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
      --api-version=<value>        Override the api version used for api requests made by this command
      --file-path=<value>          (required) Path to the csv file that specifies the upload.
      --max-api-usage=<value>      [default: 20] Maximum percentage of the org's remaining API requests this run may
                                   consume.
      --max-parallel-jobs=<value>  [default: 1] Maximum number of parallel jobs.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Upload files to a Salesforce org.

  Uploads files specified by a csv to a Salesforce org. By default, the plugin uses the REST API for the upload as the
  Bulk API is limited in its payload size. This means that each file will use one REST API request.

EXAMPLES
  $ sf simply data files upload --file-path filesToUpload.csv --target-org myTargetOrg

  $ sf simply data files upload --file-path filesToUpload.csv --max-parallel-jobs 5 --target-org myTargetOrg

FLAG DESCRIPTIONS
  --file-path=<value>  Path to the csv file that specifies the upload.

    The csv file must specify the columns PathOnClient and Title. Optionally, a FirstPublishLocationId can be specified
    to have it linked directly to a Salesforce record after upload.

    PathOnClient is the local path each file is read from, and may be relative or absolute. Only the file's name is sent
    to the org — Salesforce stores it as the ContentVersion's PathOnClient and derives FileExtension and FileType from
    it — so the local directory the file came from is never uploaded.

  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.

  --max-parallel-jobs=<value>  Maximum number of parallel jobs.

    By default the plugin will only process a single file upload at a time. You can increase this value to allow for
    quasi concurrent uploads. Please note that setting this value too high can cause performance issues.
```

_See code: [@simplysf/simply-data](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@4.0.1/packages/simply-data/lib/commands/simply/data/files/upload.js)_

## `sf simply data import`

Import a CSV file's records into one object, choosing the API, batch size, and concurrency.

```
USAGE
  $ sf simply data import -o <value> -s <value> -f <value> [--json] [--flags-dir <value>] [--api-version <value>]
    [--max-api-usage <value>] [--column-delimiter BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB] [--operation
    insert|update|upsert|delete|hard-delete] [--external-id <value>] [--api rest|bulk|bulk2] [--batch-size <value>]
    [--serial] [-w <value>] [--results-dir <value>]

FLAGS
  -f, --file=<value>               (required) CSV file of the records to import.
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
  -s, --sobject=<value>            (required) API name of the object to import into, such as Account or My_Object__c.
  -w, --wait=<value>               [default: 30] Minutes to wait for a Bulk job to finish.
      --api=<option>               [default: bulk2] API to load the records through: rest (sObject Collections), bulk
                                   (Bulk API v1), or bulk2 (Bulk API 2.0).
                                   <options: rest|bulk|bulk2>
      --api-version=<value>        Override the api version used for api requests made by this command
      --batch-size=<value>         Records per request (--api rest, 1-200, default 200) or per batch (--api bulk,
                                   1-10000, default 10000).
      --column-delimiter=<option>  [default: COMMA] Column delimiter of the CSV file.
                                   <options: BACKQUOTE|CARET|COMMA|PIPE|SEMICOLON|TAB>
      --external-id=<value>        External ID field to match records on. Required for --operation upsert.
      --max-api-usage=<value>      [default: 20] Maximum percentage of the org's remaining API requests this run may
                                   consume.
      --operation=<option>         [default: insert] What to do with each record.
                                   <options: insert|update|upsert|delete|hard-delete>
      --results-dir=<value>        [default: .] Directory to write the success and failure CSV files to.
      --serial                     Run the Bulk API v1 job's batches one at a time. Only with --api bulk.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Import a CSV file's records into one object, choosing the API, batch size, and concurrency.

  Works like "sf data import bulk", but you choose the API, and with it how the load is batched. Also updates, upserts,
  and deletes, which "sf" splits across separate commands.

  "sf data import bulk" always uses Bulk API 2.0, which takes no batch size and always runs in parallel. Pick an API
  from the failure you're seeing:

  - Automation (triggers, flows) hits CPU, SOQL, or DML limits: use --api rest with a --batch-size below 200. Each REST
  request is one transaction, so automation sees --batch-size records at a time. A smaller Bulk batch doesn't help here:
  Salesforce always runs automation for Bulk loads in chunks of 200 records.
  - UNABLE_TO_LOCK_ROW errors: use --api bulk --serial, so the job's batches run one after another instead of competing
  for a parent record's lock.
  - A batch exceeds Salesforce's 10-minute processing limit: use --api bulk with a smaller --batch-size.
  - Nothing is failing: keep the default, --api bulk2. It makes the fewest requests.

  The CSV's header row names the fields by API name. Relationship columns such as Account.External_Id__c work on every
  API.

  How a cell clears a field depends on the API:

  - --api bulk or bulk2: #N/A clears the field. A blank cell leaves it alone.
  - --api rest: a blank cell is sent to Salesforce as an empty value, which can clear the field. #N/A is sent as text.
  To leave a field alone, remove its column from the file.

  Results go to two CSV files in --results-dir: the successes, with sf__Id and sf__Created added, and the failures, with
  sf__Error added. Fix the failures file and pass it back as --file to retry them. If any record fails, the command
  exits with code 1 after writing both files.

EXAMPLES
  Import accounts the same way "sf data import bulk" does:

    $ sf simply data import --sobject Account --file accounts.csv --target-org myOrg

  Give the object's automation 50 records per transaction:

    $ sf simply data import --sobject Contact --file contacts.csv --api rest --batch-size 50 --target-org myOrg

  Avoid lock errors with serial Bulk API v1 batches of 2,000:

    $ sf simply data import --sobject Contact --file contacts.csv --api bulk --serial --batch-size 2000 --target-org \
      myOrg

  Upsert on an external ID:

    $ sf simply data import --sobject Account --file accounts.csv --operation upsert --external-id Legacy_Id__c \
      --target-org myOrg

FLAG DESCRIPTIONS
  -f, --file=<value>  CSV file of the records to import.

    The header row names the fields by API name. An update or delete needs an Id column; an upsert needs a column for
    its --external-id field.

  --api=rest|bulk|bulk2

    API to load the records through: rest (sObject Collections), bulk (Bulk API v1), or bulk2 (Bulk API 2.0).

    The default, bulk2, is what "sf data import bulk" uses. See the command description for when to choose another.

  --batch-size=<value>

    Records per request (--api rest, 1-200, default 200) or per batch (--api bulk, 1-10000, default 10000).

    Not available with --api bulk2, since Salesforce chunks Bulk API 2.0 data itself.

    Over REST, each request is one transaction, so this is how many records triggers and flows see at once. Over Bulk
    API v1, it sets how many records each batch holds, but Salesforce still runs automation in chunks of 200.

  --max-api-usage=<value>  Maximum percentage of the org's remaining API requests this run may consume.

    Checked before any request is made, so a run that would exceed its budget stops without doing partial work. The
    percentage applies to the requests the org has left today, not to its daily maximum — an org that has already used
    most of its allocation gets a proportionally smaller budget.

    Note that uploading a file costs two API requests, not one: the upload itself, and a follow-up query for the
    resulting ContentDocumentId.

    A run that cannot finish within the org's remaining requests is refused regardless of this value. To allow a larger
    share, raise it; to allow the maximum, pass 100.

    If the org's remaining allocation can't be read — reading it falls back to the limits API, which needs the "View
    Setup and Configuration" permission — the command warns and proceeds rather than failing.

  --operation=insert|update|upsert|delete|hard-delete  What to do with each record.

    "hard-delete" bypasses the Recycle Bin. It needs --api bulk or bulk2, and the "Bulk API Hard Delete" user
    permission.

  --serial  Run the Bulk API v1 job's batches one at a time. Only with --api bulk.

    Use this when records that share a parent fail with UNABLE_TO_LOCK_ROW. REST requests already run one at a time, and
    Bulk API 2.0 always runs in parallel.
```

_See code: [@simplysf/simply-data](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-data@4.0.1/packages/simply-data/lib/commands/simply/data/import.js)_

## `sf simply document diff`

Generate a change report between two git refs.

```
USAGE
  $ sf simply document diff --from-tag <value> --to-tag <value> [--json] [--flags-dir <value>] [--output-file <value>]
    [--template-file <value>] [--output-format html]

FLAGS
  --from-tag=<value>        (required) The starting git ref for the diff report.
  --output-file=<value>     Path to write the generated report to.
  --output-format=<option>  [default: html] Output format to render the report in.
                            <options: html>
  --template-file=<value>   Path to a custom Handlebars template to render instead of the built-in one.
  --to-tag=<value>          (required) The ending git ref for the diff report.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a change report between two git refs.

  Runs `git diff --name-status` between two git refs (tags, branches, or commits) in the current working directory,
  groups the changed files by Salesforce metadata component type, and renders a Confluence-storage-format change report
  suitable for pasting into a release or change-management page.

EXAMPLES
  $ sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0

  $ sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0 --output-file change-report.html

  $ sf simply document diff --from-tag v1.0.0 --to-tag v1.1.0 --template-file my-change-report.hbs

FLAG DESCRIPTIONS
  --output-file=<value>  Path to write the generated report to.

    When specified, the generated report is written to this path instead of being printed to the terminal.

  --output-format=html  Output format to render the report in.

    Currently only `html` is supported. Reserved for future formats (e.g. Markdown).

  --template-file=<value>  Path to a custom Handlebars template to render instead of the built-in one.

    When specified, this template is rendered with the same data the built-in report template receives, and can reuse
    the built-in `changeTable` partial. See this package's README "Custom Templates" section for the data shape and
    available partials.
```

_See code: [@simplysf/simply-document](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-document@1.1.0/packages/simply-document/lib/commands/simply/document/diff.js)_

## `sf simply document erd`

Generate Mermaid entity relationship diagrams for a Salesforce project or org.

```
USAGE
  $ sf simply document erd --output-file <value> [--json] [--flags-dir <value>] [-d <value>] [-o <value>] [--api-version
    <value>] [-w <value>] [--max-objects <value>] [--hub <value>...] [--title <value>]

FLAGS
  -d, --directory=<value>    Salesforce project source directory to scan.
  -o, --target-org=<value>   Username or alias of the org to document, instead of a source directory. Uses your default
                             org when --directory isn't given either.
  -w, --wait=<value>         [default: 33 minutes] Number of minutes to wait for each retrieve from the org.
      --api-version=<value>  Override the api version used for api requests made by this command
      --hub=<value>...       [default: User] Object API names (matched case-insensitively) that do not join clusters
                             when splitting (replaces the User default).
      --max-objects=<value>  [default: 40] Maximum connected in-project objects before splitting into clusters.
      --output-file=<value>  (required) Path to write the generated Markdown to (overwrites existing files).
      --title=<value>        Title for the generated document (default: the name in sfdx-project.json, else the
                             directory name; for an org, its alias or username).

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate Mermaid entity relationship diagrams for a Salesforce project or org.

  Read the objects in a Salesforce DX source directory, or straight from an org, and write Markdown with Mermaid ER
  diagrams showing objects and Lookup, Master-Detail, and Hierarchy relationships. A relationship that would close a
  cycle, such as a parent's lookup to one of its own Master-Detail children, is listed as an FK field in its object's
  box instead of drawn. Paste each block into Gliffy via Create from code → Mermaid, then use the diagram in Confluence.

  Standard relationships such as Contact → Account aren't shown. Referenced objects that aren't in the project, or
  aren't the org's own, are included; objects with no relationships are listed separately. Custom settings, custom
  metadata types, and platform events are excluded.

  Above --max-objects connected in-project objects, split into clusters. External and unrelated objects do not count
  toward the limit. Hub objects do not join clusters when splitting and can appear in several diagrams. The default hub
  is User; giving --hub replaces that default, so use --hub User --hub Account to keep both. Clusters that still exceed
  the limit are written with a warning.

EXAMPLES
  $ sf simply document erd --directory force-app --output-file erd.md

  $ sf simply document erd --directory force-app --output-file erd.md --max-objects 25 --hub User --hub Account

  $ sf simply document erd --directory force-app --output-file erd.md --title "Billing data model"

  $ sf simply document erd --target-org my-org --output-file erd.md

FLAG DESCRIPTIONS
  -d, --directory=<value>  Salesforce project source directory to scan.

    Use either this flag or --target-org. When given, a configured default org is ignored.

  -o, --target-org=<value>

    Username or alias of the org to document, instead of a source directory. Uses your default org when --directory
    isn't given either.

    Only the org's own work is documented. Components of managed packages are left out, as are standard objects with no
    custom fields, record types, validation rules, or field sets, and the page layouts of both. Nothing in the org is
    changed.

    You need the Modify Metadata Through Metadata API Functions or Modify All Data permission in the org.
```

_See code: [@simplysf/simply-document](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-document@1.1.0/packages/simply-document/lib/commands/simply/document/erd.js)_

## `sf simply document generate`

Generate a technical design document for a Salesforce project or org.

```
USAGE
  $ sf simply document generate --output-file <value> [--json] [--flags-dir <value>] [-d <value>] [-o <value>] [--api-version
    <value>] [-w <value>] [--metadata
    ApexClass|ApexPage|ApexTrigger|ApprovalProcess|AuraDefinitionBundle|CustomApplication|CustomLabels|CustomMetadata|Cu
    stomObject|Dashboard|DigitalExperienceBundle|EmailTemplate|ExperienceBundle|FlexiPage|Flow|Group|Layout|LightningCom
    ponentBundle|PermissionSet|PermissionSetGroup|Queue|Report|SharingRules|StaticResource...] [--template-file <value>]
    [--output-format html]

FLAGS
  -d, --directory=<value>
      Salesforce project source directory to scan.

  -o, --target-org=<value>
      Username or alias of the org to document, instead of a source directory. Uses your default org when --directory
      isn't given either.

  -w, --wait=<value>
      [default: 33 minutes] Number of minutes to wait for each retrieve from the org.

  --api-version=<value>
      Override the api version used for api requests made by this command

  --metadata=<option>...
      Metadata type to document. Repeat the flag for more than one. All supported types are documented by default.
      <options: ApexClass|ApexPage|ApexTrigger|ApprovalProcess|AuraDefinitionBundle|CustomApplication|CustomLabels|CustomM
      etadata|CustomObject|Dashboard|DigitalExperienceBundle|EmailTemplate|ExperienceBundle|FlexiPage|Flow|Group|Layout|Li
      ghtningComponentBundle|PermissionSet|PermissionSetGroup|Queue|Report|SharingRules|StaticResource>

  --output-file=<value>
      (required) Path to write the generated document to.

  --output-format=<option>
      [default: html] Output format to render the document in.
      <options: html>

  --template-file=<value>
      Path to a custom Handlebars template to render instead of the built-in one.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a technical design document for a Salesforce project or org.

  Reads metadata (objects, fields, Apex, Lightning components, flows, permissions, and more) from a Salesforce DX
  project's source directory, or straight from an org, and renders a Confluence-storage-format technical design document
  covering the data model, security model, groups/queues/permissions, solution inventory, and custom code inventory.

EXAMPLES
  $ sf simply document generate --directory force-app --output-file technical-design-document.html

  $ sf simply document generate --directory force-app --output-file technical-design-document.html --template-file my-tdd-template.hbs

  Document an org instead of a source directory:

    $ sf simply document generate --target-org my-org --output-file technical-design-document.html

  Document only an org's objects and flows:

    $ sf simply document generate --target-org my-org --output-file technical-design-document.html --metadata \
      CustomObject --metadata Flow

FLAG DESCRIPTIONS
  -d, --directory=<value>  Salesforce project source directory to scan.

    Use either this flag or --target-org. When given, a configured default org is ignored.

  -o, --target-org=<value>

    Username or alias of the org to document, instead of a source directory. Uses your default org when --directory
    isn't given either.

    Only the org's own work is documented. Components of managed packages are left out, as are standard objects with no
    custom fields, record types, validation rules, or field sets, and the page layouts of both. Nothing in the org is
    changed.

    You need the Modify Metadata Through Metadata API Functions or Modify All Data permission in the org.

  --metadata=ApexClass|ApexPage|ApexTrigger|ApprovalProcess|AuraDefinitionBundle|CustomApplication|CustomLabels|CustomMetadata|CustomObject|Dashboard|DigitalExperienceBundle|EmailTemplate|ExperienceBundle|FlexiPage|Flow|Group|Layout|LightningComponentBundle|PermissionSet|PermissionSetGroup|Queue|Report|SharingRules|StaticResource...

    Metadata type to document. Repeat the flag for more than one. All supported types are documented by default.

    CustomObject covers fields, record types, field sets, and validation rules too. Sections for the types you leave out
    say "None". With --target-org, naming only the types you need also makes the command faster.

  --output-format=html  Output format to render the document in.

    Currently only `html` is supported. Reserved for future formats (e.g. Markdown).

  --template-file=<value>  Path to a custom Handlebars template to render instead of the built-in one.

    When specified, this template is rendered with the same scanned project data the built-in technical design document
    template receives, and can reuse the built-in `loud` and `lineBreaks` helpers. See this package's README "Custom
    Templates" section for the data shape.
```

_See code: [@simplysf/simply-document](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-document@1.1.0/packages/simply-document/lib/commands/simply/document/generate.js)_

## `sf simply flow delete`

Deactivate and delete every version of one or more Flows.

```
USAGE
  $ sf simply flow delete -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-x <value>] [-n <value>...]

FLAGS
  -n, --flow-name=<value>...  Flow DeveloperName(s) to delete
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
  -x, --manifest=<value>      Path to a destructiveChanges.xml/package.xml-shaped file
      --api-version=<value>   Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Deactivate and delete every version of one or more Flows.

  Deactivates every active version of each named Flow (so it no longer counts as "active" against Salesforce's
  restriction on deleting a Flow that still has one), then hard-deletes every version of it via the Tooling API. This is
  the pre-step a destructive metadata deploy needs before it can remove a Flow.

  Flows can be named either via `--manifest`, pointing at a `destructiveChanges.xml`/`package.xml`-shaped file whose
  `Flow` type members are the flows to delete, or via one or more `--flow-name` flags for scripted or one-off use.
  Exactly one of the two must be given.

  A failure deactivating or deleting one flow doesn't stop the others from being attempted — every failure is collected
  and reported, and the command exits non-zero if any occurred.

EXAMPLES
  $ sf simply flow delete --manifest destructive/pre/destructiveChanges.xml --target-org myOrg

  $ sf simply flow delete --flow-name My_Flow --flow-name Another_Flow --target-org myOrg

  $ sf simply flow delete --manifest destructive/pre/destructiveChanges.xml --target-org myOrg --json
```

_See code: [@simplysf/simply-flow](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-flow@1.0.2/packages/simply-flow/lib/commands/simply/flow/delete.js)_

## `sf simply flow version prune`

Delete obsolete versions of Flows found in local source.

```
USAGE
  $ sf simply flow version prune -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-d <value>...] [-n
    <value>...] [--dry-run]

FLAGS
  -d, --source-dir=<value>...  Directories to scan for *.flow-meta.xml files
  -n, --flow-name=<value>...   Flow DeveloperName(s) to prune obsolete versions for
  -o, --target-org=<value>     (required) Username or alias of the target org. Not required if the `target-org`
                               configuration variable is already set.
      --api-version=<value>    Override the api version used for api requests made by this command
      --dry-run                List obsolete versions without deleting them

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete obsolete versions of Flows found in local source.

  Flows can be named either via one or more `--source-dir` directories, scanned for `*.flow-meta.xml` files, or via one
  or more `--flow-name` flags for scripted or one-off use. Exactly one of the two must be given. The command then
  deletes any Tooling API Flow version already `Status = 'Obsolete'` for those flows — keeping an org's Flow version
  history from accumulating indefinitely. Unlike `simply flow delete`, this never touches an active Flow; it only
  removes versions the org itself already marked obsolete.

  Use `--dry-run` to see what would be deleted without deleting anything.

EXAMPLES
  $ sf simply flow version prune --target-org myOrg --source-dir sfdx-source/core

  $ sf simply flow version prune --target-org myOrg --source-dir sfdx-source/core --dry-run

  $ sf simply flow version prune --target-org myOrg --flow-name My_Flow --flow-name Another_Flow
```

_See code: [@simplysf/simply-flow](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-flow@1.0.2/packages/simply-flow/lib/commands/simply/flow/version/prune.js)_

## `sf simply org login client-credentials`

Log in to a Salesforce org using the OAuth 2.0 client credentials flow.

```
USAGE
  $ sf simply org login client-credentials -i <value> -r <value> [--json] [--flags-dir <value>] [-f <value>] [-a
  <value>] [-s] [-d]

FLAGS
  -a, --alias=<value>               Alias for the org.
  -d, --set-default-dev-hub         Set the org as the default Dev Hub.
  -f, --client-secret-file=<value>  Path to a file containing the app's consumer secret. Required unless the
                                    SIMPLY_ORG_CLIENT_SECRET environment variable is set.
  -i, --client-id=<value>           (required) Consumer key (also called client ID) of the app.
  -r, --instance-url=<value>        (required) My Domain URL of the org, such as https://mycompany.my.salesforce.com.
  -s, --set-default                 Set the org as the default that all org-related commands run against.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Log in to a Salesforce org using the OAuth 2.0 client credentials flow.

  Use this command in automated environments, such as CI/CD jobs, when you have an app's consumer key and consumer
  secret. Salesforce CLI has no built-in login for this flow. After you log in, the org works with the --target-org flag
  of any "sf" command.

  Complete these steps in the org before you run this command:

  1. Create an external client app or connected app with OAuth enabled, and give it the "api" scope and the "id" or
  "openid" scope.
  2. Enable the client credentials flow on the app.
  3. In the app's policies, set the user to run as. Every command you run against the org runs as that user, which is
  why this command has no --username flag.

  Provide the consumer secret in a file with --client-secret-file, or in the SIMPLY_ORG_CLIENT_SECRET environment
  variable. If you provide both, the file is used. No flag takes the secret itself, because command lines are saved in
  shell history and CI logs.

  The login isn't renewed when its access token expires, unlike with "sf org login jwt", because the secret isn't
  stored. When commands start failing with INVALID_SESSION_ID, run this command again. How long a token lasts depends on
  the org's session settings.

  If the user is already logged in on this computer, this login replaces the existing one and keeps its aliases.

EXAMPLES
  Log in to an org and give it an alias, reading the consumer secret from a file:

    $ sf simply org login client-credentials --client-id 04580y4051234051 --client-secret-file ./client-secret.txt \
      --instance-url https://mycompany.my.salesforce.com --alias ci-org

  Log in to a sandbox and make it the default org, with the consumer secret in the SIMPLY_ORG_CLIENT_SECRET
  environment variable:

    $ sf simply org login client-credentials --client-id 04580y4051234051 --instance-url \
      https://mycompany--dev.sandbox.my.salesforce.com --set-default

  Log in to an org and make it the default Dev Hub:

    $ sf simply org login client-credentials --client-id 04580y4051234051 --client-secret-file ./client-secret.txt \
      --instance-url https://mycompany.my.salesforce.com --alias ci-dev-hub --set-default-dev-hub

FLAG DESCRIPTIONS
  -r, --instance-url=<value>  My Domain URL of the org, such as https://mycompany.my.salesforce.com.

    The client credentials flow only works on the org's own domain, so https://login.salesforce.com and
    https://test.salesforce.com aren't accepted. Neither is a Lightning URL (.lightning.force.com). To find the URL,
    look up My Domain in Setup.
```

_See code: [@simplysf/simply-org](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-org@1.1.0/packages/simply-org/lib/commands/simply/org/login/client-credentials.js)_

## `sf simply package component list`

List the components of a package installed in an org.

```
USAGE
  $ sf simply package component list -o <value> -p <value> [--json] [--flags-dir <value>] [--api-version <value>]

FLAGS
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -p, --package=<value>      (required) The installed package: its name, its 0A3 installed-package ID, or its 033
                             subscriber package ID.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  List the components of a package installed in an org.

  Lists every component of an installed package, as the package's View Components page in Setup shows it, with whether
  Setup offers a Remove link for it.

  Names, parents, and types are the labels Setup shows, not API names: a custom field is listed by its field label, with
  its object's label as the parent. To remove a component with "sf simply package component remove", name it the way
  package.xml does (Type:FullName, such as CustomField:Account.Region__c), or use the ID from this list.

  Setup can only remove components from a no-namespace unlocked package, so a package with a namespace is refused.

EXAMPLES
  List the components of the "my-core" package installed in the org with alias "my-sandbox":

    $ sf simply package component list --target-org my-sandbox --package my-core

  List them as JSON, by subscriber package ID:

    $ sf simply package component list --target-org my-sandbox --package 033xx00000000AAAAA --json

FLAG DESCRIPTIONS
  -p, --package=<value>  The installed package: its name, its 0A3 installed-package ID, or its 033 subscriber package ID.

    A name is matched exactly first, then without regard to case. When nothing matches, the error lists the packages
    installed in the org.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/component/list.js)_

## `sf simply package component remove`

Remove components from a package installed in an org, without deleting them from the org.

```
USAGE
  $ sf simply package component remove -o <value> -p <value> [--json] [--flags-dir <value>] [--api-version <value>] [-c <value>...]
    [-x <value>] [--concurrency <value>] [--dry-run] [--no-prompt]

FLAGS
  -c, --component=<value>...  A component to remove, as Type:FullName or a record ID. Repeat the flag for more than one.
  -o, --target-org=<value>    (required) Username or alias of the target org. Not required if the `target-org`
                              configuration variable is already set.
  -p, --package=<value>       (required) The installed package: its name, its 0A3 installed-package ID, or its 033
                              subscriber package ID.
  -x, --manifest=<value>      A package.xml that lists the components to remove.
      --api-version=<value>   Override the api version used for api requests made by this command
      --concurrency=<value>   [default: 5] How many components to remove at the same time.
      --dry-run               Show what would be removed, without removing anything.
      --no-prompt             Remove without asking for confirmation. Required with --json or without a terminal.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Remove components from a package installed in an org, without deleting them from the org.

  Does what the Remove link on an installed package's View Components page in Setup does, for many components at once:
  each component stops belonging to the package but stays in the org, as unmanaged metadata. Use it to move metadata
  from one package to another, or to break up a package, before the package that will own the metadata next is
  installed. Only no-namespace unlocked packages are supported, because Setup offers Remove only for those. Salesforce
  has no API for this, so the command uses the Setup page with your org's access token.

  Name each component the way package.xml does, as Type:FullName with a case-sensitive Metadata API type
  (CustomField:Account.Region__c), or by its 15- or 18-character record ID. You can also pass a package.xml with
  --manifest. Wildcard ("*") members aren't supported.

  Every component is looked up before anything is removed, so one that doesn't exist in the org fails the whole run and
  nothing is removed. The command then shows what it will remove and asks for confirmation. A component that exists but
  isn't in the package is reported as "Not in package" and isn't an error, so running the same removal again is safe.
  Each removal is checked by reloading the page; one that didn't take is reported as "Failed", the rest still run, and
  the command exits with a non-zero code.

  Removing a custom object doesn't remove its fields, validation rules, or list views from the package. Name them too,
  or run "sf simply package component list" afterwards to check what's left.

  While the components are removed, a progress bar shows how many removals have been sent; the page is then reloaded to
  verify them. Without a terminal, or with --json, a progress line is written to stderr instead, at most every 10
  seconds, so a long run in CI still shows it's moving.

  The command asks for confirmation only in a terminal. With --json, or when there is no terminal (as in CI), pass
  --no-prompt, or the command stops without removing anything.

EXAMPLES
  Remove an Apex class and a custom field from the "my-core" package in the org with alias "my-sandbox":

    $ sf simply package component remove --target-org my-sandbox --package my-core --component \
      ApexClass:AccountsService --component CustomField:Account.Region__c

  Show what would be removed for every component in a package.xml:

    $ sf simply package component remove --target-org my-sandbox --package my-core --manifest manifest/package.xml \
      --dry-run

  Remove them in CI, without a prompt:

    $ sf simply package component remove --target-org production --package my-core --manifest manifest/package.xml \
      --no-prompt

  Remove them two at a time:

    $ sf simply package component remove --target-org my-sandbox --package my-core --manifest manifest/package.xml \
      --concurrency 2

FLAG DESCRIPTIONS
  -c, --component=<value>...  A component to remove, as Type:FullName or a record ID. Repeat the flag for more than one.

    The type is a Metadata API type name as package.xml uses it, and is case-sensitive: CustomField:Account.Region__c,
    ApexClass:MyClass, ValidationRule:Account.Require_Region. A 15- or 18-character record ID is used as is. Can't be
    used with --manifest.

  -p, --package=<value>  The installed package: its name, its 0A3 installed-package ID, or its 033 subscriber package ID.

    A name is matched exactly first, then without regard to case. When nothing matches, the error lists the packages
    installed in the org.

  -x, --manifest=<value>  A package.xml that lists the components to remove.

    Each member of each type becomes a Type:FullName component. A "*" member is refused, and so is a manifest with no
    members. Can't be used with --component.

  --concurrency=<value>  How many components to remove at the same time.

    Every removal uses the components page as it was loaded once, so they can run side by side, and one reload of the
    page then checks them all. Lower it if Setup starts refusing requests; 1 removes one component at a time.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/component/remove.js)_

## `sf simply package dependencies clone`

Git-clone the source repositories of a Salesforce project's package dependencies.

```
USAGE
  $ sf simply package dependencies clone [--json] [--flags-dir <value>] [-d <value>] [-r] [--depth <value>] [-u]
  [--dry-run]

FLAGS
  -d, --output-dir=<value>  [default: ..] Directory to clone into, relative to the project root.
  -r, --recursive           Also clone the dependencies of each dependency, following each clone's own
                            sfdx-project.json.
  -u, --update              Fetch and update repositories that are already cloned.
      --depth=<value>       Create shallow clones with this many commits of history.
      --dry-run             Show what would be cloned, without running git.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Git-clone the source repositories of a Salesforce project's package dependencies.

  Clones each package dependency declared in sfdx-project.json whose source repository is given under
  plugins.simply.packages, so you can review the metadata the project depends on. Nothing is installed in an org.

  Each plugins.simply.packages entry is keyed by package alias. Its "repository" gives a git "url", plus an optional
  "ref" (branch, tag, or commit SHA) and "path" (the subdirectory holding the repository's own sfdx-project.json). A key
  matches a dependency's "package" value exactly, or up to its first "@", so a key such as "fflib" keeps matching as the
  dependency moves from "fflib@3.0.0-1" to "fflib@3.1.0-2". A key also matches through packageAliases: a dependency
  written as a bare ID (0Ho… or 04t…) matches the key of any alias, or alias prefix, that packageAliases maps to that
  ID.

  The command runs your own git, so any host works (GitHub, GitLab, self-hosted servers) with the SSH keys or credential
  helper you already use. A url that contains credentials is rejected. Nothing prompts for input: a missing credential
  fails that dependency's row, and so do an unknown ssh host key and a key passphrase, unless you've set your own ssh
  command. Dependencies with no mapping, such as AppExchange packages, are reported as "No repository".

  Each repository is cloned into a folder named after it, next to the project by default. A folder that already holds a
  clone of the same repository is reused.

  With --recursive, your own plugins.simply.packages entries always come first. A dependency's sfdx-project.json can
  supply a repository only for a package you don't map, and only as an https or ssh URL. Each repository that comes from
  one is named in the output.

  Cloning runs nothing from the repositories: no install scripts, no git hooks, and no submodules. Treat the clones as
  untrusted code until you've reviewed them. Opening one in an editor that trusts the folder, running npm install or its
  scripts, or deploying its metadata can run code it contains.

EXAMPLES
  Clone the direct dependencies of the project in the current directory, next to it:

    $ sf simply package dependencies clone

  Clone every dependency, including dependencies of dependencies, as shallow clones into a "deps" folder:

    $ sf simply package dependencies clone --recursive --depth 1 --output-dir ../deps

  Bring existing clones up to date with their configured refs:

    $ sf simply package dependencies clone --update

  Preview what would be cloned:

    $ sf simply package dependencies clone --recursive --dry-run

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Directory to clone into, relative to the project root.

    Each repository goes into "<output-dir>/<repository name>". The default, "..", puts clones next to the project. When
    two different repositories share a name, the second folder is prefixed with its group or owner.

  -u, --update  Fetch and update repositories that are already cloned.

    A clone on the configured branch is fast-forwarded, and a clone at a detached HEAD (after a tag or SHA) is checked
    out at the configured ref. A clone with uncommitted changes, or on some other branch, is left alone and reported as
    skipped, because it may be your own working copy. The exception is a clone still on the remote's default branch with
    no commits of its own, such as one made before "ref" was set: it moves to the configured ref. A clone that follows a
    branch, including the default branch when no "ref" is set, gets that branch's newest commits; set "ref" to a tag to
    stay on one version.

  --depth=<value>  Create shallow clones with this many commits of history.

    Passed to "git clone --depth". A dependency pinned to a commit SHA always gets a full clone, because a shallow clone
    can't check out an arbitrary commit.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/dependencies/clone.js)_

## `sf simply package dependencies install`

Install package dependencies for a Salesforce project.

```
USAGE
  $ sf simply package dependencies install -o <value> [--json] [--flags-dir <value>] [-a all|package] [--api-version <value>] [-z
    <value>] [-i All|Delta|Upgrade] [-k <value>...] [-r] [--output-file <value>] [--package-retry-attempts <value>...]
    [-b <value>] [--retry-attempts <value>] [--retry-backoff <value>] [-s AllUsers|AdminsOnly] [-v <value>] [-t
    DeprecateOnly|Mixed|Delete] [-w <value>]

FLAGS
  -a, --apex-compile=<option>              Compile all Apex in the org and package, or only Apex in the package;
                                           unlocked packages only.
                                           <options: all|package>
  -b, --publish-wait=<value>               Maximum number of minutes to wait for the Subscriber Package Version ID to
                                           become available in the target org before canceling the install request.
  -i, --install-type=<option>              [default: Upgrade] Install all packages, only deltas, or only newer versions.
                                           <options: All|Delta|Upgrade>
  -k, --installation-key=<value>...        Installation key for key-protected packages
  -o, --target-org=<value>                 (required) Username or alias of the target org. Not required if the
                                           `target-org` configuration variable is already set.
  -r, --no-prompt                          Don't prompt for confirmation.
  -s, --security-type=<option>             [default: AdminsOnly] Security access type for the installed package.
                                           (deprecation notice: The default --security-type value will change from
                                           AllUsers to AdminsOnly in v47.0 or later.)
                                           <options: AllUsers|AdminsOnly>
  -t, --upgrade-type=<option>              [default: Mixed] Upgrade type for the package installation; available only
                                           for unlocked packages.
                                           <options: DeprecateOnly|Mixed|Delete>
  -v, --target-dev-hub=<value>             Username or alias of the Dev Hub org.
  -w, --wait=<value>                       Number of minutes to wait for installation status.
  -z, --branch=<value>                     Package branch to consider when specifiying a Package/VersionNumber
                                           combination
      --api-version=<value>                Override the api version used for api requests made by this command
      --output-file=<value>                Path to write a JSON install report to.
      --package-retry-attempts=<value>...  Number of retry attempts for a specific package, overriding --retry-attempts
                                           for that package only.
      --retry-attempts=<value>             Number of additional attempts to make if a package install fails, before
                                           giving up on that package. Defaults to 0 (no retries). Does not apply when
                                           the install is still In-Progress when polling times out, since retrying could
                                           race or duplicate an install that may still complete server-side. Overridden
                                           per-package by --package-retry-attempts.
      --retry-backoff=<value>              [default: 2] Factor the delay between install retries grows by after each
                                           failed attempt (e.g. 2 doubles the delay each time). Only relevant when a
                                           package has retries enabled via --retry-attempts or --package-retry-attempts.
                                           Applies to every package's retries; there is no per-package override.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Install package dependencies for a Salesforce project.

  Installs all specified package dependencies in a Salesforce DX project using the sfdx-project.json definition.

EXAMPLES
  $ sf simply package dependencies install --target-org myTargetOrg --target-dev-hub myTargetDevHub

  $ sf simply package dependencies install --target-org myTargetOrg --target-dev-hub myTargetDevHub --installation-key "MyPackage1Alias:MyPackage1Key"

  $ sf simply package dependencies install --target-org myTargetOrg --target-dev-hub myTargetDevHub --installation-key "MyPackage1Alias:MyPackage1Key" --installation-key "MyPackage2Alias:MyPackage2Key"

  $ sf simply package dependencies install --target-org myTargetOrg --target-dev-hub myTargetDevHub --output-file install-report.json

  $ sf simply package dependencies install --target-org myTargetOrg --target-dev-hub myTargetDevHub --retry-attempts 3 --retry-backoff 2

  $ sf simply package dependencies install --target-org myTargetOrg --target-dev-hub myTargetDevHub --retry-attempts 1 --package-retry-attempts "MyPackage1Alias:5"

FLAG DESCRIPTIONS
  -a, --apex-compile=all|package

    Compile all Apex in the org and package, or only Apex in the package; unlocked packages only.

    Applies to unlocked packages only. Specifies whether to compile all Apex in the org and package, or only the Apex in
    the package.

    For package installs into production orgs, or any org that has Apex Compile on Deploy enabled, the platform compiles
    all Apex in the org after the package install or upgrade operation completes.

    This approach assures that package installs and upgrades don’t impact the performance of an org, and is done even if
    --apex-compile package is specified.

  -i, --install-type=All|Delta|Upgrade  Install all packages, only deltas, or only newer versions.

    If 'All' is specified, then all packages specified in package dependencies are installed, regardless of if the
    version already is installed in the org. If 'Delta' is specified, then only packages that differ from what is
    installed in the org will be installed. If 'Upgrade' is specified, then a package is installed only if it isn't
    already installed, or if its semantic version (major.minor.patch.build) is newer than the version currently
    installed in the org; packages with an installed version that is the same as or newer than the target version are
    skipped.

  -k, --installation-key=<value>...  Installation key for key-protected packages

    Installation key for key-protected packages in the key:value format of SubscriberPackageVersionId:Key

  -r, --no-prompt  Don't prompt for confirmation.

    Allows the following without an explicit confirmation response: 1) Remote Site Settings and Content Security Policy
    websites to send or receive data, and 2) --upgrade-type Delete to proceed.

  -t, --upgrade-type=DeprecateOnly|Mixed|Delete

    Upgrade type for the package installation; available only for unlocked packages.

    For package upgrades, specifies whether to mark all removed components as deprecated (DeprecateOnly), to delete
    removed components that can be safely deleted and deprecate the others (Mixed), or to delete all removed components,
    except for custom objects and custom fields, that don't have dependencies (Delete). The default is Mixed. Can
    specify DeprecateOnly or Delete only for unlocked package upgrades.

  -z, --branch=<value>  Package branch to consider when specifiying a Package/VersionNumber combination

    For dependencies specified by Package/VersionNumber combination, you can specify the branch group of builds to work
    from by entering the branch build name. If not specified, the builds from NULL branch will be considered.

  --output-file=<value>  Path to write a JSON install report to.

    When specified, a JSON report of the install outcome for every resolved dependency is written to this path, in
    addition to the normal terminal output you can continue to monitor as the command runs. Each entry includes the
    package name, the SubscriberPackageVersionId already installed in the org (if any), the SubscriberPackageVersionId
    that was attempted, and the decision made (Skipped, Installed, Installing, or Failed).

  --package-retry-attempts=<value>...

    Number of retry attempts for a specific package, overriding --retry-attempts for that package only.

    Retry attempts for a specific package in the key:value format of SubscriberPackageVersionId:RetryAttempts. You can
    use an alias in place of the SubscriberPackageVersionId. Repeat this flag to set overrides for multiple packages.
    Packages not listed here use --retry-attempts.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/dependencies/install.js)_

## `sf simply package dependencies manage`

Manage package dependency versions for a Salesforce project.

```
USAGE
  $ sf simply package dependencies manage -v <value> [--json] [--flags-dir <value>] [-b <value>] [--update-to-released |
    --update-to-latest] [--api-version <value>]

FLAGS
  -b, --branch=<value>          Package branch to consider when evaluating version options.
  -v, --target-dev-hub=<value>  (required) Username or alias of the Dev Hub org. Not required if the `target-dev-hub`
                                configuration variable is already set.
      --api-version=<value>     Override the api version used for api requests made by this command
      --update-to-latest        Automatically set all dependencies to the latest non-pinned build.
      --update-to-released      Automatically update all dependencies to the latest released version.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Manage package dependency versions for a Salesforce project.

  Interactively updates package dependency versions in sfdx-project.json by querying the Dev Hub for available versions.
  Supports interactive selection or automatic update to the latest released or latest build version.

  Project-level configuration (in sfdx-project.json) is read from the following keys:

  - plugins.simply.dependencies.ignore — array of Package2Ids or aliases to leave unchanged
  - plugins.simply.package.brancheswithreleasedversions — array of branch names that contain released versions

EXAMPLES
  $ sf simply package dependencies manage --target-dev-hub myDevHub

  $ sf simply package dependencies manage --target-dev-hub myDevHub --branch my-feature-branch

  $ sf simply package dependencies manage --target-dev-hub myDevHub --update-to-released

  $ sf simply package dependencies manage --target-dev-hub myDevHub --update-to-latest

FLAG DESCRIPTIONS
  -b, --branch=<value>  Package branch to consider when evaluating version options.

    When specified, the command will include the latest build on this branch as a selectable option for each dependency.

  --update-to-latest  Automatically set all dependencies to the latest non-pinned build.

    When specified, all dependencies managed by the Dev Hub are automatically set to a non-pinned X.Y.Z.LATEST version
    number without interactive prompts. Mutually exclusive with --update-to-released.

  --update-to-released  Automatically update all dependencies to the latest released version.

    When specified, all dependencies managed by the Dev Hub are automatically updated to the latest released package
    version without interactive prompts. Mutually exclusive with --update-to-latest.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/dependencies/manage.js)_

## `sf simply package dependencies sync`

Match a Salesforce project's package dependencies to another project's.

```
USAGE
  $ sf simply package dependencies sync -s <value> [--json] [--flags-dir <value>] [--source-ref <value>] [--source-path <value>]
    [--source-package <value>] [-p <value>...] [--upgrade-only] [--add-missing] [--remove-extra] [--dry-run]

FLAGS
  -p, --package=<value>...      Name of a package in this project to change. Can be specified multiple times.
  -s, --source=<value>          (required) Project to match: a local folder or a git URL.
      --add-missing             Also add packages that only the source depends on.
      --dry-run                 Show what would change, without writing sfdx-project.json.
      --remove-extra            Also remove packages that the source doesn't depend on.
      --source-package=<value>  Name of the one package in the source to read dependencies from.
      --source-path=<value>     Folder inside the source that holds its sfdx-project.json.
      --source-ref=<value>      Branch, tag, or full commit SHA to read from the source repository.
      --upgrade-only            Change a version only when the source's is newer.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Match a Salesforce project's package dependencies to another project's.

  Reads the sfdx-project.json of another project, the source, and gives this project the same package versions. The
  source can be a local folder or a git repository on any host, such as GitHub or GitLab. The source is never changed,
  and no org or Dev Hub is needed.

  By default, only the versions of packages that both projects depend on change. Packages that only one of them has are
  listed, and left as they are. Use --add-missing and --remove-extra for a full match. A version can go down as well as
  up; the output marks each one that goes down. Use --upgrade-only to leave those as they are.

  These are never changed, added, or removed: packages this project builds itself, and packages listed under
  plugins.simply.dependencies.ignore in sfdx-project.json.

  The packageAliases that the new versions need are copied from the source, and version aliases that nothing uses any
  more are removed. If the two projects conflict, for example because the source uses one package at two versions, the
  command lists every conflict and changes nothing.

EXAMPLES
  Use the versions that a project in a neighboring folder uses:

    $ sf simply package dependencies sync --source ../release-project

  Take only newer versions, and never move one down:

    $ sf simply package dependencies sync --source ../release-project --upgrade-only

  Use the versions from a GitHub repository, at a tag:

    $ sf simply package dependencies sync --source https://github.com/acme/release-project.git --source-ref v2.4.0

  Preview a full match with a project on a self-managed GitLab server:

    $ sf simply package dependencies sync --source git@gitlab.acme.com:salesforce/release-project.git --add-missing \
      --remove-extra --dry-run

  Change only one package in this project, using one package in the source:

    $ sf simply package dependencies sync --source ../release-project --source-package release-app --package my-app

FLAG DESCRIPTIONS
  -p, --package=<value>...  Name of a package in this project to change. Can be specified multiple times.

    The default is every package directory in this project.

  -s, --source=<value>  Project to match: a local folder or a git URL.

    A value with a URL scheme, or in the "git@host:group/repo" form, is a git URL. Anything else is a folder, relative
    to the current directory, and is read as it is on disk. For a git URL, the command runs your own git, with the SSH
    key or credential helper you already use, and downloads only the project file. A URL that contains credentials is
    rejected.

  --add-missing  Also add packages that only the source depends on.

    Each one is added in the position the source's order gives it, because Salesforce installs dependencies in listed
    order. When this project has more than one package, use --package to say which to add to.

  --source-package=<value>  Name of the one package in the source to read dependencies from.

    The default is every package directory in the source. Use this when the source's packages use different versions of
    the same dependency.

  --source-path=<value>  Folder inside the source that holds its sfdx-project.json.

    For a repository that holds several projects. The default is the source's root.

  --source-ref=<value>  Branch, tag, or full commit SHA to read from the source repository.

    The default is the repository's default branch. Only for a git URL.

  --upgrade-only  Change a version only when the source's is newer.

    A version that isn't certain to be newer is left as it is and listed as "Not an upgrade". That includes moving from
    the latest build to a numbered build of the same version, and an ID that no alias gives a version for. This doesn't
    affect --add-missing or --remove-extra.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/dependencies/sync.js)_

## `sf simply package version cleanup`

Cleanup package versions.

```
USAGE
  $ sf simply package version cleanup -p <value> -v <value> [--json] [--flags-dir <value>] [--api-version <value>] [-s <value>... |
    -x <value>...]

FLAGS
  -p, --package=<value>              (required) Package Id
  -s, --selector=<value>...          One or more MAJOR.MINOR.PATCH values to select on
  -v, --target-dev-hub=<value>       (required) Username or alias of the Dev Hub org. Not required if the
                                     `target-dev-hub` configuration variable is already set.
  -x, --selector-exclude=<value>...  One or more MAJOR.MINOR.PATCH values to exclude on
      --api-version=<value>          Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Cleanup package versions.

  Delete package versions for a given package provided one or more MAJOR.MINOR.PATCH selectors, either to select on or
  to exclude on. Does not delete released package versions.

  If --selector is provided, only the unreleased versions matching any of the given MAJOR.MINOR.PATCH values are
  deleted. If --selector-exclude is provided instead, every unreleased version that does _not_ match any of the given
  MAJOR.MINOR.PATCH values is deleted. Exactly one of --selector or --selector-exclude must be specified; each accepts
  multiple values.

EXAMPLES
  $ sf simply package version cleanup --package 0Hoxx00000000CqCAI --selector 2.10.0 --target-dev-hub myDevHub

  $ sf simply package version cleanup --package 0Hoxx00000000CqCAI --selector 2.10.0 --selector 2.11.0 --target-dev-hub myDevHub

  $ sf simply package version cleanup --package 0Hoxx00000000CqCAI --selector-exclude 2.10.0 --target-dev-hub myDevHub

FLAG DESCRIPTIONS
  -p, --package=<value>  Package Id

    The 0Ht Package Id that you wish to cleanup versions for.

  -s, --selector=<value>...  One or more MAJOR.MINOR.PATCH values to select on

    The MAJOR.MINOR.PATCH selector(s) that should be used to find package versions to delete. Only unreleased versions
    matching any of the given selectors are deleted. Mutually exclusive with --selector-exclude.

  -x, --selector-exclude=<value>...  One or more MAJOR.MINOR.PATCH values to exclude on

    The MAJOR.MINOR.PATCH selector(s) that should be used to find package versions to keep. Every unreleased version
    that does not match any of the given selectors is deleted. Mutually exclusive with --selector.
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/version/cleanup.js)_

## `sf simply package version get`

Get a package version from sfdx-project.json.

```
USAGE
  $ sf simply package version get -p <value> [--json] [--flags-dir <value>] [-d <value>]

FLAGS
  -d, --directory=<value>  Package directory to search.
  -p, --package=<value>    (required) Package name or alias to look up.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Get a package version from sfdx-project.json.

  Reads the version a package is declared at in your project's sfdx-project.json and prints it, so a script doesn't have
  to parse the project file itself.

  Both dependencies and the project's own package are searched. A dependency declared as an alias (test-package@0.1.0+2)
  resolves to the version portion of the alias; a dependency declared as a package name plus a versionNumber resolves to
  that versionNumber; a dependency declared as a raw ID resolves through packageAliases. A package directory that builds
  the package resolves to that directory's versionNumber.

  The version is returned exactly as it appears in the project file — no normalizing between the 0.1.0+2, 57.0.0-3, and
  1.2.3.LATEST forms, since each means something to the tool that consumes it.

  This command reads the project file only. It never contacts an org or a Dev Hub, so it can run in a pipeline before
  any authentication step.

EXAMPLES
  Get the version of a dependency:

    $ sf simply package version get --package test-package

  Get the version of the package the project itself builds:

    $ sf simply package version get --package my-package

  Get a dependency's version from one package directory:

    $ sf simply package version get --package test-package --directory force-app

FLAG DESCRIPTIONS
  -d, --directory=<value>  Package directory to search.

    The path of a single package directory to search, matching a "path" value in packageDirectories. Use this when the
    same package is declared at different versions in more than one package directory.

  -p, --package=<value>  Package name or alias to look up.

    The package name as it appears in sfdx-project.json, without a version suffix. For a dependency declared as
    "test-package@0.1.0+2", pass "test-package".
```

_See code: [@simplysf/simply-package](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-package@4.7.0/packages/simply-package/lib/commands/simply/package/version/get.js)_

## `sf simply permissions analyze`

Analyze permission sets and permission set groups in an org.

```
USAGE
  $ sf simply permissions analyze -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-f <value>...] [--output
    <value>]

FLAGS
  -f, --filter=<value>...    Permission set or group names to include
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --output=<value>       [default: permissions_report.html] Output HTML file path

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Analyze permission sets and permission set groups in an org.

  Generates an HTML report of every permission set and permission set group in the target org, grouped by installed
  package, including their object and field permissions.

EXAMPLES
  $ sf simply permissions analyze --target-org myOrg

  $ sf simply permissions analyze --target-org myOrg --output reports/permissions.html --filter My_Permission_Set --filter Another_Set

FLAG DESCRIPTIONS
  -f, --filter=<value>...  Permission set or group names to include

    One or more PermissionSet (Name) or PermissionSetGroup (DeveloperName) API names to restrict the report to. If
    omitted, all permission sets and groups are included.

  --output=<value>  Output HTML file path

    The path to write the generated HTML report to.
```

_See code: [@simplysf/simply-permissions](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-permissions@5.2.3/packages/simply-permissions/lib/commands/simply/permissions/analyze.js)_

## `sf simply permissions assignment delete`

Delete PermissionSetAssignments for one or more PermissionSets/PermissionSetGroups.

```
USAGE
  $ sf simply permissions assignment delete -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-f <value>]
    [--permission-set-name <value>...] [--permission-set-group-name <value>...]

FLAGS
  -f, --file=<value>                          Path to a destructiveChanges.xml/package.xml-shaped file
  -o, --target-org=<value>                    (required) Username or alias of the target org. Not required if the
                                              `target-org` configuration variable is already set.
      --api-version=<value>                   Override the api version used for api requests made by this command
      --permission-set-group-name=<value>...  PermissionSetGroup DeveloperName(s) to delete assignments for
      --permission-set-name=<value>...        PermissionSet Name(s) to delete assignments for

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete PermissionSetAssignments for one or more PermissionSets/PermissionSetGroups.

  Deletes every `PermissionSetAssignment` against the named `PermissionSet`s and/or `PermissionSetGroup`s — the pre-step
  a destructive metadata deploy of the permission set/group itself needs, so it doesn't fail or leave orphaned
  assignments behind.

  Targets can be named either via `--file`, pointing at a `destructiveChanges.xml`/`package.xml`-shaped file whose
  `PermissionSet`/`PermissionSetGroup` type members are the targets, or via
  `--permission-set-name`/`--permission-set-group-name` flags (which may be combined with each other) for scripted or
  one-off use. `--file` is mutually exclusive with the two explicit-name flags.

EXAMPLES
  $ sf simply permissions assignment delete --file destructive/pre/destructiveChanges.xml --target-org myOrg

  $ sf simply permissions assignment delete --permission-set-name My_Permission_Set --target-org myOrg

  $ sf simply permissions assignment delete --permission-set-group-name My_Permission_Set_Group --target-org myOrg
```

_See code: [@simplysf/simply-permissions](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-permissions@5.2.3/packages/simply-permissions/lib/commands/simply/permissions/assignment/delete.js)_

## `sf simply permissions build`

Generate permission sets from Salesforce source metadata.

```
USAGE
  $ sf simply permissions build [--json] [--flags-dir <value>] [--type read-only|view-all|modify-all] [-n <value>] [-d
    <value>] [-c <value>] [--output <value>] [--include-record-types] [--label <value>] [--description <value>]
    [--check] [--explain]

FLAGS
  -c, --config=<value>        Path to a permission set configuration file
  -d, --directory=<value>     Path to the Salesforce project directory
  -n, --name=<value>          API name for the permission set
      --check                 Check that the generated permission sets are up to date, without writing them
      --description=<value>   Description for the permission set
      --explain               Explain how each object's access was decided, without writing anything
      --include-record-types  Include record type visibilities
      --label=<value>         Label for the permission set
      --output=<value>        Output directory
      --type=<option>         Baseline permission type
                              <options: read-only|view-all|modify-all>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate permission sets from Salesforce source metadata.

  Scans a Salesforce project directory for custom objects, fields, tabs, and (optionally) record types, then generates a
  permission set XML file with a baseline of permissions determined by --type. An optional JSON --config file can
  override individual object, field, tab, record type, and user permission settings, as well as whether the permission
  set requires activation.

  To regenerate every permission set in a project with one command, define each one in its own permission set build
  file: a JSON file whose name ends in .psbuild.json (for example config/app-admin.psbuild.json), with the same settings
  as one run of this command. "name", "type", "directory", and "output" are required; "label", "description",
  "includeRecordTypes", and "config" are optional. "config" is either a path to a --config file or the same overrides
  inline. Relative paths are resolved against the current directory, as they are for flags.

  {
  "name": "App_Admin",
  "type": "modify-all",
  "label": "App Admin",
  "directory": "force-app",
  "output": "force-app/main/default/permissionsets",
  "includeRecordTypes": true,
  "config": "config/app-admin-overrides.json"
  }

  Then run the command with none of the flags that describe a single permission set. It builds the permission set
  defined by every .psbuild.json file under the current directory, skipping node_modules, .git, .sf, and .sfdx. Every
  file, including referenced override files and source directories, is validated before anything is written, no two
  files can define the same permission set name, and each source directory is scanned only once. The results table shows
  which file defined each permission set. If no .psbuild.json files are found, the command prints a warning and exits
  successfully. `sf simply cicd build check-permission-sets` finds the same files.

  To check in CI that the committed permission sets still match their source metadata, add --check. It builds each
  permission set as usual but writes nothing: it compares each one with the file already at its output path and reports
  it as "up-to-date", "drifted", or "missing". If any permission set has drifted or is missing, the command exits with
  code 1. Formatting differences, such as indentation, line endings, or comments, don't count as drift, so files
  reformatted by Prettier still pass. Any other difference does, including hand edits and reordered entries.

  How each object's access is decided: an object gets an object permission only when its .object-meta.xml file is in the
  source directory. For --type read-only and view-all, that object permission grants View All Fields, so its fields get
  no field permissions of their own; for modify-all, it doesn't, and every field gets an editable field permission. An
  object with fields but no .object-meta.xml file, typically a standard object such as Account, gets no object
  permission, and each of its fields gets its own field permission. A "viewAllFields" setting in the overrides'
  "objectPermissions" replaces the baseline. Required and master-detail fields never get field permissions.

  The scan reads every file that "sf project deploy start" would deploy from the directory. It honors .forceignore but
  not .gitignore. So an .object-meta.xml file that "sf project retrieve start" left in a git-ignored folder still
  changes the generated permission set, for example granting View All Fields on Account, or with modify-all, Modify All
  Records on Account. Whenever a file that decided an object's access is untracked or ignored by git, the command warns
  and names the file. If it shouldn't be there, delete it or add it to .forceignore.

  To see how each object's access was decided, add --explain. For each permission set it prints one row per object: its
  field access (viewAllFields, a number of field permissions, or none), why, the file that decided it, and that file's
  git status. --explain writes nothing. With --check, it also checks as usual, so a drift failure in CI explains itself.

EXAMPLES
  $ sf simply permissions build --type read-only --name My_Read_Only_Access --directory force-app --output force-app/main/default/permissionsets

  $ sf simply permissions build --type modify-all --name My_Admin_Access --directory force-app --config config/permission-overrides.json --output force-app/main/default/permissionsets --include-record-types

  Regenerate the permission set defined by every .psbuild.json file under the current directory:

    $ sf simply permissions build

  In CI, fail if any permission set defined by a .psbuild.json file needs to be regenerated, without writing anything:

    $ sf simply permissions build --check

  Explain how each object's access in every .psbuild.json file's permission set is decided, and from which files,
  without writing anything:

    $ sf simply permissions build --explain

  In CI, fail on drift, explaining each permission set's access in the same run:

    $ sf simply permissions build --check --explain

FLAG DESCRIPTIONS
  -c, --config=<value>  Path to a permission set configuration file

    The path to a JSON file that overrides individual object, field, tab, record type, and user permission settings, as
    well as whether the permission set requires activation, on top of the --type baseline.

  -d, --directory=<value>  Path to the Salesforce project directory

    The path to the Salesforce source directory to scan for custom objects, fields, tabs, and record types. Required to
    build a single permission set.

  -n, --name=<value>  API name for the permission set

    The API name for the generated permission set; also used to derive the output filename. Required to build a single
    permission set.

  --check  Check that the generated permission sets are up to date, without writing them

    Instead of writing each permission set, compare what would be generated with the file already at its output path.
    Exits with code 1 if any permission set has drifted or is missing. Works with the single-permission-set flags, and
    without them, which checks the permission set defined by every .psbuild.json file under the current directory.

  --explain  Explain how each object's access was decided, without writing anything

    Print, for each permission set, one row per object: whether its fields are granted by View All Fields or by
    individual field permissions, why (the --type baseline, no .object-meta.xml in the source, or an override), the file
    that decided it, and whether git tracks that file. Writes nothing. Combine with --check to check as usual and
    explain in the same run. Works with the single-permission-set flags, and without them.

  --include-record-types  Include record type visibilities

    Automatically include record type visibilities discovered from the source metadata, marked as visible by default.

  --output=<value>  Output directory

    The directory to write the generated permission set XML file to. Required to build a single permission set.

  --type=read-only|view-all|modify-all  Baseline permission type

    The baseline permission level to generate: 'read-only' grants read access to all discovered objects and fields,
    'view-all' additionally grants view-all-records, and 'modify-all' grants full CRUD and modify-all-records access.
    Required to build a single permission set.
```

_See code: [@simplysf/simply-permissions](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-permissions@5.2.3/packages/simply-permissions/lib/commands/simply/permissions/build.js)_

## `sf simply project release create`

Cut the next release branch, with its version bumped in sfdx-project.json.

```
USAGE
  $ sf simply project release create [--json] [--flags-dir <value>] [-t major|minor|patch] [--major-increment <value>]
    [--minor-increment <value>] [--patch-increment <value>] [--source <value>] [--package-release-branch-prefix <value>]
    [--remote <value>] [--message <value>] [--create-release] [--release-tag <value>] [-s] [--delete-source]
    [--vcs-provider gitlab|github] [--vcs-host <value>] [--vcs-project-id <value>] [--vcs-token <value>] [--dry-run]
    [--no-prompt]

FLAGS
  -s, --set-default                            Make the new branch the project's default branch after pushing.
  -t, --type=<option>                          Version to bump: major, minor, or patch. Asked for when omitted in a
                                               terminal.
                                               <options: major|minor|patch>
      --create-release                         Publish a GitLab or GitHub release for the source's version before
                                               cutting.
      --delete-source                          Once the new branch is the default, delete the source branch on the
                                               remote. Needs --set-default.
      --dry-run                                Print the plan, including the tag a release would use, without changing
                                               anything.
      --major-increment=<value>                [env: SIMPLY_PROJECT_RELEASE_MAJOR_INCREMENT] How far a major release
                                               moves the major version. Defaults to
                                               plugins.simply.release.increments.major in sfdx-project.json, then 1.
      --message=<value>                        Commit message template, with an optional {VERSION} placeholder. Defaults
                                               to "chore: bump version to {VERSION}".
      --minor-increment=<value>                [env: SIMPLY_PROJECT_RELEASE_MINOR_INCREMENT] How far a minor release
                                               moves the minor version. Defaults to
                                               plugins.simply.release.increments.minor in sfdx-project.json, then 1.
      --no-prompt                              Don't ask for confirmation, or for --type.
      --package-release-branch-prefix=<value>  [default: release/] Prefix identifying release branches. Branch names
                                               must then be `[v]MAJOR.MINOR[.PATCH]`.
      --patch-increment=<value>                [env: SIMPLY_PROJECT_RELEASE_PATCH_INCREMENT] How far a patch release
                                               moves the patch version. Defaults to
                                               plugins.simply.release.increments.patch in sfdx-project.json, then 1.
      --release-tag=<value>                    Tag to publish the release from, instead of the latest build tag. Implies
                                               --create-release.
      --remote=<value>                         [default: origin] Remote holding the release branches.
      --source=<value>                         Release branch to cut from. Defaults to the current branch.
      --vcs-host=<value>                       VCS hostname, for a self-hosted instance. Defaults to SIMPLY_VCS_HOST,
                                               then vcs.host in .sfdevrc.json.
      --vcs-project-id=<value>                 GitLab project ID or GitHub owner/repo. Defaults to
                                               SIMPLY_VCS_PROJECT_ID, then vcs.projectId in .sfdevrc.json.
      --vcs-provider=<option>                  VCS platform. Defaults to SIMPLY_VCS_PROVIDER, then vcs.provider in
                                               .sfdevrc.json, then gitlab.
                                               <options: gitlab|github>
      --vcs-token=<value>                      [env: SIMPLY_VCS_TOKEN] VCS API token, needed only with --create-release,
                                               --release-tag, --set-default, or --delete-source.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Cut the next release branch, with its version bumped in sfdx-project.json.

  Run this from a local clone, on the release branch to cut from, or pass `--source`. The new branch, such as
  `release/v1.3.0` from `release/v1.2.0`, starts from the remote's copy of the source, never from local commits, and
  gets one commit that bumps `sfdx-project.json`: `versionNumber` becomes `1.3.0.NEXT` in every package directory on the
  source's version, and the version inside `versionName` is replaced in place. Then the branch is pushed. A version that
  already has a branch is refused. A patch on an older line is allowed while newer releases exist, for hotfixes.

  By default the chosen part of the version moves by one. To step by more, such as minors in tens (`release/v1.20.0` to
  `release/v1.30.0`), set `plugins.simply.release.increments` in `sfdx-project.json`, for example `{ "plugins": {
  "simply": { "release": { "increments": { "minor": 10 } } } } }`. It is read from the remote's copy of the source
  branch, so each new branch carries it forward. `--major-increment`, `--minor-increment`, and `--patch-increment`, or
  their `SIMPLY_PROJECT_RELEASE_*_INCREMENT` environment variables, override it for one run. Only the increment for the
  chosen `--type` is used, and the parts below it still reset to 0.

  With `--create-release`, a GitLab or GitHub release for the version being closed out is published first, from the
  highest `v<version>.<build>` tag that is reachable from the source and on the remote. Fallback tags are skipped. A
  release that already exists is reported, not recreated. With `--set-default`, the new branch becomes the project's
  default after the push. Both need a token, from `--vcs-token` or `SIMPLY_VCS_TOKEN`, and a project ID, from
  `--vcs-project-id`, `SIMPLY_VCS_PROJECT_ID`, or `vcs.projectId` in `.sfdevrc.json`. These are checked before anything
  changes. In a terminal, when a token and project ID are available, you're asked about each of these steps whose flag
  you didn't pass. Both questions default to no.

  With `--delete-source`, which needs `--set-default`, the source branch is deleted on the remote once the new branch is
  the default. In a terminal, you're asked about this whenever the default is being set, and the answer defaults to no.
  The source is left alone if anyone pushed to it while the command ran, since those commits aren't on the new branch.
  If the platform refuses the deletion, for example because release branches are protected, the new branch stays in
  place, a warning says why, and the command exits 1. The output gives the commit the source was at, and the `git push`
  that puts it back. If you were on the source branch when it was deleted, you end on the new branch; otherwise you're
  switched back to where you started. Your local copy of the source branch is never deleted.

  Your repository's commit hooks always run. The default commit message is `chore: bump version to {VERSION}`; use
  `--message` if your rules need something else, such as a ticket number. If a hook rejects the commit, nothing is
  pushed, and the bump stays staged on the new local branch. Run `git commit` with an accepted message, then run this
  command again from that branch.

  The command never force-pushes or pushes tags. Pushing the new branch triggers a normal release-branch build, which
  creates the new release's first package version.

EXAMPLES
  Cut the next minor release from the current release branch:

    $ sf simply project release create --type minor

  See what would happen, without changing anything:

    $ sf simply project release create --type minor --dry-run

  Cut a hotfix from an older release:

    $ sf simply project release create --type patch --source release/v1.2.0

  Also publish a release for the current version and make the new branch the default:

    $ sf simply project release create --type minor --create-release --set-default

  Make the new branch the default, then delete the release branch it was cut from:

    $ sf simply project release create --type minor --set-default --delete-source

  Cut a minor release ten minor versions on, such as release/v1.30.0 from release/v1.20.0:

    $ sf simply project release create --type minor --minor-increment 10

  Use a commit message your repository's rules accept:

    $ sf simply project release create --type minor --message "chore: PROJ-123 bump version to {VERSION}"
```

_See code: [@simplysf/simply-project](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-project@1.11.3/packages/simply-project/lib/commands/simply/project/release/create.js)_

## `sf simply project release roll-forward`

Merge each release branch into the next higher one, keeping version tags in the target's history.

```
USAGE
  $ sf simply project release roll-forward [--json] [--flags-dir <value>] [--source <value>] [--target <value>]
    [--package-release-branch-prefix <value>] [--remote <value>] [--message <value>] [--dry-run] [--no-push]
    [--no-prompt]

FLAGS
  --dry-run                                Print the planned merges and the tags each would bring in, without changing
                                           anything.
  --message=<value>                        Commit message template, with optional {SOURCE} and {TARGET} placeholders.
                                           Defaults to "Merge branch '{SOURCE}' into {TARGET}".
  --no-prompt                              Don't ask for confirmation before pushing.
  --no-push                                Stop after the first merge, leaving it on the roll-forward branch for a merge
                                           request. Merge that request with a merge commit, because a squash or rebase
                                           loses the tag history.
  --package-release-branch-prefix=<value>  [default: release/] Prefix identifying release branches. Branch names must
                                           then be `[v]MAJOR.MINOR[.PATCH]`; other branches are ignored.
  --remote=<value>                         [default: origin] Remote holding the release branches.
  --source=<value>                         Oldest release branch to roll from. Defaults to the lowest branch with work
                                           to roll.
  --target=<value>                         Newest release branch to roll into. Defaults to the highest release branch.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Merge each release branch into the next higher one, keeping version tags in the target's history.

  Run this from a local clone. Release branches are read from the remote and sorted numerically, and each is merged into
  the next higher one with a real merge commit, so a tag like `v1.1.0.13` stays reachable from `release/v1.2.0` and `git
  tag --merged` shows when that version arrived. With no flags, the whole chain is rolled, starting from the lowest
  branch with work to roll.

  The target keeps its own `versionNumber`, `versionName`, `ancestorVersion`, and `ancestorId` in `sfdx-project.json`,
  and `packageAliases` becomes the union of both sides. Any other conflict stops the command with the merge in progress
  on a `roll-forward/<source>-to-<target>` branch. Resolve it and run `git commit`, then run this command again, or run
  `git merge --abort` to give up on it. Later branches are left alone until then.

  Your repository's commit hooks always run. The default commit message is git's own merge wording, which commitlint's
  default rules ignore; use `--message` if your rules need something else, such as a ticket number. If a hook rejects
  the commit, the merge stays in progress: run `git commit` with an accepted message, then run this command again.

  The command never force-pushes or pushes tags. Each branch it pushes triggers a normal release-branch build, which can
  create a package version. If a push is rejected because the target moved, run the command again.

  A release that was abandoned without being merged looks like work to roll, so delete or rename its branch first.

EXAMPLES
  Roll every release branch forward:

    $ sf simply project release roll-forward

  See what would be rolled, without changing anything:

    $ sf simply project release roll-forward --dry-run

  Roll a single release into the next one:

    $ sf simply project release roll-forward --source release/v1.1.0 --target release/v1.2.0

  Use a commit message your repository's rules accept:

    $ sf simply project release roll-forward --message "chore: PROJ-123 roll {SOURCE} into {TARGET}"

  Prepare the merge for a merge request instead of pushing it:

    $ sf simply project release roll-forward --no-push
```

_See code: [@simplysf/simply-project](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-project@1.11.3/packages/simply-project/lib/commands/simply/project/release/roll-forward.js)_

## `sf simply project update api-version`

Update the Salesforce API version across a project's metadata.

```
USAGE
  $ sf simply project update api-version -d <value> -a <value> [--json] [--flags-dir <value>]

FLAGS
  -a, --api-version=<value>  (required) Target Salesforce API version
  -d, --directory=<value>    (required) Path to the Salesforce project directory

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Update the Salesforce API version across a project's metadata.

  Recursively scans a directory for `-meta.xml` files and updates every `<apiVersion>` tag to the target version. If the
  directory contains an `sfdx-project.json` file, its `sourceApiVersion` property is updated to match.

EXAMPLES
  $ sf simply project update api-version --directory force-app --api-version 62.0

  $ sf simply project update api-version --directory . --api-version 63.0

FLAG DESCRIPTIONS
  -a, --api-version=<value>  Target Salesforce API version

    The Salesforce API version to set on all metadata files and, if present, sfdx-project.json.

  -d, --directory=<value>  Path to the Salesforce project directory

    The path to the Salesforce project directory to scan for metadata files.
```

_See code: [@simplysf/simply-project](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-project@1.11.3/packages/simply-project/lib/commands/simply/project/update/api-version.js)_

## `sf simply schema generate`

Generate Salesforce CustomObject/CustomField/RecordType metadata from a CSV or Excel schema definition file.

```
USAGE
  $ sf simply schema generate -f <value> -d <value> [--json] [--flags-dir <value>]

FLAGS
  -d, --output-dir=<value>  (required) The output directory to write the generated metadata into.
  -f, --file=<value>        (required) Path to the CSV or Excel (.xlsx/.xls) schema definition file.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate Salesforce CustomObject/CustomField/RecordType metadata from a CSV or Excel schema definition file.

  Reads a flat CSV or an Excel workbook describing one or more custom objects, their fields, and (CSV only) their record
  types, and writes Salesforce DX source-format metadata (`.object-meta.xml`, `.field-meta.xml`, `.recordType-meta.xml`)
  into `--output-dir`.

  For CSV input, each row's `Type` column (`CustomObject`, `CustomField`, or `RecordType`) and `ObjectName` column group
  the rows by object. For Excel input (`.xlsx`/`.xls`), the workbook must contain an `object` worksheet (a two-column
  key/value sheet describing the sObject) and a `fields` worksheet (one row per field); picklist fields may reference an
  additional values worksheet by name.

EXAMPLES
  $ sf simply schema generate --file schema.csv --output-dir force-app/main/default/objects

  $ sf simply schema generate --file MyObject__c.xlsx --output-dir force-app/main/default/objects

FLAG DESCRIPTIONS
  -f, --file=<value>  Path to the CSV or Excel (.xlsx/.xls) schema definition file.

    A `.csv` file processed as the flat CSV flow, or a `.xlsx`/`.xls` file processed as the Excel flow.
```

_See code: [@simplysf/simply-schema](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-schema@1.0.2/packages/simply-schema/lib/commands/simply/schema/generate.js)_

## `sf simply schema visualize`

Generate visualizations of Salesforce schema from a live org or local source files.

```
USAGE
  $ sf simply schema visualize [--json] [--flags-dir <value>] [-o <value>] [--api-version <value>] [-d <value>...]
    [--source-objects <value>] [--related-objects <value>] [--object-type custom|standard|all] [--field-type
    custom|standard|all] [--output-type html|md|csv...] [--output-dir <value>]

FLAGS
  -d, --source-dir=<value>...    One or more paths to directories containing Salesforce DX source. Use this for
                                 local-source generation.
  -o, --target-org=<value>       Username or alias of the org to visualize. Use this for live-org generation.
      --api-version=<value>      Override the api version used for api requests made by this command
      --field-type=<option>      [default: custom] Scope of relationship fields to include: custom, standard, or all.
                                 <options: custom|standard|all>
      --object-type=<option>     [default: custom] Scope of objects to include: custom, standard, or all.
                                 <options: custom|standard|all>
      --output-dir=<value>       The output directory for the generated files.
      --output-type=<option>...  [default: html,md] Output format(s) to generate.
                                 <options: html|md|csv>
      --related-objects=<value>  Comma-separated list of related objects to filter the visualization to, or `all`.
      --source-objects=<value>   Comma-separated list of source objects to start from, or `all`.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate visualizations of Salesforce schema from a live org or local source files.

  Builds an object-relationship diagram (interactive HTML), a Mermaid entity-relationship diagram (Markdown), and/or a
  relationship CSV, either from a live org's Tooling API or from local Salesforce DX source directories. Exactly one of
  `--target-org` or `--source-dir` must be specified.

EXAMPLES
  $ sf simply schema visualize --target-org myTargetOrg

  $ sf simply schema visualize --target-org myTargetOrg --source-objects Account,Contact --related-objects all

  $ sf simply schema visualize --source-dir force-app --output-type html,md

FLAG DESCRIPTIONS
  --output-type=html|md|csv...  Output format(s) to generate.

    One or more of `html` (interactive diagram), `md` (Mermaid entity-relationship diagram), or `csv` (relationship
    data).

  --related-objects=<value>  Comma-separated list of related objects to filter the visualization to, or `all`.

    Comma-separated API names of related objects to include in the visualization. If `all` is specified, every related
    object is included regardless of `--object-type`. If not specified, related objects aren't filtered.

  --source-objects=<value>  Comma-separated list of source objects to start from, or `all`.

    Comma-separated API names of the objects to start the visualization from (e.g. `Account,MyObject__c`). If `all` is
    specified, every discovered object is included. If not specified, every object matching `--object-type` is included.
```

_See code: [@simplysf/simply-schema](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-schema@1.0.2/packages/simply-schema/lib/commands/simply/schema/visualize.js)_

## `sf simply settings address state activate`

Activate and show states in State and Country/Territory Picklists by deploying the org's AddressSettings.

```
USAGE
  $ sf simply settings address state activate -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-f <value>]
    [--iso-codes-version <value> --iso-codes debian] [--all-levels ] [-c <value>...] [-w <value>] [--dry-run]

FLAGS
  -c, --country=<value>...         Only activate states in these countries (two-letter ISO 3166-1 codes). Can be
                                   specified multiple times.
  -f, --file=<value>               JSON file mapping ISO 3166-2 codes to state names, e.g. {"US-CA": "California"}.
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
  -w, --wait=<value>               [default: 33 minutes] Minutes to wait for the AddressSettings retrieve and deploy.
      --all-levels                 Include subdivisions nested under another subdivision, such as French departments
                                   under their regions. By default only top-level subdivisions are used.
      --api-version=<value>        Override the api version used for api requests made by this command
      --dry-run                    Report which states would be activated, without deploying anything.
      --iso-codes=<option>         Download the states from this ISO 3166-2 source at run time, instead of reading a
                                   file.
                                   <options: debian>
      --iso-codes-version=<value>  Version of the --iso-codes source to use. For "debian", a tag such as v4.20.1, or a
                                   branch such as main. Defaults to the latest release.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Activate and show states in State and Country/Territory Picklists by deploying the org's AddressSettings.

  Retrieves the org's AddressSettings, sets `<active>` and `<visible>` to true on exactly the states listed in the JSON
  file, and deploys the settings back. This is the step `simply settings address state create` leaves for afterwards,
  because new states are created inactive and hidden.

  Only the listed states are changed. Other states, including standard ones an admin deliberately hid, and every
  country, are left as they are. A listed state that isn't in the org is reported and skipped; create it first.

  States come from the same places as for `create`: a `--file` mapping ISO 3166-2 codes to state names, e.g. `{ "US-CA":
  "California" }`, or `--iso-codes debian` to download them from Debian's iso-codes project. Use the same flags as the
  `create` run, including `--iso-codes-version`, so the same states are activated.

EXAMPLES
  Activate every state listed in states.json:

    $ sf simply settings address state activate --target-org my-org --file states.json

  Activate only the United States entries:

    $ sf simply settings address state activate --target-org my-org --file states.json --country US

  See which states would be activated without deploying:

    $ sf simply settings address state activate --target-org my-org --file states.json --dry-run

  Activate the French states created from Debian's iso-codes, using the same pinned release:

    $ sf simply settings address state activate --target-org my-org --iso-codes debian --iso-codes-version v4.20.1 \
      --country FR

FLAG DESCRIPTIONS
  --iso-codes=debian  Download the states from this ISO 3166-2 source at run time, instead of reading a file.

    "debian" is Debian's iso-codes project (https://salsa.debian.org/iso-codes-team/iso-codes). The data is downloaded
    each time the command runs and is never stored, so it's always as current as the version you choose. Downloads honor
    the HTTPS_PROXY and NO_PROXY environment variables.
```

_See code: [@simplysf/simply-settings](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-settings@1.0.2/packages/simply-settings/lib/commands/simply/settings/address/state/activate.js)_

## `sf simply settings address state create`

Create missing states in State and Country/Territory Picklists by submitting Setup's Configure New State form.

```
USAGE
  $ sf simply settings address state create -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-f <value>]
    [--iso-codes-version <value> --iso-codes debian] [--all-levels ] [-c <value>...] [--concurrency <value>] [-w
    <value>] [--dry-run]

FLAGS
  -c, --country=<value>...         Only create states in these countries (two-letter ISO 3166-1 codes). Can be specified
                                   multiple times.
  -f, --file=<value>               JSON file mapping ISO 3166-2 codes to state names, e.g. {"US-CA": "California"}.
  -o, --target-org=<value>         (required) Username or alias of the target org. Not required if the `target-org`
                                   configuration variable is already set.
  -w, --wait=<value>               [default: 33 minutes] Minutes to wait for the AddressSettings retrieve.
      --all-levels                 Include subdivisions nested under another subdivision, such as French departments
                                   under their regions. By default only top-level subdivisions are used.
      --api-version=<value>        Override the api version used for api requests made by this command
      --concurrency=<value>        [default: 4] How many states to submit at the same time.
      --dry-run                    Report which states would be created, without submitting anything.
      --iso-codes=<option>         Download the states from this ISO 3166-2 source at run time, instead of reading a
                                   file.
                                   <options: debian>
      --iso-codes-version=<value>  Version of the --iso-codes source to use. For "debian", a tag such as v4.20.1, or a
                                   branch such as main. Defaults to the latest release.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create missing states in State and Country/Territory Picklists by submitting Setup's Configure New State form.

  Salesforce offers no API for creating states (only for editing existing ones), so this command does what an admin
  would do by hand in Setup: for each state, it loads the Configure New State form for the state's country and submits
  it.

  It reads the org's AddressSettings first. A state whose ISO code already exists under its country is reported as
  `exists`, and a state whose country isn't in the org is reported as `country-missing`; neither causes any Setup
  traffic. Everything else is submitted, several states at a time.

  The states come from one of two places. Use `--file` for a JSON file that maps ISO 3166-2 codes to state names, e.g.
  `{ "US-CA": "California", "AD-02": "Canillo" }`. Or use `--iso-codes debian` to download them from Debian's iso-codes
  project (https://salsa.debian.org/iso-codes-team/iso-codes) each time the command runs, so the list never goes out of
  date. Pin `--iso-codes-version` so `create` and `activate` use the same data. Only top-level subdivisions are used
  unless you pass `--all-levels`. Each state's integration value is set to its name.

  New states are created inactive and hidden. Run `simply settings address state activate` with the same flags
  afterwards to activate them.

  The org's auth must be able to open Setup pages (the `web` or `full` OAuth scope, as granted by `sf org login web`).

  Exits with code 1 when any state is `rejected` or `failed`; the JSON result still lists every state.

EXAMPLES
  Create every state listed in states.json that the org is missing:

    $ sf simply settings address state create --target-org my-org --file states.json

  Create only the United States and Canada entries, two at a time:

    $ sf simply settings address state create --target-org my-org --file states.json --country US --country CA \
      --concurrency 2

  See what would be created without changing anything:

    $ sf simply settings address state create --target-org my-org --file states.json --dry-run

  Create France's and Germany's states from Debian's iso-codes, pinned to a release:

    $ sf simply settings address state create --target-org my-org --iso-codes debian --iso-codes-version v4.20.1 \
      --country FR --country DE

  See which of France's states, including departments, the org is missing according to the latest iso-codes release:

    $ sf simply settings address state create --target-org my-org --iso-codes debian --all-levels --country FR \
      --dry-run

FLAG DESCRIPTIONS
  --iso-codes=debian  Download the states from this ISO 3166-2 source at run time, instead of reading a file.

    "debian" is Debian's iso-codes project (https://salsa.debian.org/iso-codes-team/iso-codes). The data is downloaded
    each time the command runs and is never stored, so it's always as current as the version you choose. Downloads honor
    the HTTPS_PROXY and NO_PROXY environment variables.
```

_See code: [@simplysf/simply-settings](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-settings@1.0.2/packages/simply-settings/lib/commands/simply/settings/address/state/create.js)_

## `sf simply sobject backup`

Back up SObject data to a CSV file.

```
USAGE
  $ sf simply sobject backup -o <value> -s <value> [--json] [--flags-dir <value>] [--api-version <value>] [-d <value>]
    [--include-relationship-fields] [-f <value>...]

FLAGS
  -d, --output-dir=<value>            Output directory
  -f, --additional-fields=<value>...  Additional fields to include
  -o, --target-org=<value>            (required) Username or alias of the target org. Not required if the `target-org`
                                      configuration variable is already set.
  -s, --sobject=<value>               (required) SObject API name
      --api-version=<value>           Override the api version used for api requests made by this command
      --include-relationship-fields   Include parent relationship fields

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Back up SObject data to a CSV file.

  Describes the given SObject, queries every field via the Bulk API, and writes the results to a timestamped CSV file.
  Id is always the first column; the rest are sorted alphabetically, including any relationship or additional fields.

EXAMPLES
  $ sf simply sobject backup --target-org myOrg --sobject Account

  $ sf simply sobject backup --target-org myOrg --sobject Custom_Object__c --output-dir backups

  $ sf simply sobject backup --target-org myOrg --sobject Account --include-relationship-fields

  $ sf simply sobject backup --target-org myOrg --sobject Account --additional-fields Owner.Manager.Name --additional-fields Parent.Owner.Email

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Output directory

    The directory to save the backup CSV file to. Defaults to the current directory.

  -f, --additional-fields=<value>...  Additional fields to include

    Extra field API names to include in the query, on top of the SObject's own fields and any fields discovered via
    --include-relationship-fields. Useful for fields --include-relationship-fields won't discover, such as multi-hop
    relationship paths (e.g. Owner.Manager.Name) or fields through a polymorphic relationship. Fields already included
    are not duplicated.

  -s, --sobject=<value>  SObject API name

    The API name of the SObject to back up.

  --include-relationship-fields  Include parent relationship fields

    For every lookup/master-detail field, describe its parent SObject and include its identifying fields (e.g.
    RecordTypeId includes RecordType.Name and RecordType.DeveloperName). Polymorphic relationship fields, such as
    OwnerId, are skipped.
```

_See code: [@simplysf/simply-sobject](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-sobject@2.3.1/packages/simply-sobject/lib/commands/simply/sobject/backup.js)_

## `sf simply sobject deduplicate`

Identify and prepare deduplication of an SObject's records.

```
USAGE
  $ sf simply sobject deduplicate -o <value> -c <value> [--json] [--flags-dir <value>] [--api-version <value>] [--dry-run]
    [--output-dir <value>]

FLAGS
  -c, --config=<value>       (required) Path to a deduplication configuration file
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --dry-run              Skip calculating associated object lookup replacements
      --output-dir=<value>   Output directory

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Identify and prepare deduplication of an SObject's records.

  Queries an SObject, groups records by a composite key built from configured fields, and writes CSV files listing which
  records are unique and which are duplicates that should be deleted. For each associated object with lookups to the
  primary object, also writes a CSV of the lookup field updates needed to re-point duplicate references at the surviving
  unique record. In that CSV, a lookup that doesn't change keeps its current value, so loading the file doesn't clear
  it. This command does not perform any deletes or updates in the org; it only prepares the CSV files for a subsequent
  data load.

EXAMPLES
  $ sf simply sobject deduplicate --target-org myOrg --config config/deduplicate-account.json

  $ sf simply sobject deduplicate --target-org myOrg --config config/deduplicate-account.json --dry-run

FLAG DESCRIPTIONS
  -c, --config=<value>  Path to a deduplication configuration file

    The path to a JSON file describing the primary object, its composite key fields, and any associated objects with
    lookups to it.

  --dry-run  Skip calculating associated object lookup replacements

    When set, only the primary object's unique/duplicate CSV files are generated; associated object lookup replacement
    files are not calculated.

  --output-dir=<value>  Output directory

    The directory to write the generated CSV files to. Defaults to ./temp/<primaryObjectApiName>.
```

_See code: [@simplysf/simply-sobject](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-sobject@2.3.1/packages/simply-sobject/lib/commands/simply/sobject/deduplicate.js)_

## `sf simply sobject history export`

Export field history for an SObject within a date range to a CSV file.

```
USAGE
  $ sf simply sobject history export -o <value> -s <value> --start-date <value> --end-date <value> [--json] [--flags-dir <value>]
    [--api-version <value>] [-d <value>]

FLAGS
  -d, --output-dir=<value>   Output directory
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
  -s, --sobject=<value>      (required) SObject API name
      --api-version=<value>  Override the api version used for api requests made by this command
      --end-date=<value>     (required) End date (YYYY-MM-DD)
      --start-date=<value>   (required) Start date (YYYY-MM-DD)

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Export field history for an SObject within a date range to a CSV file.

  Queries the field history object for the given SObject (e.g. `AccountHistory`, `Custom_Object__History`, or
  `OpportunityFieldHistory`) for changes created within the given date range, and writes the results to a timestamped
  CSV file.

EXAMPLES
  $ sf simply sobject history export --target-org myOrg --sobject Account --start-date 2026-01-01 --end-date 2026-01-31

  $ sf simply sobject history export --target-org myOrg --sobject Custom_Object__c --start-date 2026-01-01 --end-date 2026-01-31 --output-dir exports

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Output directory

    The directory to save the exported CSV file to. Defaults to the current directory.

  -s, --sobject=<value>  SObject API name

    The API name of the SObject to export field history for (e.g. Account or Custom_Object__c).

  --end-date=<value>  End date (YYYY-MM-DD)

    The end of the date range to export history for, inclusive.

  --start-date=<value>  Start date (YYYY-MM-DD)

    The start of the date range to export history for, inclusive.
```

_See code: [@simplysf/simply-sobject](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-sobject@2.3.1/packages/simply-sobject/lib/commands/simply/sobject/history/export.js)_

## `sf simply sobject history query`

Query the field history of an SObject, with optional filtering.

```
USAGE
  $ sf simply sobject history query -o <value> --object <value> [--json] [--flags-dir <value>] [--api-version <value>] [--filters
    <value>] [-d <value>]

FLAGS
  -d, --output-dir=<value>   Output directory
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command
      --filters=<value>      Path to a filter configuration file, or a raw JSON filter string
      --object=<value>       (required) SObject API name

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Query the field history of an SObject, with optional filtering.

  Queries the field history object for the given SObject (e.g. `AccountHistory`, `Custom_Object__History`, or
  `OpportunityFieldHistory`) and writes the results to a timestamped CSV file. An optional filter tree can be supplied
  to narrow the results: conditions on Field, CreatedById, CreatedDate, or the parent lookup field are pushed into the
  SOQL WHERE clause; conditions on any other field (e.g. OldValue or NewValue) are applied client-side after the query
  runs.

EXAMPLES
  $ sf simply sobject history query --target-org myOrg --object Account

  $ sf simply sobject history query --target-org myOrg --object Custom_Object__c --filters config/history-filters.json

  $ sf simply sobject history query --target-org myOrg --object Account --filters '{"logic":"AND","filters":[{"field":"Field","operator":"=","value":"Name"}]}'

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Output directory

    The directory to save the query results CSV file to. Defaults to the current directory.

  --filters=<value>  Path to a filter configuration file, or a raw JSON filter string

    A JSON object describing a tree of filter conditions: `{ "logic": "AND", "filters": [ { "field": "Field",
    "operator": "=", "value": "Status__c" } ] }`. Each entry in `filters` is either a condition (`field`, `operator`,
    `value`) or another nested group with its own `logic`/`filters`. Supported operators are =, !=, >, <, >=, <=, IN,
    NOT IN, and LIKE (using `%` as a wildcard).

  --object=<value>  SObject API name

    The API name of the SObject to query field history for (e.g. Account or Custom_Object__c).
```

_See code: [@simplysf/simply-sobject](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-sobject@2.3.1/packages/simply-sobject/lib/commands/simply/sobject/history/query.js)_

## `sf simply sobject history schema`

Report on which objects and fields have field history tracking enabled.

```
USAGE
  $ sf simply sobject history schema -o <value> [--json] [--flags-dir <value>] [--api-version <value>] [-d <value>]

FLAGS
  -d, --output-dir=<value>   Output directory
  -o, --target-org=<value>   (required) Username or alias of the target org. Not required if the `target-org`
                             configuration variable is already set.
      --api-version=<value>  Override the api version used for api requests made by this command

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Report on which objects and fields have field history tracking enabled.

  Identifies every object with field history tracking enabled, and every tracked field on each, resolving the
  managed/unlocked package each field belongs to, and writes the results to a timestamped CSV file and a browsable HTML
  report.

EXAMPLES
  $ sf simply sobject history schema --target-org myOrg

  $ sf simply sobject history schema --target-org myOrg --output-dir reports

FLAG DESCRIPTIONS
  -d, --output-dir=<value>  Output directory

    The directory to save the generated CSV and HTML report files to. Defaults to the current directory.
```

_See code: [@simplysf/simply-sobject](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-sobject@2.3.1/packages/simply-sobject/lib/commands/simply/sobject/history/schema.js)_
<!-- commandsstop -->

## License

Licensed under the [Apache-2.0](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt) license.
