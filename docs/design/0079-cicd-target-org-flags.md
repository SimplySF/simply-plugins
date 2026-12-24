# 0079 — `--target-org` and `--target-dev-hub` for `simply cicd`

**Status:** Implemented  
**Package:** `packages/simply-cicd`  
**Date:** 2026-12-24

## Problem

The `simply cicd` deploy commands choose their org with `--alias`, and the packaging commands choose
their Dev Hub with `--packaging-devhub`. Every other `sf` command calls these `--target-org` and
`--target-dev-hub`. `--alias` is also misleading: `sf org login` uses it to _name_ an org, and the
two sit next to each other in most pipelines.

`--alias` is required, too, so a pipeline that relies on its default org has to pass an empty string
(`--alias ''`) to reach it.

## Decision

Rename both flags, and their environment variables, to the standard names. Keep the old names as deprecated aliases until a future
major version of `simply-cicd`, not 1.0.0: that release only sets the version baseline. Make `--target-org` optional on the deploy commands, falling back to
the default org.

## Behavior

| New name                     | Deprecated name                |
| ---------------------------- | ------------------------------ |
| `--target-org`, `-o`         | `--alias`                      |
| `--target-dev-hub`, `-v`     | `--packaging-devhub`           |
| `SIMPLY_CICD_TARGET_ORG`     | `SIMPLY_CICD_ALIAS`            |
| `SIMPLY_CICD_TARGET_DEV_HUB` | `SIMPLY_CICD_PACKAGING_DEVHUB` |

Using a deprecated name logs oclif's standard flag deprecation warning and otherwise behaves the
same. oclif looks for the name as its own argument, so `--alias=my-org` works but doesn't warn.

Reading a deprecated variable logs a warning naming its replacement. One that is shadowed by the flag
or the new variable isn't read, so it doesn't warn. `--target-dev-hub` resolves its variables the
same way.

`--target-org` on the deploy commands (every stage of `deploy project` and `deploy happy-soup` that
took `--alias`) resolves in this order. A blank value counts as unset at each step:

| Order | Source                           |
| ----- | -------------------------------- |
| 1     | The flag                         |
| 2     | `SIMPLY_CICD_TARGET_ORG`         |
| 3     | `SIMPLY_CICD_ALIAS` (deprecated) |
| 4     | The default org                  |

With none of them, the command fails with `NoDefaultTargetOrgError`: "No target org was given, and no
default org is set." Like `sf`'s own org flags, this is reported before any missing required flag.

A blank flag (`--target-org ''`) goes straight to the default org, not to the environment variables.

Stage scripts receive `--target-org` as before. When the default org is used they now get its alias
or username, where `--alias ''` used to hand them an empty string.

Where the commands differ:

| Command                                                     | No org or Dev Hub given                           |
| ----------------------------------------------------------- | ------------------------------------------------- |
| `notify project`                                            | Skips the lookup with a warning, as before        |
| `deploy happy-soup install-packaged` (`--target-dev-hub`)   | Skips the origin lookup with a warning, as before |
| `build create-package-version`, `publish-utam-page-objects` | `--target-dev-hub` is still required              |

## Alternatives considered

- **`Flags.requiredOrg()` and `Flags.requiredHub()`.** They resolve to an `Org`, which loses the
  string the caller typed. Stage scripts receive that string as their own `--target-org`, and may
  compare it to an alias. The flags stay strings and `simply-cicd-core` keeps resolving them.
- **Falling back to the default org in `notify project`, or to the default Dev Hub.** Omitting those
  flags means "skip the lookup" today. A fallback would start querying orgs in pipelines that never
  asked for it.
- **Keeping the environment variables' names.** The first draft did. Renaming them later would make
  pipelines change twice.
- **Reading `SF_TARGET_ORG` instead of a `SIMPLY_CICD_` variable.** It sets the default org for every
  `sf` command, so it already works as the last step above. A separate name lets a job point only
  these commands at another org.
- **Removing the old names now.** Rejected: every existing pipeline passes them.
- **Renaming `--dev-hub` (scratch org commands) and `--devhub-username` (`sfdx-dependabot`) too.**
  Out of scope. `--dev-hub` takes several Dev Hubs, which `--target-dev-hub` doesn't elsewhere.

## Implementation plan

1. `src/common/orgFlags.ts`: the options shared by each flag, and the fallbacks to the
   deprecated variables and the default org.
2. `src/common/deploy/flags.ts`: `orgAuthFlags` declares `target-org`.
3. The commands map the new flags onto `simply-cicd-core`'s `alias` and `packagingDevhub` options,
   which don't change.
4. Messages (including `warning.deprecatedEnvVar`), README, command snapshot, and the docs site's guides.

Follow-up in `simply-plugins-core`: its "No --alias given" and "No --packaging-devhub given" warnings
still use the old names.

## Testing

`test/common/orgFlags.test.ts` covers the new, short and deprecated names, the environment
variables and their precedence over the deprecated ones, the default org for omitted and blank values, the error without a
default, and `notify project` not falling back.
