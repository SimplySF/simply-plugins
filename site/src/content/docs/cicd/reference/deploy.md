---
title: 'Deploy — Validate'
description: 'Command reference for the generic deploy validate command.'
---

## `sf simply cicd deploy validate`

Validate deployment configuration files against their JSON schemas.

```
USAGE
  $ sf simply cicd deploy validate [--json] [--flags-dir <value>] [--deploy-config-file <value>] [--deploy-rules-file <value>]
    [--source-branch-name <value>]

FLAGS
  --deploy-config-file=<value>  [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file.
  --deploy-rules-file=<value>   [env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to the deployment rules file.
  --source-branch-name=<value>  [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment, used to
                                derive the deployment config file path if --deploy-config-file is not provided.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate deployment configuration files against their JSON schemas.

  Validates the deployment config file (`deploy.json`) and deployment rules file against their schemas. A missing file
  is skipped with a warning; a malformed or schema-invalid file fails the command. When both files are given, the config
  is also checked against the rules as a deploy would check it, and an entry that sets `postInstall` must be a
  dependency in `sfdx-project.json`. In a merge or pull request pipeline, a rule also fails the command when it names an
  `sfdx-project.json` dependency that the request adds or changes the version of, but that is missing from the config. A
  missing config file counts as an empty config for this check.

  This is the generic form of the command, with no namespace-specific default file paths — see `deploy project validate`
  and `deploy happy-soup validate` for versions with sensible defaults for those deployment styles.

EXAMPLES
  $ sf simply cicd deploy validate --deploy-config-file config/deploy.json --deploy-rules-file config/deploy-rules.json
```

_See code: [lib/commands/simply/cicd/deploy/validate.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/validate.js)_
