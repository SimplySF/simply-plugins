# 0083 — `simply org login client-credentials`

**Status:** In progress
**Package:** new `packages/simply-org`; two fixes in `simply-core` (in `simply-plugins-core`)
**Date:** 2026-12-27

## Problem

`sf org login` has `web`, `jwt`, `sfdx-url` and `access-token` commands, but none for the OAuth 2.0
client credentials flow (checked in `@salesforce/plugin-auth` 6.1.1). A pipeline that has only a
consumer key and secret must request a token itself and pass it to `sf org login access-token`.

`simply-core` already exports `authenticateClientCredentials`, which does the login and saves the org
where the Salesforce CLI looks for it. No command calls it.

## Decision

Add `sf simply org login client-credentials`, in a new `@simplysf/simply-org` plugin bundled into
`@simplysf/simply`. It is a thin command over `authenticateClientCredentials`, and its flags match
`sf org login jwt` wherever the two flows share an input. After it runs, the org works with
`--target-org` in any `sf` or `simply` command.

## Behavior

| Flag                          | Required  | Meaning                                                                 |
| ----------------------------- | --------- | ----------------------------------------------------------------------- |
| `-i`, `--client-id`           | yes       | The app's consumer key.                                                 |
| `-f`, `--client-secret-file`  | see below | File containing the consumer secret. Surrounding whitespace is trimmed. |
| `-r`, `--instance-url`        | yes       | The org's My Domain URL, such as `https://mycompany.my.salesforce.com`. |
| `-a`, `--alias`               | no        | Alias for the org.                                                      |
| `-s`, `--set-default`         | no        | Make it the default org.                                                |
| `-d`, `--set-default-dev-hub` | no        | Make it the default Dev Hub.                                            |

**The secret** comes from `--client-secret-file`, or from the `SIMPLY_ORG_CLIENT_SECRET` environment
variable when the flag is absent. With neither, the command fails and names both. There is no flag that
takes the secret itself, because command lines end up in shell history, process lists and CI logs.

**Differences from `sf org login jwt`:**

|                                   | `jwt`                                                       | `client-credentials`                                                   |
| --------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------- |
| Who it logs in as                 | `--username`                                                | The "Run As" user set on the app in Setup, so there is no `--username` |
| `--instance-url`                  | Optional, defaults to the project's login URL or production | Required, because the token request goes to the org's own domain       |
| When the access token expires     | The CLI requests a new one with the key file                | Commands fail with `INVALID_SESSION_ID` until the login is run again   |
| Logging in again as the same user | Removes the user's existing alias and default setting       | Keeps them                                                             |

The expiry difference matters for long pipelines. How long a token lasts depends on the org's session
settings. The Salesforce CLI has no client credentials renewal, and adding it would mean storing the
secret, so the first version documents the limit and doesn't work around it.

**Output:** `Successfully authorized <username> with org ID <orgId>.` With `--json`, the result is
`{ username, orgId, instanceUrl, alias? }`. The access token and secret are never printed.

**Errors:**

- No secret given, or the secret file is missing or empty. If both the file and the variable are given, the file is used.
- `--instance-url` is `login.salesforce.com`, `test.salesforce.com` or a `.lightning.force.com` URL. The
  message says to use the My Domain URL.
- Salesforce rejects the request. Its message is shown, with a reminder to check that the client
  credentials flow is enabled on the app and has a Run As user.

## Changes in `simply-core`

Both were found by running version 1.17.2 against a local stand-in for Salesforce.

1. **An earlier JWT login leaks into the new one.** If the Run As user is already logged in on the machine
   with JWT, the saved entry keeps the old key file and app. The CLI still treats it as a JWT login, and
   would renew an expired token with the old app. The fix clears the earlier login's credentials and
   keeps its alias.
2. **`setDefault: false` with `setDefaultDevHub: true` sets nothing.** The options are joined with `??`, which
   stops at `false`. The fix is `||`. The command wouldn't trigger this, but other callers can.

Neither changes a signature.

## Alternatives considered

- **Put it in `simply-cicd`.** Rejected on 2026-12-27. Its docs state that it never authenticates orgs itself, and it isn't bundled into
  `@simplysf/simply`, so developers without the pipeline plugin wouldn't get the command.
- **Add it at `sf org login client-credentials`.** It would read best, but it puts our command in Salesforce's
  own topic, where a later official command of that name would collide with it.
- **Accept `--client-secret`.** Rejected because it exposes the secret, as above.
- **Store the secret and renew automatically.** `AuthInfo` has no hook for it, so other `sf` commands
  still couldn't renew.

## Implementation plan

1. `simply-core`: the two fixes, with tests. Release it, then raise the `simply-core` range in `simply-org` to that
   version. Until then the command works, but an earlier JWT login for the same user isn't fully replaced.
2. `simply-plugins`: scaffold `packages/simply-org`, then the command, messages and tests.
3. Bundle it in `packages/simply`; regenerate both READMEs and `command-snapshot.json`.
4. Docs site: `OTHER_PLUGIN_DIRS`, the sidebar entry, the plugin lists, and a mention in the `simply-cicd` login guides.

`@simplysf/simply-org` isn't on npm yet. The release workflow publishes through npm trusted publishing, which
needs the package to exist. As with `simply-analytics` (`0.0.0-stage`), someone with npm access publishes a
placeholder version and sets the workflow as its trusted publisher before this merges.

## Testing

- **Unit:** secret from file and from the environment, neither given, rejected URLs, flags passed to
  `authenticateClientCredentials`, and no secret or token in the output.
- **Core unit:** login over an existing JWT entry, and Dev Hub default with `setDefault: false`.
- **Manual:** one login to a real org, including the `login.salesforce.com` refusal, which the stand-in
  server can't confirm.
