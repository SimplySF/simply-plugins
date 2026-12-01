# 0070 — `--alm-host` for the notify commands

**Status:** Implemented (PR #173)
**Package:** `packages/simply-cicd`
**Date:** 2026-12-01

## Problem

`simply cicd notify build`, `notify project`, and `notify happy-soup` link issue references by
appending each one to `--alm-base-url`. Callers have to know each tracker's URL shape (for example
`https://jira.example.com/browse`), and one base URL can't work for GitLab Issues across the several
repositories `notify happy-soup` reports on.

## Decision

The library change is designed in
[simply-plugins-core design doc 0068](https://github.com/SimplySF/simply-plugins-core/blob/main/docs/design/0068-alm-host-issue-links.md):
each ALM provider builds its own link URL from a host. This plugin adds the matching flags and moves
the ALM flags of all three commands into one shared module, `src/common/notify/flags.ts`, with
messages in `messages/simply.cicd.notify.md`.

## Behavior

| Flag                 | Env                            | Notes                                                                                             |
| -------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------- |
| `--alm-provider`     | `SIMPLY_CICD_ALM_PROVIDER`     | Unchanged (`jira` default).                                                                       |
| `--alm-host`         | `SIMPLY_CICD_ALM_HOST`         | New. Jira: `https://<host>/browse/<KEY>`.                                                         |
| `--alm-project-path` | `SIMPLY_CICD_ALM_PROJECT_PATH` | New. GitLab Issues only. Defaults to `CI_PROJECT_PATH`, or each happy-soup package's own project. |
| `--alm-project-key`  | `SIMPLY_CICD_ALM_PROJECT_KEY`  | Unchanged.                                                                                        |
| `--alm-base-url`     | `SIMPLY_CICD_ALM_BASE_URL`     | Deprecated. Still wins over `--alm-host`, and prints a deprecation warning.                       |

`--alm-host` falls back to `.sfdevrc.json`'s `alm.host` (`SIMPLY_ALM_HOST`). Full precedence is in
core doc 0068.

## Alternatives considered

- **Remove `--alm-base-url` now.** That would break existing pipelines without a major release. It
  will be removed in the next major instead.
- **Keep the ALM flags duplicated in each command.** All three commands would carry the same three
  new summaries. Sharing them keeps the help text identical.

## Implementation plan

1. `src/common/notify/flags.ts`: `almFlags`, `almOptions(flags)`, `almBaseUrlDeprecationWarning(flags)`.
2. The three notify commands spread `almFlags` and `almOptions(flags)` and warn on `--alm-base-url`.
3. Move the ALM keys out of the per-command `messages/simply.cicd.notify.*.md` files into
   `messages/simply.cicd.notify.md`.
4. Bump `@simplysf/simply-cicd-core` to the release that ships core doc 0068.

## Testing

`test/commands/simply/cicd/notify/project.test.ts` covers mapping `--alm-host` and
`--alm-project-path` onto the options, and the `--alm-base-url` deprecation warning. URL building
and precedence are tested in `simply-cicd-core`.

## Open questions

None.
