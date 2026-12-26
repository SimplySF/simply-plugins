# 0081 — `pre-install` stage and post-install scripts for `simply cicd deploy`

**Status:** In progress (needs `simply-cicd-core` with
[SimplySF/simply-plugins-core#378](https://github.com/SimplySF/simply-plugins-core/pull/378))
**Package:** `packages/simply-cicd`; the logic is in `simply-cicd-core` and `simply-package-core`, designed
in their [0086](https://github.com/SimplySF/simply-plugins-core/blob/main/docs/design/0086-pre-install-and-post-install.md)
**Date:** 2026-12-26

## Problem

A deployment pipeline has nowhere to run work before packages install, or straight after one package
installs and before the next. The first is needed to deploy metadata early, or to release it from the
package that owns it. The second is needed because second-generation unlocked packages can't have
post-install scripts.

## Decision

Add `pre-install` as a stage command, and run post-install scripts inside the existing
`install-packaged` commands. Core 0086 has the rules for when a script runs and what was rejected. This doc covers only the commands.

## Behavior

**New commands:** `simply cicd deploy project pre-install` and `simply cicd deploy happy-soup pre-install`.
They run `bin/preInstall.sh` and take the same flags as `pre-destructive`.

**New flags on both `install-packaged` commands:**

| Flag                      | Default               | Meaning                                        |
| ------------------------- | --------------------- | ---------------------------------------------- |
| `--test-level`, `--tests` | `RunLocalTests`, none | Passed to the scripts, as the other stages do. |

The scripts run on every deployment, also for packages that are already installed, so a plain retry repeats
a failed one and needs no flag or CI setup.

**New flags on happy-soup `install-packaged` only:** `--source-branch-name`, `--deploy-config-file` and
`--ci-job-token`. All three are optional, because existing pipelines don't pass them. Without a config it
installs as before and warns that no post-install scripts will run. The token is required only when a
repository has to be cloned.

`--test-suite` is left out: stage scripts never receive it.

## Alternatives considered

- **A `post-install` command.** It could only run after the last package, since one job installs them all.
- **Requiring `--ci-job-token` on happy-soup `install-packaged`**, like the other stages. That would break
  every existing happy-soup pipeline.

## Testing

Command tests cover the flags reaching `deployProject` and `deployHappySoup`, and happy-soup working with no
new flags. The behavior is tested in `simply-cicd-core`.
