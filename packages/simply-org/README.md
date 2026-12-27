# @simplysf/simply-org

[![NPM](https://img.shields.io/npm/v/@simplysf/simply-org?label=@simplysf/simply-org)](https://npmjs.com/@simplysf/simply-org) [![Downloads/week](https://img.shields.io/npm/dw/@simplysf/simply-org.svg)](https://npmjs.com/@simplysf/simply-org) [![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt)

Commands for logging in to Salesforce orgs. The first is `simply org login client-credentials`, which logs in
with an app's consumer key and secret through the OAuth 2.0 client credentials flow. The Salesforce CLI has no
command for that flow.

## Install

```bash
sf plugins install @simplysf/simply-org
```

## Issues

Please report any issues at https://github.com/SimplySF/simply-plugins/issues

## Contributing

This package is part of the [`@simplysf/simply`](https://github.com/SimplySF/simply-plugins) monorepo. See the repo's [CONTRIBUTING.md](https://github.com/SimplySF/simply-plugins/blob/main/CONTRIBUTING.md) for the repo structure, how to set up and build the project, our commit conventions, and how to submit a pull request. Please also read our [Code of Conduct](https://github.com/SimplySF/simply-plugins/blob/main/CODE_OF_CONDUCT.md).

## Commands

<!-- commands -->

- [`sf simply org login client-credentials`](#sf-simply-org-login-client-credentials)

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

_See code: [lib/commands/simply/org/login/client-credentials.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-org@1.1.0/packages/simply-org/lib/commands/simply/org/login/client-credentials.js)_
<!-- commandsstop -->
