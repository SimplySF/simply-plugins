---
title: The bin/*.sh stage script contract
description: Exactly how simply-cicd invokes bin/preDestructive.sh, bin/preInstall.sh, bin/postInstall.sh, bin/unpackagedDeploy.sh, bin/postDestructive.sh, and bin/postDeploy.sh — arguments, working directory, and environment.
sidebar:
  order: 3
---

[Deploy pipeline stages](/cicd/concepts/deploy-pipeline-stages/) explains that `pre-destructive`, `pre-install`, `deploy-unpackaged`, `post-destructive`, and `post-deploy` each run a matching `bin/*.sh` script if one exists in the repo. This page is the contract those scripts are written against: the arguments they receive, the directory they run in, and what `simply-cicd` does to the repo before invoking them. None of this is written down anywhere else, so read it before writing your first script.

## The scripts

| Stage                                  | Script                    |
| -------------------------------------- | ------------------------- |
| `pre-destructive`                      | `bin/preDestructive.sh`   |
| `pre-install`                          | `bin/preInstall.sh`       |
| `install-packaged`, after each package | `bin/postInstall.sh`      |
| `deploy-unpackaged`                    | `bin/unpackagedDeploy.sh` |
| `post-destructive`                     | `bin/postDestructive.sh`  |
| `post-deploy`                          | `bin/postDeploy.sh`       |

`bin/preInstall.sh` and `bin/postInstall.sh` are not a per-package pair: every `preInstall.sh` runs in the `pre-install` stage, before any package installs. Both run on every deployment, whether or not a package changes.

Each is optional — a stage with no matching script for a given repo is a no-op for that repo. `install-packaged` itself is handled by the CLI; `bin/postInstall.sh` runs inside it, under the rules in [Post-install scripts](#post-install-scripts).

## Before the script runs

For every deployment, `simply-cicd`:

1. **Installs Salesforce CLI plugins.** Before the stage starts, and again for each cloned repo, it makes sure `@simplysf/simply` plus every plugin listed in the repo's `.sfdevrc` file's `deploymentPlugins` array is installed (`sf plugins install`), skipping any that already are. `sfdmu` and `@simplysf/simply` are pre-approved as unsigned publishers so the install never prompts. A failed plugin install fails the stage.

Then, for every deployment that has a matching script:

2. **Installs npm dependencies.** If `package.json` exists at the repo root, it runs `npm install --omit=dev` (with `HUSKY_SKIP_INSTALL=1` set) so the script can rely on local `node_modules`. A missing `package.json`, or a failed install, is silently skipped either way — the script still runs.
3. **Fixes permissions.** It best-effort `chmod`s whichever of `logs/`, `data/`, `bin/`, and `scripts/` exist in the repo (`bin/` gets `+rx`, the other three `+rw`), so a repo doesn't need to pre-set permissions in git. A failed `chmod` only logs a warning — on a Linux/macOS runner this can leave a script non-executable, so commit `bin/*.sh` with the executable bit set as a safety net rather than relying on this step alone.

## Invocation

```sh
./bin/<script>.sh --target-org <alias> --test-level <level> [--tests <tests>]
```

- **`--target-org`** — the value passed to the stage command's `--target-org` flag, or the alias or username of your default org if none was given.
- **`--test-level`** — the deployment's own `testLevel` (an optional per-entry override in `deploy.json`'s `deployments[]`; see [Project vs. Happy Soup](/cicd/concepts/happy-soup-vs-project/)), falling back to the stage command's `--test-level` flag, falling back to `RunLocalTests`.
- **`--tests`** — only appended when a value resolves, from the deployment's own `tests` or the stage command's `--tests` flag; omitted entirely otherwise.

The script is invoked directly, not through a shell — its first line needs its own shebang (`#!/usr/bin/env bash` or equivalent), and it needs to be executable.

## Working directory, output, and exit code

- **Working directory** is the repository root: for a `project` pipeline's implicit `local` deployment, that's the CI job's own checkout; for a `deployments[]` entry, that's the fresh clone `simply-cicd` just made for it.
- **stdout/stderr** stream straight through to the CI job's own log — nothing is captured, buffered, or filtered.
- **Environment** is inherited in full from the CI job's process. Every `SIMPLY_CICD_*` variable and CI-native variable (`CI_COMMIT_SHA`, etc.) visible to the `sf simply cicd` process is visible to the script too, with no extra plumbing required.
- **Exit code** determines success or failure: a non-zero exit fails that deployment's job for that stage, which is what `DEPLOY_PROGRESS.json` then records as the point to resume from on retry (see [Deploy pipeline stages](/cicd/concepts/deploy-pipeline-stages/)). Post-install scripts aren't recorded there; see [Retrying a failed script](#retrying-a-failed-script).

## Pre-install scripts

`bin/preInstall.sh` is for work that has to happen before any package installs. One use is moving metadata between packages: release it from the package that owns it, so that another package can take it over in `install-packaged`.

```bash
#!/usr/bin/env bash
set -euo pipefail
# Called as: ./bin/preInstall.sh --target-org <alias> --test-level <level>
sf simply package component remove --target-org "$2" --package "Old Package" \
  --manifest manifest/release.xml --no-prompt
```

A `project` pipeline runs its own `bin/preInstall.sh` with no config entry. For any other repository, set `preInstall` to `true` on its entry in the deploy config.

The stage runs on every deployment, so the script must be safe to repeat. [`package component remove`](/plugins/simply-package/#sf-simply-package-component-remove) is, for components that have already left the package. It fails if the package isn't installed or a component doesn't exist in the org, so check for those first if you also deploy to new orgs.

## Post-install scripts

Second-generation unlocked packages can't have a post-install script of their own. `bin/postInstall.sh` fills that gap: `install-packaged` runs it right after the package and before the next one. Use it for configuration the package needs straight away, such as a named credential.

The script lives in the package's repository. Turn it on in the deploy config, on the entry named after the package's dependency in `sfdx-project.json` (`core` matches `core` and `core@2.20.2-4`):

```json
{
  "deployments": [{ "name": "core", "slug": "org/core", "postInstall": true }]
}
```

`simply-cicd` clones the repository at the version being installed, or at `ref` if the entry sets one, before it installs anything. An entry that matches no dependency fails the stage. `validate` catches it too, when it has a rules file (`--deploy-rules-file`; `deploy happy-soup validate` has a default). In a happy-soup pipeline, `install-packaged` needs `--source-branch-name` or `--deploy-config-file` to find the config, and `--ci-job-token` to clone. A `project` pipeline also runs its own `bin/postInstall.sh` after it installs the project's own package, with no entry needed.

For example, to deploy named credentials kept in the package's repository, outside the package:

```bash
#!/usr/bin/env bash
set -euo pipefail
# Called as: ./bin/postInstall.sh --target-org <alias> --test-level <level>
sf project deploy start --target-org "$2" --source-dir post-install/namedCredentials
```

The script runs on every deployment, also when its package was already installed, so write it to be safe to repeat. It doesn't run when its package fails to install or is still installing; the stage stops there instead.

### Retrying a failed script

If a script fails, the stage stops before the next package. Retry the job: it skips the packages that are already installed, runs the script again from the top, and then carries on with the next package. Scripts that succeeded the first time run again too.

If the script itself is wrong, release a new package version, or point the entry's `ref` at a branch or tag with the fix.
