# 0071 — Notify commands read `alm.provider` from `.sfdevrc.json`

**Status:** In progress
**Package:** `packages/simply-cicd`
**Date:** 2026-12-01

## Problem

`--alm-provider` on `notify build`, `notify project`, and `notify happy-soup` had a hard `jira`
default. A parsed flag is never `undefined`, so `alm.provider` in `.sfdevrc.json` and
`SIMPLY_ALM_PROVIDER` were never read. A GitLab Issues project had to pass
`--alm-provider gitlab-issues` on every notify job, even though every other `alm` field
(`host`, `projectKeys`) already comes from the shared config (0070, and simply-plugins-core 0068 and
0059).

## Decision

Drop the flag's default and resolve the provider in the shared `src/common/notify/flags.ts`:
`--alm-provider` (`SIMPLY_CICD_ALM_PROVIDER`) > `alm.provider` (`SIMPLY_ALM_PROVIDER` or the file) >
`jira`. This is the precedence `resolveAlmProviderKind` in `@simplysf/simply-core` documents. The
resolved value is always passed to `simply-cicd-core`, so no core change is needed.

## Behavior

| Source                                        | Wins when                |
| --------------------------------------------- | ------------------------ |
| `--alm-provider` / `SIMPLY_CICD_ALM_PROVIDER` | set                      |
| `SIMPLY_ALM_PROVIDER`, then `.sfdevrc.json`   | the flag is unset        |
| `jira`                                        | neither names a provider |

If `.sfdevrc.json` is malformed or a `SIMPLY_*` variable is invalid, the command prints a warning
naming the error and uses `jira`. A notification shouldn't be what fails a pipeline.
`simply-cicd-core` reads the same file for project keys and link hosts, and it already logs and
continues on that error.

The config is read only when a notification is actually built. A disabled command (`--enabled`
unset) still returns before touching it.

**Compatibility:** pipelines that pass `--alm-provider` or `SIMPLY_CICD_ALM_PROVIDER` are unaffected.
A repository whose `.sfdevrc.json` says `"provider": "gitlab-issues"` but that relied on the old
`jira` default now gets GitLab Issues, which is what that file says.

## Alternatives considered

- **Resolve it in `simply-cicd-core`** (`options.almProvider ?? config.alm?.provider`). This would
  cover direct library consumers too, but it needs a core release, and the plugin already has to pass
  a value. It can still be done later without changing this plugin's behavior.
- **Fail the command on a malformed config.** That's consistent with the deploy commands, but a broken
  `.sfdevrc.json` would then take down every notify job, and the stories lookup in core already
  tolerates the same error.

## Implementation plan

1. `src/common/notify/flags.ts`: remove `default: 'jira'`; add `resolveAlmProvider(explicit, { loadConfig, warn })`;
   `almOptions(flags, options)` resolves through it.
2. The three commands pass `{ warn: (message) => this.warn(message) }`.
3. `messages/simply.cicd.notify.md`: the provider summary names its fallbacks; a new
   `warning.almConfigUnreadable`.
4. The Teams notifications guide, the README, and the docs-site notify reference.

## Testing

- `test/common/notify/flags.test.ts`: flag over config, config over default, the `jira` default, and
  warn-and-default on a malformed config.
- `notify project` command tests: `SIMPLY_ALM_PROVIDER` is used when the flag is unset, and the flag
  overrides it.

## Open questions

None.
