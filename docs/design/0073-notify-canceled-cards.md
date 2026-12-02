# 0073 — Canceled cards for the notify commands

**Status:** Implemented (core: SimplySF/simply-plugins-core#323, `@simplysf/simply-cicd-core` 0.20.0)
**Package:** `packages/simply-cicd` (CLI); `packages/simply-cicd-core` (library, in
`simply-plugins-core`, designed in its [0070](https://github.com/SimplySF/simply-plugins-core/blob/main/docs/design/0070-notify-canceled-cards.md),
SimplySF/simply-plugins-core#323)
**Date:** 2026-12-02

## Problem

`sf simply cicd notify happy-soup --after-script --ci-job-status canceled` posted the green success
card: the library treated every status but `failed` as a success, and looked up the upgraded
packages' stories as if the deploy had gone through. `notify build` and `notify project` posted
nothing for a canceled job, so the channel couldn't tell a canceled run from a missing notification.

## Decision

The fix is in `simply-cicd-core` (core 0070). This repo bumps `@simplysf/simply-cicd-core` and
documents the new behavior: the three commands' descriptions and `--ci-job-status` help, their
README and site reference, and the Teams notifications guide.

Decided by the user on 2026-12-02: a canceled job gets a canceled card in all three commands.

## Behavior

| `--ci-job-status` | `notify build`               | `notify project --after-script`  | `notify happy-soup --after-script` |
| ----------------- | ---------------------------- | -------------------------------- | ---------------------------------- |
| `success`         | package version card, if any | success card on post-destructive | success card                       |
| `failed`          | failure card                 | failure card                     | failure card                       |
| `canceled`        | **canceled card** (was none) | **canceled card** (was none)     | **canceled card** (was success)    |
| anything else     | nothing                      | nothing                          | **nothing** (was success)          |
| not passed        | nothing                      | nothing                          | success card (unchanged)           |

The status is matched without regard to case, and GitHub Actions' `failure` and `cancelled` count
as `failed` and `canceled`. Core 0070 records why an unset status still counts as success for
happy-soup: GitLab only sets `CI_JOB_STATUS` in `after_script`.

No flags change. `--ci-job-status` keeps its `SIMPLY_CICD_CI_JOB_STATUS` variable.

## Alternatives considered

See core 0070: sending nothing for a canceled job, treating an unset happy-soup status as unknown,
reusing the failure card, and normalizing in the plugin instead of the library.

## Implementation plan

1. Bump `@simplysf/simply-cicd-core` to the release with core #323.
2. `messages/simply.cicd.notify.{build,happy-soup,project}.md`: the card lists and the
   `--ci-job-status` summary.
3. Regenerate the `simply-cicd` README and the site's CI/CD notify reference.
4. `site/.../cicd/guides/teams-notifications.md`: a "Canceled jobs" section, including `when: always`
   for the final job of a `--notify-on-completion` pipeline.

## Testing

The card choice is the library's, and core #323 tests it for every status. The command tests here
pass options through unchanged, so they need no new cases.

## Open questions

None here; see core 0070.
