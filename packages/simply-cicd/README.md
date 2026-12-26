# @simplysf/simply-cicd

[![NPM](https://img.shields.io/npm/v/@simplysf/simply-cicd?label=@simplysf/simply-cicd)](https://npmjs.com/@simplysf/simply-cicd) [![Downloads/week](https://img.shields.io/npm/dw/@simplysf/simply-cicd.svg)](https://npmjs.com/@simplysf/simply-cicd) [![License: Apache-2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt)

## Install

```bash
sf plugins install @simplysf/simply-cicd
```

## Issues

Please report any issues at https://github.com/SimplySF/simply-plugins/issues

## Contributing

This package is part of the [`@simplysf/simply`](https://github.com/SimplySF/simply-plugins) monorepo. See the repo's [CONTRIBUTING.md](https://github.com/SimplySF/simply-plugins/blob/main/CONTRIBUTING.md) for the repo structure, how to set up and build the project, our commit conventions, and how to submit a pull request. Please also read our [Code of Conduct](https://github.com/SimplySF/simply-plugins/blob/main/CODE_OF_CONDUCT.md).

## Commands

<!-- commands -->

- [`sf simply cicd build check-permission-sets`](#sf-simply-cicd-build-check-permission-sets)
- [`sf simply cicd build cleanup-scratch-orgs`](#sf-simply-cicd-build-cleanup-scratch-orgs)
- [`sf simply cicd build create-fallback-tag`](#sf-simply-cicd-build-create-fallback-tag)
- [`sf simply cicd build create-package-version`](#sf-simply-cicd-build-create-package-version)
- [`sf simply cicd build create-scratch`](#sf-simply-cicd-build-create-scratch)
- [`sf simply cicd build delete-scratch`](#sf-simply-cicd-build-delete-scratch)
- [`sf simply cicd build determine-package-changes`](#sf-simply-cicd-build-determine-package-changes)
- [`sf simply cicd build generate-flexipage-diff`](#sf-simply-cicd-build-generate-flexipage-diff)
- [`sf simply cicd build generate-flow-diff`](#sf-simply-cicd-build-generate-flow-diff)
- [`sf simply cicd build install-dependencies`](#sf-simply-cicd-build-install-dependencies)
- [`sf simply cicd build lwc-jest`](#sf-simply-cicd-build-lwc-jest)
- [`sf simply cicd build publish-utam-page-objects`](#sf-simply-cicd-build-publish-utam-page-objects)
- [`sf simply cicd build push-scratch`](#sf-simply-cicd-build-push-scratch)
- [`sf simply cicd build test-scratch`](#sf-simply-cicd-build-test-scratch)
- [`sf simply cicd deploy happy-soup deploy-unpackaged`](#sf-simply-cicd-deploy-happy-soup-deploy-unpackaged)
- [`sf simply cicd deploy happy-soup deployment-close-out`](#sf-simply-cicd-deploy-happy-soup-deployment-close-out)
- [`sf simply cicd deploy happy-soup install-packaged`](#sf-simply-cicd-deploy-happy-soup-install-packaged)
- [`sf simply cicd deploy happy-soup merge-release`](#sf-simply-cicd-deploy-happy-soup-merge-release)
- [`sf simply cicd deploy happy-soup post-deploy`](#sf-simply-cicd-deploy-happy-soup-post-deploy)
- [`sf simply cicd deploy happy-soup post-destructive`](#sf-simply-cicd-deploy-happy-soup-post-destructive)
- [`sf simply cicd deploy happy-soup pre-destructive`](#sf-simply-cicd-deploy-happy-soup-pre-destructive)
- [`sf simply cicd deploy happy-soup pre-install`](#sf-simply-cicd-deploy-happy-soup-pre-install)
- [`sf simply cicd deploy happy-soup tag-deployment`](#sf-simply-cicd-deploy-happy-soup-tag-deployment)
- [`sf simply cicd deploy happy-soup validate`](#sf-simply-cicd-deploy-happy-soup-validate)
- [`sf simply cicd deploy project deploy-unpackaged`](#sf-simply-cicd-deploy-project-deploy-unpackaged)
- [`sf simply cicd deploy project install-packaged`](#sf-simply-cicd-deploy-project-install-packaged)
- [`sf simply cicd deploy project post-deploy`](#sf-simply-cicd-deploy-project-post-deploy)
- [`sf simply cicd deploy project post-destructive`](#sf-simply-cicd-deploy-project-post-destructive)
- [`sf simply cicd deploy project pre-destructive`](#sf-simply-cicd-deploy-project-pre-destructive)
- [`sf simply cicd deploy project pre-install`](#sf-simply-cicd-deploy-project-pre-install)
- [`sf simply cicd deploy project run-apex-tests`](#sf-simply-cicd-deploy-project-run-apex-tests)
- [`sf simply cicd deploy project validate`](#sf-simply-cicd-deploy-project-validate)
- [`sf simply cicd deploy validate`](#sf-simply-cicd-deploy-validate)
- [`sf simply cicd happy-soup release create`](#sf-simply-cicd-happy-soup-release-create)
- [`sf simply cicd happy-soup release stage`](#sf-simply-cicd-happy-soup-release-stage)
- [`sf simply cicd happy-soup sync-branches`](#sf-simply-cicd-happy-soup-sync-branches)
- [`sf simply cicd notify build`](#sf-simply-cicd-notify-build)
- [`sf simply cicd notify happy-soup`](#sf-simply-cicd-notify-happy-soup)
- [`sf simply cicd notify project`](#sf-simply-cicd-notify-project)
- [`sf simply cicd notify teams`](#sf-simply-cicd-notify-teams)
- [`sf simply cicd sfdx-dependabot`](#sf-simply-cicd-sfdx-dependabot)

## `sf simply cicd build check-permission-sets`

Fail the pipeline when any generated permission set in the repo has drifted from its source metadata.

```
USAGE
  $ sf simply cicd build check-permission-sets [--json] [--flags-dir <value>] [--debug] [--disabled]

FLAGS
  --debug     [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled  [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of running it.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Fail the pipeline when any generated permission set in the repo has drifted from its source metadata.

  Finds every permission set build file in the repo, meaning every file whose name ends in `.psbuild.json`, each of
  which defines one permission set (see `sf simply permissions build`). It checks each of those permission sets the same
  way `sf simply permissions build --check` does. Nothing is written. Files are found by walking the directory tree from
  the current directory, skipping `node_modules`, `.git`, `.sf`, and `.sfdx`, so `find . -name '*.psbuild.json'` lists
  what will be checked. Relative paths in a permission set build file resolve against the current directory, so run this
  from the repo root.

  Every file is loaded and validated before any permission set is checked: a `.psbuild.json` file that fails validation,
  one in the old `permissionSets` list format, or two files that define the same permission set name fail the command
  immediately. Every permission set is then checked before the command fails, so one run lists every permission set that
  has drifted or is missing, with the file that defines it and the command that regenerates them. A repo with no
  `.psbuild.json` files is skipped with exit code 0, so the job is safe to include in a shared pipeline template.
  Formatting differences, such as indentation, line endings, or comments, don't count as drift.

EXAMPLES
  $ sf simply cicd build check-permission-sets
```

_See code: [lib/commands/simply/cicd/build/check-permission-sets.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/check-permission-sets.js)_

## `sf simply cicd build cleanup-scratch-orgs`

Delete scratch orgs older than 3 hours from every configured Dev Hub.

```
USAGE
  $ sf simply cicd build cleanup-scratch-orgs --dev-hub <value>... [--json] [--flags-dir <value>] [--debug] [--disabled]

FLAGS
  --debug               [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --dev-hub=<value>...  (required) Alias of a Dev Hub. Must already be authenticated. Repeat this flag for each Dev Hub
                        to try, in order.
  --disabled            [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of running it.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete scratch orgs older than 3 hours from every configured Dev Hub.

  For each Dev Hub, queries `ActiveScratchOrg` records created more than 3 hours ago and bulk-deletes them. Useful for
  keeping a shared Dev Hub's scratch org allotment from being exhausted by abandoned CI runs. Every `--dev-hub` alias
  must already be authenticated.

EXAMPLES
  $ sf simply cicd build cleanup-scratch-orgs --dev-hub my-devhub
```

_See code: [lib/commands/simply/cicd/build/cleanup-scratch-orgs.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/cleanup-scratch-orgs.js)_

## `sf simply cicd build create-fallback-tag`

Create a fallback git tag carrying forward the previous package version's ID, for builds that didn't produce a new package version.

```
USAGE
  $ sf simply cicd build create-fallback-tag --ci-commit-ref-name <value> --ci-pipeline-id <value> --ci-project-path <value>
    --project-access-token <value> [--json] [--flags-dir <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]
    [--debug] [--disabled] [--last-tag <value>] [--out <value>]

FLAGS
  --ci-commit-ref-name=<value>    (required) [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] Git branch or ref name being built.
  --ci-pipeline-id=<value>        (required) [env: SIMPLY_CICD_CI_PIPELINE_ID] CI pipeline ID, used to name the
                                  temporary authenticated git remote.
  --ci-project-path=<value>       (required) [env: SIMPLY_CICD_CI_PROJECT_PATH] CI project's git path (e.g.
                                  group/project), used to build the authenticated git remote URL.
  --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled                      [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                  running it.
  --last-tag=<value>              Manually specify the last tag to increment, instead of resolving it from git.
  --out=<value>                   [default: subscriberPackageVersionId.env] Output dotenv file path.
  --project-access-token=<value>  (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] Access token used to authenticate
                                  git remote operations (tagging, pushing).
  --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] Hostname of the VCS instance hosting this project.
  --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The VCS platform hosting this
                                  project.
                                  <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a fallback git tag carrying forward the previous package version's ID, for builds that didn't produce a new
  package version.

  Resolves the last tag to increment (either `--last-tag`, or the closest reachable tag matching the project's version
  prefix), extracts its annotated `04t` package version ID, and creates/pushes a new tag with an incremented numeric
  suffix (e.g. `v1.2.3.4` -> `v1.2.3.4-1` -> `v1.2.3.4-2`) annotated with that same package ID. Tags are matched and
  parsed in `SIMPLY_CICD_VERSION_TAG_FORMAT` or the project's `plugins.simply.versionTagFormat`, so only a counter after
  the formatted version is incremented — with `v{MAJOR}.{MINOR}.{PATCH}-{BUILD}`, `v1.2.3-4` becomes `v1.2.3-4-1`, never
  `v1.2.3-5`. Soft no-ops (does not error) when no last tag, or no valid package ID within it, can be found — a build
  with nothing to fall back to just has nothing to do here.

  Also soft no-ops when HEAD already carries a tag matching the version prefix, e.g. because `build
  create-package-version` just created and tagged a real package version earlier in the same job. This also keeps a
  retried job from adding a second fallback tag to the same commit.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=TRUE` (or the deprecated `PACKAGE_CHANGED=TRUE`) is set in the
  environment (see `build determine-package-changes`) — a real package version will be created instead.

EXAMPLES
  $ sf simply cicd build create-fallback-tag --ci-commit-ref-name main --ci-project-path group/project --project-access-token glpat-... --ci-pipeline-id 123
```

_See code: [lib/commands/simply/cicd/build/create-fallback-tag.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/create-fallback-tag.js)_

## `sf simply cicd build create-package-version`

Create a new package version, verify minimum code coverage, and create/push a version-tracking git tag.

```
USAGE
  $ sf simply cicd build create-package-version --ci-commit-ref-name <value> --ci-pipeline-id <value> --ci-project-path <value>
    --project-access-token <value> --ci-commit-sha <value> --ci-pipeline-url <value> -v <value> [--json] [--flags-dir
    <value>] [--vcs-host <value>] [--vcs-provider github|gitlab] [--debug] [--disabled] [--ci-pipeline-source <value>]
    [--always-create-package] [--code-coverage-minimum <value>] [--package-release-branch-prefix <value>]

FLAGS
  -v, --target-dev-hub=<value>                 (required) [env: SIMPLY_CICD_TARGET_DEV_HUB] Alias or username of the Dev
                                               Hub used for packaging operations like package version creation. Must
                                               already be authenticated.
      --always-create-package                  Create a package version even when this isn't a release-branch build.
      --ci-commit-ref-name=<value>             (required) [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] Git branch or ref name
                                               being built.
      --ci-commit-sha=<value>                  (required) [env: SIMPLY_CICD_CI_COMMIT_SHA] Commit SHA to tag as the
                                               package version's source.
      --ci-pipeline-id=<value>                 (required) [env: SIMPLY_CICD_CI_PIPELINE_ID] CI pipeline ID, used to name
                                               the temporary authenticated git remote.
      --ci-pipeline-source=<value>             [env: SIMPLY_CICD_CI_PIPELINE_SOURCE] Source trigger of the CI pipeline
                                               (e.g. merge_request_event). When set to merge_request_event, package
                                               creation is skipped.
      --ci-pipeline-url=<value>                (required) [env: SIMPLY_CICD_CI_PIPELINE_URL] URL of the CI pipeline,
                                               used as the package version's description.
      --ci-project-path=<value>                (required) [env: SIMPLY_CICD_CI_PROJECT_PATH] CI project's git path (e.g.
                                               group/project), used to build the authenticated git remote URL.
      --code-coverage-minimum=<value>          [default: 75] Minimum Apex code coverage percentage required for the new
                                               package version.
      --debug                                  [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --disabled                               [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning
                                               instead of running it.
      --package-release-branch-prefix=<value>  Prefix identifying release branches. Determines whether this build
                                               creates a package version and how the resulting git tag is named.
      --project-access-token=<value>           (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] Access token used to
                                               authenticate git remote operations (tagging, pushing).
      --vcs-host=<value>                       [env: SIMPLY_CICD_VCS_HOST] Hostname of the VCS instance hosting this
                                               project.
      --vcs-provider=<option>                  [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The VCS platform hosting
                                               this project.
                                               <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a new package version, verify minimum code coverage, and create/push a version-tracking git tag.

  Skips entirely (without error) when the pipeline was triggered by a merge request, or when this isn't a release-branch
  build and `--always-create-package` wasn't passed. Otherwise, creates a new version of the default package directory's
  package, polls until creation finishes, verifies the resulting version's Apex code coverage meets
  `--code-coverage-minimum` (or the project's own `plugins.simply.coverageRequirement.minimumCoverageRequired`, if
  declared in `sfdx-project.json`), and creates/pushes a git tag annotated with the new package version's `04t` ID.

  The tag is `v<major>.<minor>.<patch>.<build>` by default. A project can choose its own shape with a
  `plugins.simply.versionTagFormat` template in `sfdx-project.json`, or the `SIMPLY_CICD_VERSION_TAG_FORMAT` environment
  variable (which overrides it) — e.g. `{MAJOR}.{MINOR}.{PATCH}+{BUILD}` tags `1.2.3.4` as `1.2.3+4`. Each of `{MAJOR}`,
  `{MINOR}`, `{PATCH}`, and `{BUILD}` must appear exactly once, and the format is validated before any package version
  is created. Unless this is a release-branch build, the package directory's `branch` attribute or the CI ref is
  appended as `-<suffix>` after the formatted version.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`).

EXAMPLES
  $ sf simply cicd build create-package-version --ci-commit-ref-name main --ci-commit-sha a1b2c3d --ci-pipeline-id 123 --ci-pipeline-url https://gitlab.example.com/pipelines/123 --ci-project-path group/project --project-access-token glpat-... --target-dev-hub my-packaging-devhub
```

_See code: [lib/commands/simply/cicd/build/create-package-version.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/create-package-version.js)_

## `sf simply cicd build create-scratch`

Create a scratch org, trying each configured Dev Hub in order.

```
USAGE
  $ sf simply cicd build create-scratch --dev-hub <value>... [--json] [--flags-dir <value>] [--debug] [--disabled]
    [--scratch-definition-file <value>] [--scratch-duration-days <value>]

FLAGS
  --debug                            [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --dev-hub=<value>...               (required) Alias of a Dev Hub. Must already be authenticated. Repeat this flag for
                                     each Dev Hub to try, in order.
  --disabled                         [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                     running it.
  --scratch-definition-file=<value>  Definition file used to create the scratch org, if not specified in
                                     sfdx-project.json.
  --scratch-duration-days=<value>    [default: 1] Duration of the scratch org in days.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Create a scratch org, trying each configured Dev Hub in order.

  Reads the default package directory's `definitionFile` from `sfdx-project.json` (falling back to
  `--scratch-definition-file`), and attempts creation against each `--dev-hub` alias in order (each must already be
  authenticated). A Dev Hub is skipped in favor of the next one when it has no scratch org signups left today
  (`DailyScratchOrgs`) or is already at its limit of active scratch orgs (`ActiveScratchOrgs`); a Dev Hub that hits
  either limit during the signup is also skipped. Writes the resulting org's auth fields to `SCRATCH_ORG_INFO.json` for
  later build steps, best-effort sets a default `CountryCode`, and assigns any permission sets/licenses declared under
  the default package directory's `packageMetadataAccess`.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`).

EXAMPLES
  $ sf simply cicd build create-scratch --dev-hub my-devhub
```

_See code: [lib/commands/simply/cicd/build/create-scratch.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/create-scratch.js)_

## `sf simply cicd build delete-scratch`

Delete the scratch org created by `build create-scratch`.

```
USAGE
  $ sf simply cicd build delete-scratch --dev-hub <value> [--json] [--flags-dir <value>] [--jwt-key-file <value>] [--debug]
    [--disabled]

FLAGS
  --debug                 [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --dev-hub=<value>       (required) Alias of a Dev Hub. Must already be authenticated. Repeat this flag for each Dev
                          Hub to try, in order.
  --disabled              [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of running it.
  --jwt-key-file=<value>  [env: SIMPLY_CICD_JWT_KEY_FILE] Path to the JWT private key file used to re-authenticate the
                          scratch org (or its Dev Hub) when it was JWT-authenticated. Not needed when the Dev Hub was
                          authenticated via web login or an SFDX auth URL — the scratch org's own refresh token is used
                          instead.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Delete the scratch org created by `build create-scratch`.

  Reads `SCRATCH_ORG_INFO.json` (written by `build create-scratch`) to confirm `--dev-hub` is the Dev Hub that owns the
  scratch org, re-authenticates to it and the scratch org as needed, and deletes it. Deletion failures are logged rather
  than thrown, since a scratch org left behind after a failed deletion just needs manual cleanup and shouldn't fail an
  otherwise-successful pipeline run.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`).

EXAMPLES
  $ sf simply cicd build delete-scratch --dev-hub my-devhub
```

_See code: [lib/commands/simply/cicd/build/delete-scratch.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/delete-scratch.js)_

## `sf simply cicd build determine-package-changes`

Determine if any package-relevant files have changed since the last release tag.

```
USAGE
  $ sf simply cicd build determine-package-changes [--json] [--flags-dir <value>] [--debug] [--disabled] [--out <value>]

FLAGS
  --debug        [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled     [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of running it.
  --out=<value>  [default: changes.env] Output dotenv file path.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Determine if any package-relevant files have changed since the last release tag.

  Reads the default package directory from `sfdx-project.json`, finds the closest reachable git tag for its
  `major.minor.patch` (in `SIMPLY_CICD_VERSION_TAG_FORMAT` or the project's `plugins.simply.versionTagFormat`,
  `v<major>.<minor>.<patch>.*` by default), and diffs that tag against `HEAD` for the package directory and
  `sfdx-project.json` itself. Writes `SIMPLY_CICD_PACKAGE_CHANGED=TRUE|FALSE` and `SIMPLY_CICD_LAST_TAG=<tag>` to the
  output file, followed by the same values under the deprecated names `PACKAGE_CHANGED` and `LAST_TAG`, which will be
  removed in a future release. Any failure during detection (missing/invalid sfdx-project.json, git errors) defaults to
  `SIMPLY_CICD_PACKAGE_CHANGED=TRUE`, so a build never silently skips work it should have done.

EXAMPLES
  $ sf simply cicd build determine-package-changes --out changes.env
```

_See code: [lib/commands/simply/cicd/build/determine-package-changes.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/determine-package-changes.js)_

## `sf simply cicd build generate-flexipage-diff`

Generate a Flexipage delta between two commits and post the results to the change request.

```
USAGE
  $ sf simply cicd build generate-flexipage-diff --from <value> --to <value> --project-access-token <value> [--json] [--flags-dir <value>]
    [--vcs-host <value>] [--vcs-provider github|gitlab] [--ci-project-id <value>] [--ci-merge-request-iid <value>]
    [--ci-repository <value>] [--ci-pull-request-number <value>] [--ci-run-id <value>] [--ci-server-url <value>]
    [--ci-commit-sha <value>] [--out <value>] [--debug] [--disabled]

FLAGS
  --ci-commit-sha=<value>           [env: SIMPLY_CICD_CI_COMMIT_SHA] Commit SHA to attribute the posted diff to.
  --ci-merge-request-iid=<value>    [env: SIMPLY_CICD_CI_MERGE_REQUEST_IID] GitLab only: internal ID of the merge
                                    request to post the diff to.
  --ci-project-id=<value>           [env: SIMPLY_CICD_CI_PROJECT_ID] GitLab only: numeric CI project ID of the project
                                    to post the diff to.
  --ci-pull-request-number=<value>  [env: SIMPLY_CICD_CI_PULL_REQUEST_NUMBER] GitHub only: number of the pull request to
                                    post the diff to.
  --ci-repository=<value>           [env: SIMPLY_CICD_CI_REPOSITORY] GitHub only: repository to post the diff to, as
                                    owner/repo.
  --ci-run-id=<value>               [env: SIMPLY_CICD_CI_RUN_ID] GitHub only: Actions run ID, used to build links back
                                    to the run's artifacts.
  --ci-server-url=<value>           [env: SIMPLY_CICD_CI_SERVER_URL] GitHub only: server URL, for instances other than
                                    github.com.
  --debug                           [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled                        [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                    running it.
  --from=<value>                    (required) Base commit SHA to diff from.
  --out=<value>                     Output directory or file path for the delta results.
  --project-access-token=<value>    (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] Project access token used to post
                                    the diff results back to the merge request.
  --to=<value>                      (required) Head commit SHA to diff to.
  --vcs-host=<value>                [env: SIMPLY_CICD_VCS_HOST] Hostname of the VCS instance hosting this project.
  --vcs-provider=<option>           [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The VCS platform hosting this
                                    project.
                                    <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Flexipage delta between two commits and post the results to the change request.

  Runs the upstream `flexipage-delta` binary to diff `**/*.flexipage-meta.xml` files between `--from` and `--to`, then
  the reporter binary for the platform `--vcs-provider` selects — `flexipage-delta-gitlab` or `flexipage-delta-github` —
  to post the results back to the merge or pull request. Failures are logged, not thrown — a diff-posting step shouldn't
  fail the build.

EXAMPLES
  $ sf simply cicd build generate-flexipage-diff --ci-project-id 123 --ci-merge-request-iid 45 --from abc123 --to def456 --project-access-token glpat-...

  $ sf simply cicd build generate-flexipage-diff --vcs-provider github --ci-repository my-org/my-repo --ci-pull-request-number 45 --ci-run-id 987 --from abc123 --to def456 --project-access-token ghp-...
```

_See code: [lib/commands/simply/cicd/build/generate-flexipage-diff.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/generate-flexipage-diff.js)_

## `sf simply cicd build generate-flow-diff`

Generate a Flow delta between two commits and post the results to the change request.

```
USAGE
  $ sf simply cicd build generate-flow-diff --from <value> --to <value> --project-access-token <value> [--json] [--flags-dir <value>]
    [--vcs-host <value>] [--vcs-provider github|gitlab] [--ci-project-id <value>] [--ci-merge-request-iid <value>]
    [--ci-repository <value>] [--ci-pull-request-number <value>] [--ci-run-id <value>] [--ci-server-url <value>]
    [--ci-commit-sha <value>] [--out <value>] [--debug] [--disabled]

FLAGS
  --ci-commit-sha=<value>           [env: SIMPLY_CICD_CI_COMMIT_SHA] Commit SHA to attribute the posted diff to.
  --ci-merge-request-iid=<value>    [env: SIMPLY_CICD_CI_MERGE_REQUEST_IID] GitLab only: internal ID of the merge
                                    request to post the diff to.
  --ci-project-id=<value>           [env: SIMPLY_CICD_CI_PROJECT_ID] GitLab only: numeric CI project ID of the project
                                    to post the diff to.
  --ci-pull-request-number=<value>  [env: SIMPLY_CICD_CI_PULL_REQUEST_NUMBER] GitHub only: number of the pull request to
                                    post the diff to.
  --ci-repository=<value>           [env: SIMPLY_CICD_CI_REPOSITORY] GitHub only: repository to post the diff to, as
                                    owner/repo.
  --ci-run-id=<value>               [env: SIMPLY_CICD_CI_RUN_ID] GitHub only: Actions run ID, used to build links back
                                    to the run's artifacts.
  --ci-server-url=<value>           [env: SIMPLY_CICD_CI_SERVER_URL] GitHub only: server URL, for instances other than
                                    github.com.
  --debug                           [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled                        [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                    running it.
  --from=<value>                    (required) Base commit SHA to diff from.
  --out=<value>                     Output directory or file path for the delta results.
  --project-access-token=<value>    (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] Project access token used to post
                                    the diff results back to the merge request.
  --to=<value>                      (required) Head commit SHA to diff to.
  --vcs-host=<value>                [env: SIMPLY_CICD_VCS_HOST] Hostname of the VCS instance hosting this project.
  --vcs-provider=<option>           [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The VCS platform hosting this
                                    project.
                                    <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Generate a Flow delta between two commits and post the results to the change request.

  Runs the upstream `flow-delta` binary to diff `**/*.flow-meta.xml` files between `--from` and `--to`, then the
  reporter binary for the platform `--vcs-provider` selects — `flow-delta-gitlab` or `flow-delta-github` — to post the
  results back to the merge or pull request. Failures are logged, not thrown — a diff-posting step shouldn't fail the
  build.

EXAMPLES
  $ sf simply cicd build generate-flow-diff --ci-project-id 123 --ci-merge-request-iid 45 --from abc123 --to def456 --project-access-token glpat-...

  $ sf simply cicd build generate-flow-diff --vcs-provider github --ci-repository my-org/my-repo --ci-pull-request-number 45 --ci-run-id 987 --from abc123 --to def456 --project-access-token ghp-...
```

_See code: [lib/commands/simply/cicd/build/generate-flow-diff.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/generate-flow-diff.js)_

## `sf simply cicd build install-dependencies`

Install packaged dependencies into the scratch org created by `build create-scratch`.

```
USAGE
  $ sf simply cicd build install-dependencies [--json] [--flags-dir <value>] [--jwt-key-file <value>] [--debug] [--disabled] [--install-type
    All|Delta|Upgrade] [--upgrade-type DeprecateOnly|Mixed|Delete] [--package-retry-attempts <value>...]
    [--retry-attempts <value>] [--retry-backoff <value>]

FLAGS
  --debug                              [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled                           [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                       running it.
  --install-type=<option>              [default: Upgrade] The type of dependency installation to perform.
                                       <options: All|Delta|Upgrade>
  --jwt-key-file=<value>               [env: SIMPLY_CICD_JWT_KEY_FILE] Path to the JWT private key file used to
                                       re-authenticate the scratch org (or its Dev Hub) when it was JWT-authenticated.
                                       Not needed when the Dev Hub was authenticated via web login or an SFDX auth URL —
                                       the scratch org's own refresh token is used instead.
  --package-retry-attempts=<value>...  Number of retry attempts for a specific package, overriding --retry-attempts for
                                       that package only.
  --retry-attempts=<value>             Number of additional attempts to make if a package install fails, before giving
                                       up on that package. Defaults to 0 (no retries). Does not apply when the install
                                       is still In-Progress when polling times out, since retrying could race or
                                       duplicate an install that may still complete server-side. Overridden per-package
                                       by --package-retry-attempts.
  --retry-backoff=<value>              [default: 2] Factor the delay between install retries grows by after each failed
                                       attempt (e.g. 2 doubles the delay each time). Only relevant when a package has
                                       retries enabled via --retry-attempts or --package-retry-attempts. Applies to
                                       every package's retries; there is no per-package override.
  --upgrade-type=<option>              [default: Mixed] Upgrade type for the dependency installs; available only for
                                       unlocked packages.
                                       <options: DeprecateOnly|Mixed|Delete>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Install packaged dependencies into the scratch org created by `build create-scratch`.

  Reads `SCRATCH_ORG_INFO.json` (written by `build create-scratch`), authenticates as that scratch org, and installs its
  packaged dependencies.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`).

EXAMPLES
  $ sf simply cicd build install-dependencies --jwt-key-file ./server.key

FLAG DESCRIPTIONS
  --package-retry-attempts=<value>...

    Number of retry attempts for a specific package, overriding --retry-attempts for that package only.

    Retry attempts for a specific package in the key:value format of SubscriberPackageVersionId:RetryAttempts. You can
    use an alias in place of the SubscriberPackageVersionId. Repeat this flag to set overrides for multiple packages.
    Packages not listed here use --retry-attempts.

  --upgrade-type=DeprecateOnly|Mixed|Delete

    Upgrade type for the dependency installs; available only for unlocked packages.

    For package upgrades, specifies whether to mark all removed components as deprecated (DeprecateOnly), to delete
    removed components that can be safely deleted and deprecate the others (Mixed), or to delete all removed components,
    except for custom objects and custom fields, that don't have dependencies (Delete). The default is Mixed.
    DeprecateOnly and Delete only apply to unlocked package upgrades. Delete is not confirmed first: like every other
    prompt in a pipeline, it is auto-approved.
```

_See code: [lib/commands/simply/cicd/build/install-dependencies.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/install-dependencies.js)_

## `sf simply cicd build lwc-jest`

Install the LWC Jest test libraries and run the project's LWC Jest tests with coverage.

```
USAGE
  $ sf simply cicd build lwc-jest [--json] [--flags-dir <value>] [--debug] [--disabled]
  [--lwc-jest-fail-on-test-failure]

FLAGS
  --debug                          [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled                       [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                   running it.
  --lwc-jest-fail-on-test-failure  [env: SIMPLY_CICD_LWC_JEST_FAIL_ON_TEST_FAILURE] Exit non-zero when the LWC Jest
                                   tests (or their install) fail, failing the pipeline. By default failures are only
                                   logged.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Install the LWC Jest test libraries and run the project's LWC Jest tests with coverage.

  Installs `@salesforce/sfdx-lwc-jest`, `@sa11y/jest`, and `jest-junit`, then runs `sfdx-lwc-jest --coverage --
  --passWithNoTests` with the `jest-junit` reporter added to any reporters the project's own Jest config sets, writing a
  JUnit report to `./test-results/lwc/test-result.xml` for the pipeline to upload as an artifact. By default failures
  are logged, not thrown, so they don't fail the pipeline; pass `--lwc-jest-fail-on-test-failure` to make them exit
  non-zero.

EXAMPLES
  $ sf simply cicd build lwc-jest

  Fail the pipeline when a test fails:

    $ sf simply cicd build lwc-jest --lwc-jest-fail-on-test-failure
```

_See code: [lib/commands/simply/cicd/build/lwc-jest.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/lwc-jest.js)_

## `sf simply cicd build publish-utam-page-objects`

Compile the project's UTAM page objects for a package version and publish them to an npm registry.

```
USAGE
  $ sf simply cicd build publish-utam-page-objects -v <value> [--json] [--flags-dir <value>] [--debug] [--disabled]
    [--subscriber-package-version-id <value>] [--npm-package-name <value>] [--npm-registry <value>] [--npm-access
    public|restricted] [--npm-dist-tag <value>] [--ci-commit-ref-name <value>] [--package-release-branch-prefix <value>]
    [--utam-version <value>] [--dry-run] [--out <value>] [--env-file <value>]

FLAGS
  -v, --target-dev-hub=<value>                 (required) [env: SIMPLY_CICD_TARGET_DEV_HUB] Alias or username of the Dev
                                               Hub that owns the package version. Must already be authenticated.
      --ci-commit-ref-name=<value>             [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] Git branch or ref name being built.
                                               With --package-release-branch-prefix, reproduces the suffix
                                               `create-package-version` put on the git tag, so the npm version mirrors
                                               it.
      --debug                                  [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --disabled                               [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning
                                               instead of running it.
      --dry-run                                Compile and pack the package without publishing it, copying the tarball
                                               into the project directory.
      --env-file=<value>                       [default: subscriberPackageVersionId.env] Dotenv file to read
                                               SIMPLY_CICD_BUILT_SUBSCRIBER_PACKAGE_VERSION_ID from when it isn't passed
                                               as a flag or set in the environment.
      --npm-access=<option>                    [env: SIMPLY_CICD_NPM_ACCESS] Passed through to npm publish --access.
                                               Needed on npmjs.com to publish a scoped package publicly.
                                               <options: public|restricted>
      --npm-dist-tag=<value>                   Dist-tag to publish under, overriding the one derived from the git tag's
                                               suffix.
      --npm-package-name=<value>               [env: SIMPLY_CICD_NPM_PACKAGE_NAME] npm package name to publish the page
                                               objects under. Required unless `plugins.simply.utam.packageName` is set
                                               in sfdx-project.json; the flag wins when both are present.
      --npm-registry=<value>                   [env: SIMPLY_CICD_NPM_REGISTRY] Registry to publish to. Defaults to
                                               whatever npm itself is configured to use. Authenticating to it is the
                                               job's responsibility — see the description.
      --out=<value>                            [default: subscriberPackageVersionId.env] Dotenv file to append the
                                               published package name and version to.
      --package-release-branch-prefix=<value>  Prefix identifying release branches. Determines whether the npm version
                                               and dist-tag carry a branch suffix.
      --subscriber-package-version-id=<value>  Subscriber package version ID (04t) to publish page objects for. Falls
                                               back to SIMPLY_CICD_BUILT_SUBSCRIBER_PACKAGE_VERSION_ID (or the
                                               deprecated SUBSCRIBER_PACKAGE_VERSION_ID) in the environment, then to the
                                               same key in --env-file.
      --utam-version=<value>                   [default: ^3, env: SIMPLY_CICD_UTAM_VERSION] npm version spec of the UTAM
                                               compiler to install and compile with.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Compile the project's UTAM page objects for a package version and publish them to an npm registry.

  Gives every Salesforce Unlocked Package version a matching npm package of compiled UTAM page objects, so a UI-test
  suite can install exactly the page objects that describe the package version it is testing against.

  Runs after `build create-package-version`, whose `04t` it takes as input — from `--subscriber-package-version-id`,
  from `SIMPLY_CICD_BUILT_SUBSCRIBER_PACKAGE_VERSION_ID` (or the deprecated `SUBSCRIBER_PACKAGE_VERSION_ID`) in the
  environment (how a separate job receives that command's dotenv report), or from the dotenv file itself (how a later
  step in the same job sees it). It copies every `**/__utam__/**/*.utam.json` page object and `**/__utam__/**/*.utam.js`
  utility under the default package directory into a staging directory outside the repo, compiles them there with the
  UTAM compiler, and publishes the result: the compiled page objects under `pageObjects/` (`.js`, `.cjs`, `.d.ts`,
  `.d.cts`), the utilities under `utils/`, and the sources under `source/`. When page objects use profiles, the profiles
  config is published as `profiles.config.json`, for a test suite to pass to its UTAM loader as
  `<package>/profiles.config.json`. The compiler writes nothing into the repo; a relative `lint.lintingOutputFile` in
  the project's compiler config is resolved against the working directory.

  The npm version is derived from the Salesforce version number the same way `sfdx-project.json` writes a dependency
  pin: `1.2.3.4` becomes `1.2.3-4`, with the git tag's suffix carried as a second prerelease identifier and as the
  dist-tag, so `1.2.3.4` built from a `beta` package branch is `1.2.3-4.beta` at `beta`, and a release build is
  `1.2.3-4` at `latest`.

  The compiler is installed at run time rather than shipped with this plugin, so nothing is downloaded unless the
  command actually runs.

  Skips (without failing) when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`), when `--disabled` is passed, when no package version ID can
  be found, when the project authors no page objects, or when this exact version is already on the registry — which is
  what makes retrying a job that died after publishing succeed rather than fail on a version conflict. Any other failure
  fails the job, including two page objects (or utilities) with the same file name, which would compile to the same
  output file, and a compile that leaves any page object out: a missing or empty page-object package would silently
  break every UI test pinned to that version.

  On success, appends `SIMPLY_CICD_UTAM_PAGE_OBJECTS_PACKAGE` and `SIMPLY_CICD_UTAM_PAGE_OBJECTS_VERSION` to `--out`
  (plus the deprecated `UTAM_PAGE_OBJECTS_PACKAGE` and `UTAM_PAGE_OBJECTS_VERSION`, which will be removed in a future
  release), so a downstream job can install the package without knowing the mapping rule.

  Registry authentication is not this command's job: set it up before the command runs, in user-level npm config (for
  example `npm config set -- "//<registry host and path>/:_authToken=<token>"`, which writes `~/.npmrc`) or in an
  `.npmrc` that `NPM_CONFIG_USERCONFIG` points at. npm runs from a staging directory outside the repo, so a
  project-level `.npmrc` in the repo is not read.

  Configure the package name, the compiler's type aliases, extra peer dependencies, and a project-owned compiler config
  under `plugins.simply.utam` in `sfdx-project.json`.

EXAMPLES
  Publish page objects for the version this pipeline just created, reading its ID from the dotenv file:

    $ sf simply cicd build publish-utam-page-objects --target-dev-hub my-packaging-devhub

  Publish to a GitLab project registry on a release-branch build:

    $ sf simply cicd build publish-utam-page-objects --target-dev-hub my-packaging-devhub --ci-commit-ref-name \
      release/1.2 --package-release-branch-prefix release/ --npm-registry \
      https://gitlab.example.com/api/v4/projects/42/packages/npm/

  Compile and pack without publishing, to inspect what would be produced:

    $ sf simply cicd build publish-utam-page-objects --target-dev-hub my-packaging-devhub \
      --subscriber-package-version-id 04tXXXXXXXXXXXXXXX --dry-run
```

_See code: [lib/commands/simply/cicd/build/publish-utam-page-objects.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/publish-utam-page-objects.js)_

## `sf simply cicd build push-scratch`

Push source to the scratch org created by `build create-scratch`.

```
USAGE
  $ sf simply cicd build push-scratch [--json] [--flags-dir <value>] [--jwt-key-file <value>] [--debug] [--disabled]
    [--ignore-warnings] [--scratch-org-source-dir <value>]

FLAGS
  --debug                           [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disabled                        [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of
                                    running it.
  --ignore-warnings                 Append --ignore-warnings to the underlying sf project deploy start call.
  --jwt-key-file=<value>            [env: SIMPLY_CICD_JWT_KEY_FILE] Path to the JWT private key file used to
                                    re-authenticate the scratch org (or its Dev Hub) when it was JWT-authenticated. Not
                                    needed when the Dev Hub was authenticated via web login or an SFDX auth URL — the
                                    scratch org's own refresh token is used instead.
  --scratch-org-source-dir=<value>  Source directory to push to the scratch org, in addition to the default package
                                    directory.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Push source to the scratch org created by `build create-scratch`.

  Reads `SCRATCH_ORG_INFO.json` (written by `build create-scratch`), authenticates as that scratch org, strips metadata
  types the scratch org push doesn't support (Einstein Conversation Agent file types), and runs `sf project deploy
  start`. When `--scratch-org-source-dir` is given, also deploys the default package directory's `seedMetadata.path`, if
  declared in `sfdx-project.json`.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`).

EXAMPLES
  $ sf simply cicd build push-scratch --jwt-key-file ./server.key
```

_See code: [lib/commands/simply/cicd/build/push-scratch.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/push-scratch.js)_

## `sf simply cicd build test-scratch`

Run Apex tests against the scratch org created by `build create-scratch`.

```
USAGE
  $ sf simply cicd build test-scratch [--json] [--flags-dir <value>] [--jwt-key-file <value>] [--debug] [--disabled]
    [--disable-apex-tests]

FLAGS
  --debug                 [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --disable-apex-tests    Skip running Apex tests, without skipping the rest of the job.
  --disabled              [env: SIMPLY_CICD_DISABLED] Skip this job entirely, logging a warning instead of running it.
  --jwt-key-file=<value>  [env: SIMPLY_CICD_JWT_KEY_FILE] Path to the JWT private key file used to re-authenticate the
                          scratch org (or its Dev Hub) when it was JWT-authenticated. Not needed when the Dev Hub was
                          authenticated via web login or an SFDX auth URL — the scratch org's own refresh token is used
                          instead.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run Apex tests against the scratch org created by `build create-scratch`.

  Reads `SCRATCH_ORG_INFO.json` (written by `build create-scratch`), authenticates as that scratch org, and runs its
  Apex tests with `RunLocalTests`.

  Skipped automatically when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in
  the environment (see `build determine-package-changes`).

EXAMPLES
  $ sf simply cicd build test-scratch --jwt-key-file ./server.key
```

_See code: [lib/commands/simply/cicd/build/test-scratch.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/build/test-scratch.js)_

## `sf simply cicd deploy happy-soup deploy-unpackaged`

Run the deploy-unpackaged stage of a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup deploy-unpackaged --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--source-branch-name
    <value>] [--start-from <value>] [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file.
                                      If not provided, derived from --source-branch-name.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment,
                                      used to derive the deployment config file path if --deploy-config-file is not
                                      provided.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the deploy-unpackaged stage of a happy-soup deployment.

  Runs the `bin/unpackagedDeploy.sh` script (if present) for each configured deployment that participates in this stage,
  cloning each repo fresh and resuming from the deployment progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy happy-soup deploy-unpackaged --ci-job-token $CI_JOB_TOKEN --target-org my-org --source-branch-name release/uat
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/deploy-unpackaged.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/deploy-unpackaged.js)_

## `sf simply cicd deploy happy-soup deployment-close-out`

Archive the deployment config file used for a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup deployment-close-out --ci-commit-ref-name <value> --ci-pipeline-id <value> --ci-project-path <value>
    --project-access-token <value> [--json] [--flags-dir <value>] [--debug] [--deploy-config-file <value>]
    [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--deploy-release-date <value>] [--source-branch-name
    <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  --ci-commit-ref-name=<value>    (required) [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] The commit ref (branch) to fetch and
                                  switch to before archiving.
  --ci-pipeline-id=<value>        (required) [env: SIMPLY_CICD_CI_PIPELINE_ID] The CI pipeline ID, used to build the
                                  authenticated push remote.
  --ci-project-path=<value>       (required) [env: SIMPLY_CICD_CI_PROJECT_PATH] The project path (e.g. group/project),
                                  used to build the authenticated push remote.
  --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file to
                                  archive, if --deploy-release-date is not provided.
  --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                  deployment progress file.
  --deploy-release-date=<value>   The release date (e.g. 2026-01-15) used to resolve the source file as
                                  `deployment-configs/<date>.json`, taking priority over --deploy-config-file.
  --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to the
                                  deployment rules file.
  --project-access-token=<value>  (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] A project access token with write
                                  access, used to push the archive commit.
  --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment, used
                                  to derive the deployment config file path if --deploy-config-file is not provided.
  --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
  --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting platform
                                  to talk to.
                                  <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Archive the deployment config file used for a happy-soup deployment.

  Fetches and switches to the commit ref, then copies the deployment config file that was used (either
  --deploy-release-date resolved to `deployment-configs/<date>.json`, or the explicit/derived deploy config file) to
  `config/deploy.json` and commits it. If no source file can be found, an existing obsolete `config/deploy.json` is
  removed instead. Both cases push the change with a `[skip ci]` commit message.

EXAMPLES
  $ sf simply cicd deploy happy-soup deployment-close-out --ci-commit-ref-name main --ci-pipeline-id 123 --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --deploy-release-date 2026-01-15
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/deployment-close-out.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/deployment-close-out.js)_

## `sf simply cicd deploy happy-soup install-packaged`

Install packaged dependencies into the target org for a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup install-packaged [--json] [--flags-dir <value>] [-o <value>] [--vcs-host <value>] [--vcs-provider
    github|gitlab] [--debug] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--deploy-config-file
    <value>] [--source-branch-name <value>] [--post-install-progress-file <value>] [--rerun-post-install <value>...]
    [--test-level <value>] [--tests <value>] [--ci-job-token <value>] [--install-type All|Delta|Upgrade] [--upgrade-type
    DeprecateOnly|Mixed|Delete] [-v <value>]

FLAGS
  -o, --target-org=<value>                  [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to.
                                            Must already be authenticated. Defaults to your default org.
  -v, --target-dev-hub=<value>              [env: SIMPLY_CICD_TARGET_DEV_HUB] Alias or username of the Dev Hub used to
                                            look up package version information for upgraded packages. Must already be
                                            authenticated. Omitted entirely (with a warning) when not provided, skipping
                                            origin lookup for upgraded packages.
      --ci-job-token=<value>                [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to clone the
                                            repositories of packages with a post-install script. Only required when
                                            there are any to run.
      --debug                               [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>          [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration
                                            file. If not provided, derived from --source-branch-name.
      --deploy-progress-file=<value>        [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path
                                            to the deployment progress file.
      --deploy-rules-file=<value>           [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path
                                            to the deployment rules file.
      --install-type=<option>               [default: Upgrade] The type of dependency installation to perform.
                                            <options: All|Delta|Upgrade>
      --post-install-progress-file=<value>  [default: POST_INSTALL_PROGRESS.json, env:
                                            SIMPLY_CICD_POST_INSTALL_PROGRESS_FILE] Path to the file that records
                                            post-install scripts that haven't finished.
      --rerun-post-install=<value>...       Run this deployment's post-install script even if its package is already
                                            installed. Can be repeated.
      --source-branch-name=<value>          [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the
                                            deployment, used to derive the deployment config file path if
                                            --deploy-config-file is not provided.
      --test-level=<value>                  [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to
                                            run.
      --tests=<value>                       [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --upgrade-type=<option>               [default: Mixed] Upgrade type for the dependency installs; available only
                                            for unlocked packages.
                                            <options: DeprecateOnly|Mixed|Delete>
      --vcs-host=<value>                    [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g.
                                            gitlab.com).
      --vcs-provider=<option>               [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                            platform to talk to.
                                            <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Install packaged dependencies into the target org for a happy-soup deployment.

  Installs the packaged dependencies declared in `sfdx-project.json` into the target org (`--target-org`, or your
  default org when omitted), which must already be authenticated. For every dependency that upgrades an
  already-installed package, records the previous/target version and origin commit information to the deploy progress
  file, for `notify happy-soup` to look up related stories from later.

  A package's post-install script, `bin/postInstall.sh` in its own repository, runs right after the package is freshly
  installed or upgraded, before the next package installs. Set `postInstall` to `true` on the package's entry in the
  deployment config to use it. This needs --source-branch-name or --deploy-config-file, and --ci-job-token to clone the
  repository. If a script fails, the stage stops, and a retry runs the script again before it installs anything else, as
  long as --post-install-progress-file was kept.

EXAMPLES
  $ sf simply cicd deploy happy-soup install-packaged --target-org my-org

  Run post-install scripts for the packages that release/2026-10-19's deployment config names:

    $ sf simply cicd deploy happy-soup install-packaged --target-org my-org --source-branch-name release/2026-10-19 \
      --ci-job-token $CI_JOB_TOKEN

FLAG DESCRIPTIONS
  --post-install-progress-file=<value>  Path to the file that records post-install scripts that haven't finished.

    When a post-install script fails, a retry runs it again only if it can read this file. In CI, keep it in a cache
    that is saved even when the job fails.

  --rerun-post-install=<value>...

    Run this deployment's post-install script even if its package is already installed. Can be repeated.

    Use it when a script failed and its progress file was lost. The name is the deployment's `name` in the deployment
    config, or `local` for a project's own package. A blank value is ignored.

  --upgrade-type=DeprecateOnly|Mixed|Delete

    Upgrade type for the dependency installs; available only for unlocked packages.

    For package upgrades, specifies whether to mark all removed components as deprecated (DeprecateOnly), to delete
    removed components that can be safely deleted and deprecate the others (Mixed), or to delete all removed components,
    except for custom objects and custom fields, that don't have dependencies (Delete). The default is Mixed.
    DeprecateOnly and Delete only apply to unlocked package upgrades. Delete is not confirmed first: like every other
    prompt in a pipeline, it is auto-approved.
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/install-packaged.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/install-packaged.js)_

## `sf simply cicd deploy happy-soup merge-release`

Merge the release branch's merge request into production after the production close-out.

```
USAGE
  $ sf simply cicd deploy happy-soup merge-release --ci-commit-ref-name <value> --ci-commit-sha <value> --ci-project-path <value>
    --project-access-token <value> [--json] [--flags-dir <value>] [--target-branch <value>] [--merge-request-iid
    <value>] [--squash] [--remove-source-branch] [--wait <value>] [--dry-run] [--debug] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  --ci-commit-ref-name=<value>    (required) [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] The release branch, which is the
                                  merge request's source.
  --ci-commit-sha=<value>         (required) [env: SIMPLY_CICD_CI_COMMIT_SHA] The commit this pipeline deployed. The
                                  merge request may hold only this commit and the close-out commits on top of it.
  --ci-project-path=<value>       (required) [env: SIMPLY_CICD_CI_PROJECT_PATH] The project path (group/project on
                                  GitLab, owner/repo on GitHub), used to address the project in the API.
  --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --dry-run                       [env: SIMPLY_CICD_DRY_RUN] Find and check the merge request, then report what would be
                                  merged, without marking it ready or merging it.
  --merge-request-iid=<value>     [env: SIMPLY_CICD_MERGE_REQUEST_IID] Merge this merge request instead of looking one
                                  up by source and target branch. It must still be from --ci-commit-ref-name into
                                  --target-branch.
  --project-access-token=<value>  (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] A token that can merge: `api` scope
                                  on GitLab, or pull request and contents write access on GitHub. A CI job token can't
                                  merge.
  --remove-source-branch          [env: SIMPLY_CICD_REMOVE_SOURCE_BRANCH] Delete the release branch after merging.
                                  GitLab only; GitHub follows the repository's "Automatically delete head branches"
                                  setting.
  --squash                        [env: SIMPLY_CICD_SQUASH] Squash the commits into one on merge.
  --target-branch=<value>         [env: SIMPLY_CICD_TARGET_BRANCH] The merge request's target. Defaults to
                                  `productionBranch` from config/release.json (environment/production if it isn't set).
  --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
  --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting platform
                                  to talk to.
                                  <options: github|gitlab>
  --wait=<value>                  [default: 10, env: SIMPLY_CICD_MERGE_WAIT] Minutes to wait for the platform to decide
                                  whether the merge request can merge.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Merge the release branch's merge request into production after the production close-out.

  Run this after the production `deployment-close-out` job, for example with `needs: [prod-deployment-close-out]`. It
  does the following, in order:

  1. Finds the open merge request from --ci-commit-ref-name into --target-branch, or uses the one given by
  --merge-request-iid.
  2. Checks that the merge request holds only the deployed commit (--ci-commit-sha) and the `[skip ci]` commits
  `deployment-close-out` adds. If anything else was pushed to the release branch after the deploy, it stops without
  merging.
  3. Marks the merge request ready if it's a draft.
  4. Waits for the platform to decide whether it can merge.
  5. Merges it, guarded by the checked head commit. If the branch moves in between, the platform refuses the merge.

  A merge request that has already merged is reported as such, so retrying the job is safe. Missing approvals, required
  checks, conflicts, and unresolved threads each fail with a message saying what to fix. This command never approves its
  own merge request.

  The close-out commit is `[skip ci]`, so it never runs a pipeline. On GitLab, "Pipelines must succeed" then also needs
  "Skipped pipelines are considered successful". On GitHub, required status checks on the target branch block the merge
  the same way.

EXAMPLES
  Merge the release after the production close-out:

    $ sf simply cicd deploy happy-soup merge-release --ci-commit-ref-name release/2026-10-19 --ci-commit-sha \
      $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN

  Check what would be merged, without merging:

    $ sf simply cicd deploy happy-soup merge-release --ci-commit-ref-name release/2026-10-19 --ci-commit-sha \
      $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --dry-run
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/merge-release.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/merge-release.js)_

## `sf simply cicd deploy happy-soup post-deploy`

Run the post-deploy stage of a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup post-deploy --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--source-branch-name
    <value>] [--start-from <value>] [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file.
                                      If not provided, derived from --source-branch-name.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment,
                                      used to derive the deployment config file path if --deploy-config-file is not
                                      provided.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the post-deploy stage of a happy-soup deployment.

  Runs the `bin/postDeploy.sh` script (if present) for each configured deployment that participates in this stage,
  cloning each repo fresh and resuming from the deployment progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy happy-soup post-deploy --ci-job-token $CI_JOB_TOKEN --target-org my-org --source-branch-name release/uat
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/post-deploy.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/post-deploy.js)_

## `sf simply cicd deploy happy-soup post-destructive`

Run the post-destructive stage of a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup post-destructive --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--source-branch-name
    <value>] [--start-from <value>] [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file.
                                      If not provided, derived from --source-branch-name.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment,
                                      used to derive the deployment config file path if --deploy-config-file is not
                                      provided.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the post-destructive stage of a happy-soup deployment.

  Runs the `bin/postDestructive.sh` script (if present) for each configured deployment that participates in this stage,
  cloning each repo fresh and resuming from the deployment progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy happy-soup post-destructive --ci-job-token $CI_JOB_TOKEN --target-org my-org --source-branch-name release/uat
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/post-destructive.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/post-destructive.js)_

## `sf simply cicd deploy happy-soup pre-destructive`

Run the pre-destructive stage of a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup pre-destructive --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--source-branch-name
    <value>] [--start-from <value>] [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file.
                                      If not provided, derived from --source-branch-name.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment,
                                      used to derive the deployment config file path if --deploy-config-file is not
                                      provided.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the pre-destructive stage of a happy-soup deployment.

  Runs the `bin/preDestructive.sh` script (if present) for each configured deployment that participates in this stage,
  cloning each repo fresh and resuming from the deployment progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy happy-soup pre-destructive --ci-job-token $CI_JOB_TOKEN --target-org my-org --source-branch-name release/uat
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/pre-destructive.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/pre-destructive.js)_

## `sf simply cicd deploy happy-soup pre-install`

Run the pre-install stage of a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup pre-install --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--source-branch-name
    <value>] [--start-from <value>] [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file.
                                      If not provided, derived from --source-branch-name.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment,
                                      used to derive the deployment config file path if --deploy-config-file is not
                                      provided.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the pre-install stage of a happy-soup deployment.

  Runs the `bin/preInstall.sh` script (if present) for each configured deployment that participates in this stage,
  cloning each repo fresh and resuming from the deployment progress file unless --start-from is given.

  Run it between `pre-destructive` and `install-packaged`, for work that has to happen before packages install:
  deploying metadata a package needs, or releasing components from the package that owns them (`simply package component
  remove`) so that another package can take them over.

EXAMPLES
  $ sf simply cicd deploy happy-soup pre-install --ci-job-token $CI_JOB_TOKEN --target-org my-org --source-branch-name release/uat
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/pre-install.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/pre-install.js)_

## `sf simply cicd deploy happy-soup tag-deployment`

Tag the current commit with details about a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup tag-deployment --ci-merge-request-iid <value> --ci-merge-request-project-url <value> --ci-pipeline-id <value>
    --ci-pipeline-url <value> --ci-project-path <value> --project-access-token <value> [--json] [--flags-dir <value>]
    [-o <value>] [--debug] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>                    [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to.
                                              Must already be authenticated. Defaults to your default org.
      --ci-merge-request-iid=<value>          (required) [env: SIMPLY_CICD_CI_MERGE_REQUEST_IID] The merge request's
                                              internal ID (IID), used to build the merge request link in the tag
                                              message.
      --ci-merge-request-project-url=<value>  (required) [env: SIMPLY_CICD_CI_MERGE_REQUEST_PROJECT_URL] The project's
                                              URL, used to build the merge request link in the tag message.
      --ci-pipeline-id=<value>                (required) [env: SIMPLY_CICD_CI_PIPELINE_ID] The CI pipeline ID.
      --ci-pipeline-url=<value>               (required) [env: SIMPLY_CICD_CI_PIPELINE_URL] The CI pipeline URL,
                                              included in the tag message if provided.
      --ci-project-path=<value>               (required) [env: SIMPLY_CICD_CI_PROJECT_PATH] The project path (e.g.
                                              group/project), used to build the authenticated push remote.
      --debug                                 [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-progress-file=<value>          [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE]
                                              Path to the deployment progress file.
      --deploy-rules-file=<value>             [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE]
                                              Path to the deployment rules file.
      --project-access-token=<value>          (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] A project access token
                                              with write access, used to push the tag.
      --vcs-host=<value>                      [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g.
                                              gitlab.com).
      --vcs-provider=<option>                 [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The
                                              source-control-hosting platform to talk to.
                                              <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Tag the current commit with details about a happy-soup deployment.

  Authenticates to the target org, derives an org domain prefix from its instance URL, and creates an annotated git tag
  (`deployed--<org-domain-prefix>-<timestamp>`) recording the deployment time (America/New_York) and, if provided, the
  associated pipeline and merge request links. The tag is pushed to the source repository.

EXAMPLES
  $ sf simply cicd deploy happy-soup tag-deployment --target-org my-org --ci-pipeline-id 123 --ci-pipeline-url https://gitlab.example.com/group/project/-/pipelines/123 --ci-project-path group/project --ci-merge-request-iid 45 --ci-merge-request-project-url https://gitlab.example.com/group/project --project-access-token $PROJECT_ACCESS_TOKEN
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/tag-deployment.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/tag-deployment.js)_

## `sf simply cicd deploy happy-soup validate`

Validate deployment configuration files for a happy-soup deployment.

```
USAGE
  $ sf simply cicd deploy happy-soup validate [--json] [--flags-dir <value>] [--deploy-config-file <value>] [--deploy-progress-file <value>]
    [--deploy-rules-file <value>] [--source-branch-name <value>]

FLAGS
  --deploy-config-file=<value>    [env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the deployment configuration file. If
                                  not provided, derived from --source-branch-name.
  --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                  deployment progress file.
  --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to the
                                  deployment rules file.
  --source-branch-name=<value>    [env: SIMPLY_CICD_SOURCE_BRANCH_NAME] The source branch name for the deployment, used
                                  to derive the deployment config file path if --deploy-config-file is not provided.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate deployment configuration files for a happy-soup deployment.

  Validates the deployment config file (explicit, or derived from --source-branch-name) and, if --deploy-rules-file is
  given, the deployment rules file. A missing file is skipped with a warning; a malformed or schema-invalid file fails
  the command. When both files are given, the config is also checked against the rules as a deploy would check it. In a
  merge or pull request pipeline, a rule also fails the command when it names an `sfdx-project.json` dependency that the
  request adds or changes the version of, but that is missing from the config. A missing config file counts as an empty
  config for this check.

EXAMPLES
  $ sf simply cicd deploy happy-soup validate --source-branch-name release/uat

  $ sf simply cicd deploy happy-soup validate --deploy-config-file deployment-configs/uat.json --deploy-rules-file config/deploy-rules.json
```

_See code: [lib/commands/simply/cicd/deploy/happy-soup/validate.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/happy-soup/validate.js)_

## `sf simply cicd deploy project deploy-unpackaged`

Run the deploy-unpackaged stage of a project deployment.

```
USAGE
  $ sf simply cicd deploy project deploy-unpackaged --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--start-from <value>]
    [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                      deployment configuration file.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the deploy-unpackaged stage of a project deployment.

  Runs the `bin/unpackagedDeploy.sh` script (if present) against the local project directory, resuming from the
  deployment progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy project deploy-unpackaged --ci-job-token $CI_JOB_TOKEN --target-org my-org
```

_See code: [lib/commands/simply/cicd/deploy/project/deploy-unpackaged.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/deploy-unpackaged.js)_

## `sf simply cicd deploy project install-packaged`

Install packaged dependencies and the project's own package into the target org.

```
USAGE
  $ sf simply cicd deploy project install-packaged --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab] [--debug] [--deploy-config-file <value>] [--deploy-progress-file <value>]
    [--deploy-rules-file <value>] [--post-install-progress-file <value>] [--rerun-post-install <value>...] [--test-level
    <value>] [--tests <value>] [--subscriber-package-version-id <value>] [--install-type All|Delta|Upgrade]
    [--upgrade-type DeprecateOnly|Mixed|Delete]

FLAGS
  -o, --target-org=<value>                     [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to.
                                               Must already be authenticated. Defaults to your default org.
      --ci-job-token=<value>                   (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to
                                               authenticate read-only repository clones.
      --debug                                  [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>             [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path
                                               to the deployment configuration file.
      --deploy-progress-file=<value>           [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE]
                                               Path to the deployment progress file.
      --deploy-rules-file=<value>              [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE]
                                               Path to the deployment rules file.
      --install-type=<option>                  [default: Upgrade] The type of dependency installation to perform.
                                               <options: All|Delta|Upgrade>
      --post-install-progress-file=<value>     [default: POST_INSTALL_PROGRESS.json, env:
                                               SIMPLY_CICD_POST_INSTALL_PROGRESS_FILE] Path to the file that records
                                               post-install scripts that haven't finished.
      --rerun-post-install=<value>...          Run this deployment's post-install script even if its package is already
                                               installed. Can be repeated.
      --subscriber-package-version-id=<value>  The subscriber package version ID (04t...) to install. If not provided,
                                               the ID is looked up from the git tag annotation at HEAD.
      --test-level=<value>                     [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level
                                               to run.
      --tests=<value>                          [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --upgrade-type=<option>                  [default: Mixed] Upgrade type for the dependency installs and the
                                               project's own package install; available only for unlocked packages.
                                               <options: DeprecateOnly|Mixed|Delete>
      --vcs-host=<value>                       [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g.
                                               gitlab.com).
      --vcs-provider=<option>                  [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The
                                               source-control-hosting platform to talk to.
                                               <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Install packaged dependencies and the project's own package into the target org.

  Installs the packaged dependencies declared in `sfdx-project.json`, then installs the project's own main package —
  prioritizing --subscriber-package-version-id if given, otherwise looking for a `04t...` package ID annotated on the
  git tag pointing at HEAD.

  A package's post-install script, `bin/postInstall.sh` in its own repository, runs right after the package is freshly
  installed or upgraded, before the next package installs. Set `postInstall` to `true` on the package's entry in the
  deployment config to use it. The project's own package needs no entry. If a script fails, the stage stops, and a retry
  runs the script again before it installs anything else, as long as --post-install-progress-file was kept.

EXAMPLES
  $ sf simply cicd deploy project install-packaged --ci-job-token $CI_JOB_TOKEN --target-org my-org

  Retry after the post-install script of the "core" package failed and its progress file was lost:

    $ sf simply cicd deploy project install-packaged --ci-job-token $CI_JOB_TOKEN --target-org my-org \
      --rerun-post-install core

FLAG DESCRIPTIONS
  --post-install-progress-file=<value>  Path to the file that records post-install scripts that haven't finished.

    When a post-install script fails, a retry runs it again only if it can read this file. In CI, keep it in a cache
    that is saved even when the job fails.

  --rerun-post-install=<value>...

    Run this deployment's post-install script even if its package is already installed. Can be repeated.

    Use it when a script failed and its progress file was lost. The name is the deployment's `name` in the deployment
    config, or `local` for a project's own package. A blank value is ignored.

  --upgrade-type=DeprecateOnly|Mixed|Delete

    Upgrade type for the dependency installs and the project's own package install; available only for unlocked
    packages.

    For package upgrades, specifies whether to mark all removed components as deprecated (DeprecateOnly), to delete
    removed components that can be safely deleted and deprecate the others (Mixed), or to delete all removed components,
    except for custom objects and custom fields, that don't have dependencies (Delete). The default is Mixed.
    DeprecateOnly and Delete only apply to unlocked package upgrades. Delete is not confirmed first: like every other
    prompt in a pipeline, it is auto-approved.
```

_See code: [lib/commands/simply/cicd/deploy/project/install-packaged.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/install-packaged.js)_

## `sf simply cicd deploy project post-deploy`

Run the post-deploy stage of a project deployment.

```
USAGE
  $ sf simply cicd deploy project post-deploy --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--start-from <value>]
    [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                      deployment configuration file.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the post-deploy stage of a project deployment.

  Runs the `bin/postDeploy.sh` script (if present) against the local project directory, resuming from the deployment
  progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy project post-deploy --ci-job-token $CI_JOB_TOKEN --target-org my-org
```

_See code: [lib/commands/simply/cicd/deploy/project/post-deploy.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/post-deploy.js)_

## `sf simply cicd deploy project post-destructive`

Run the post-destructive stage of a project deployment.

```
USAGE
  $ sf simply cicd deploy project post-destructive --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--start-from <value>]
    [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                      deployment configuration file.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the post-destructive stage of a project deployment.

  Runs the `bin/postDestructive.sh` script (if present) against the local project directory, resuming from the
  deployment progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy project post-destructive --ci-job-token $CI_JOB_TOKEN --target-org my-org
```

_See code: [lib/commands/simply/cicd/deploy/project/post-destructive.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/post-destructive.js)_

## `sf simply cicd deploy project pre-destructive`

Run the pre-destructive stage of a project deployment.

```
USAGE
  $ sf simply cicd deploy project pre-destructive --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--start-from <value>]
    [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                      deployment configuration file.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the pre-destructive stage of a project deployment.

  Runs the `bin/preDestructive.sh` script (if present) against the local project directory, resuming from the deployment
  progress file unless --start-from is given.

EXAMPLES
  $ sf simply cicd deploy project pre-destructive --ci-job-token $CI_JOB_TOKEN --target-org my-org
```

_See code: [lib/commands/simply/cicd/deploy/project/pre-destructive.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/pre-destructive.js)_

## `sf simply cicd deploy project pre-install`

Run the pre-install stage of a project deployment.

```
USAGE
  $ sf simply cicd deploy project pre-install --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--debug]
    [--deploy-config-file <value>] [--deploy-progress-file <value>] [--deploy-rules-file <value>] [--start-from <value>]
    [--test-level <value>] [--test-suite <value>] [--tests <value>] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                      deployment configuration file.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run the pre-install stage of a project deployment.

  Runs the `bin/preInstall.sh` script (if present) against the local project directory, resuming from the deployment
  progress file unless --start-from is given.

  Run it between `pre-destructive` and `install-packaged`, for work that has to happen before packages install:
  deploying metadata a package needs, or releasing components from the package that owns them (`simply package component
  remove`) so that another package can take them over.

EXAMPLES
  $ sf simply cicd deploy project pre-install --ci-job-token $CI_JOB_TOKEN --target-org my-org
```

_See code: [lib/commands/simply/cicd/deploy/project/pre-install.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/pre-install.js)_

## `sf simply cicd deploy project run-apex-tests`

Run Apex tests against the target org for a project deployment.

```
USAGE
  $ sf simply cicd deploy project run-apex-tests --ci-job-token <value> [--json] [--flags-dir <value>] [-o <value>] [--vcs-host <value>]
    [--vcs-provider github|gitlab] [--debug] [--deploy-config-file <value>] [--deploy-progress-file <value>]
    [--deploy-rules-file <value>] [--start-from <value>] [--test-level <value>] [--test-suite <value>] [--tests <value>]

FLAGS
  -o, --target-org=<value>            [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to deploy to. Must
                                      already be authenticated. Defaults to your default org.
      --ci-job-token=<value>          (required) [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token used to authenticate
                                      read-only repository clones.
      --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                      deployment configuration file.
      --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                      deployment progress file.
      --deploy-rules-file=<value>     [default: config/deploy-rules.json, env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to
                                      the deployment rules file.
      --start-from=<value>            Start (or resume) the deployment from a specific job name, overriding the progress
                                      file.
      --test-level=<value>            [default: RunLocalTests, env: SIMPLY_CICD_TEST_LEVEL] The Apex test level to run.
      --test-suite=<value>            [env: SIMPLY_CICD_TEST_SUITE] The Apex test suite to run. If specified, overrides
                                      --test-level.
      --tests=<value>                 [env: SIMPLY_CICD_TESTS] Specific Apex tests to run.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Run Apex tests against the target org for a project deployment.

  Authenticates to the target org and runs its Apex tests, if any exist in the project's package directories.

EXAMPLES
  $ sf simply cicd deploy project run-apex-tests --ci-job-token $CI_JOB_TOKEN --target-org my-org
```

_See code: [lib/commands/simply/cicd/deploy/project/run-apex-tests.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/run-apex-tests.js)_

## `sf simply cicd deploy project validate`

Validate deployment configuration files for a project deployment.

```
USAGE
  $ sf simply cicd deploy project validate [--json] [--flags-dir <value>] [--deploy-config-file <value>] [--deploy-progress-file <value>]
    [--deploy-rules-file <value>]

FLAGS
  --deploy-config-file=<value>    [default: config/deploy.json, env: SIMPLY_CICD_DEPLOY_CONFIG_FILE] Path to the
                                  deployment configuration file.
  --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                  deployment progress file. Accepted for consistency with the other project deployment
                                  commands; not used by validation.
  --deploy-rules-file=<value>     [env: SIMPLY_CICD_DEPLOY_RULES_FILE] Path to the deployment rules file.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Validate deployment configuration files for a project deployment.

  Validates `config/deploy.json` (or the path given by --deploy-config-file) and, if --deploy-rules-file is given, the
  deployment rules file. A missing file is skipped with a warning; a malformed or schema-invalid file fails the command.
  When both files are given, the config is also checked against the rules as a deploy would check it. In a merge or pull
  request pipeline, a rule also fails the command when it names an `sfdx-project.json` dependency that the request adds
  or changes the version of, but that is missing from the config. A missing config file counts as an empty config for
  this check.

EXAMPLES
  $ sf simply cicd deploy project validate

  $ sf simply cicd deploy project validate --deploy-config-file config/deploy.json --deploy-rules-file config/deploy-rules.json
```

_See code: [lib/commands/simply/cicd/deploy/project/validate.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/project/validate.js)_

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
  is also checked against the rules as a deploy would check it. In a merge or pull request pipeline, a rule also fails
  the command when it names an `sfdx-project.json` dependency that the request adds or changes the version of, but that
  is missing from the config. A missing config file counts as an empty config for this check.

  This is the generic form of the command, with no namespace-specific default file paths — see `deploy project validate`
  and `deploy happy-soup validate` for versions with sensible defaults for those deployment styles.

EXAMPLES
  $ sf simply cicd deploy validate --deploy-config-file config/deploy.json --deploy-rules-file config/deploy-rules.json
```

_See code: [lib/commands/simply/cicd/deploy/validate.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/deploy/validate.js)_

## `sf simply cicd happy-soup release create`

Open a dated happy-soup release: create release/YYYY-MM-DD with its deployment files, push it, and open a draft merge request.

```
USAGE
  $ sf simply cicd happy-soup release create [--json] [--flags-dir <value>] [-d <value>] [-c <value>] [-b <value>] [--remote <value>]
    [--dry-run] [--no-prompt] [--message <value>] [--no-push] [--no-merge-request] [--vcs-provider github|gitlab]
    [--vcs-host <value>] [--vcs-project-id <value>] [--vcs-token <value>]

FLAGS
  -b, --base-branch=<value>     Branch to start from. Defaults to productionBranch in the release configuration, which
                                defaults to environment/production.
  -c, --config=<value>          Path to the release configuration file. Defaults to config/release.json or release.json,
                                searched for from the current directory up to the repository root.
  -d, --date=<value>            Release date, in YYYY-MM-DD form. Asked for when omitted in a terminal.
      --dry-run                 Print the plan without changing anything.
      --message=<value>         Commit message template for the deployment files, with an optional {DATE} placeholder.
                                Defaults to "chore: set up release {DATE}".
      --no-merge-request        Push the branch without opening a draft merge request.
      --no-prompt               Don't ask for anything. Values that would be asked for must then be passed as flags.
      --no-push                 Create and commit the branch locally only. Implies --no-merge-request.
      --remote=<value>          [default: origin] Remote to fetch from and push to.
      --vcs-host=<value>        VCS hostname, for a self-hosted instance. Defaults to SIMPLY_VCS_HOST, then vcs.host in
                                .sfdevrc.json.
      --vcs-project-id=<value>  GitLab project ID or GitHub owner/repo. Defaults to SIMPLY_VCS_PROJECT_ID, then
                                vcs.projectId in .sfdevrc.json.
      --vcs-provider=<option>   VCS platform for the merge request. Defaults to SIMPLY_VCS_PROVIDER, then vcs.provider
                                in .sfdevrc.json, then gitlab.
                                <options: github|gitlab>
      --vcs-token=<value>       [env: SIMPLY_VCS_TOKEN] VCS API token for the merge request.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Open a dated happy-soup release: create release/YYYY-MM-DD with its deployment files, push it, and open a draft merge
  request.

  Run this from a local clone of a happy-soup repository. It creates `release/<date>` from the remote's copy of the
  production branch (`productionBranch` in `config/release.json`, by default `environment/production`), without checking
  out or pulling any other branch, and checks it out.

  It then copies the deployment steps template to `deployment-steps/<date>.md` and the deployment configs template to
  `deployment-configs/<date>.json`, which is the file the `simply cicd deploy happy-soup` stages use for this branch,
  and commits both in one commit. The templates are read from the base branch, from the paths `deploymentStepsTemplate`
  and `deploymentConfigsTemplate` in `config/release.json` (by default `xdocs/deployment-steps-template.md` and
  `xdocs/deployment-configs-template.json`). A template that doesn't exist is skipped and reported. A deployment file
  that already exists on the base branch is left alone.

  Finally, it pushes the branch and opens a draft merge request back into the base branch, unless `--no-push` or
  `--no-merge-request`. The merge request needs a token, from `--vcs-token` or `SIMPLY_VCS_TOKEN`, and a project ID,
  from `--vcs-project-id`, `SIMPLY_VCS_PROJECT_ID`, or `vcs.projectId` in `.sfdevrc.json`. These are checked before
  anything changes.

  A working tree with uncommitted changes is refused. Nothing is ever force-checked-out, reset, or force-pushed, and
  your repository's commit hooks always run. If a hook rejects the commit, nothing is pushed and the files stay staged:
  commit them, push the branch, and run this command again to open the merge request.

  If the branch is already on the remote, nothing is created: it is checked out (a local copy that is only behind is
  fast-forwarded), and the merge request is opened if it's missing.

EXAMPLES
  Open the release for 19 October 2026:

    $ sf simply cicd happy-soup release create --date 2026-10-19

  See what would happen, without changing anything:

    $ sf simply cicd happy-soup release create --date 2026-10-19 --dry-run

  Ask for the date:

    $ sf simply cicd happy-soup release create

  Create the branch and its files, but push and open the merge request yourself:

    $ sf simply cicd happy-soup release create --date 2026-10-19 --no-push

  Use a commit message your repository's rules accept:

    $ sf simply cicd happy-soup release create --date 2026-10-19 --message "chore: PROJ-123 set up release {DATE}"
```

_See code: [lib/commands/simply/cicd/happy-soup/release/create.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/happy-soup/release/create.js)_

## `sf simply cicd happy-soup release stage`

Start a staging branch, <team>/<app>/<name>, for work headed into a happy-soup release.

```
USAGE
  $ sf simply cicd happy-soup release stage [--json] [--flags-dir <value>] [--team <value>] [-a <value>] [-n <value>] [-c <value>] [-b
    <value>] [--remote <value>] [--dry-run] [--no-prompt]

FLAGS
  -a, --app=<value>          Application, the second part of the branch name. Asked for when omitted in a terminal.
  -b, --base-branch=<value>  Branch to start from. Defaults to productionBranch in the release configuration, which
                             defaults to environment/production.
  -c, --config=<value>       Path to the release configuration file. Defaults to config/release.json or release.json,
                             searched for from the current directory up to the repository root.
  -n, --name=<value>         Release name or ticket, the last part of the branch name, such as PROJ-1058. Asked for when
                             omitted in a terminal.
      --dry-run              Print the plan without changing anything.
      --no-prompt            Don't ask for anything. Values that would be asked for must then be passed as flags.
      --remote=<value>       [default: origin] Remote to fetch from and push to.
      --team=<value>         Team, the first part of the branch name. Asked for when omitted in a terminal.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Start a staging branch, <team>/<app>/<name>, for work headed into a happy-soup release.

  Run this from a local clone of a happy-soup repository. It creates `<team>/<app>/<name>`, such as
  `platform/core/PROJ-1058`, from the remote's copy of the base branch, without checking out or pulling any other
  branch, and checks it out. The branch isn't pushed.

  In a terminal, anything you leave out is asked for. The teams, and each team's applications, come from
  `config/release.json`. A team with no applications of its own offers the file's top-level `applications`. Each list
  ends with "Other", for a name that isn't configured. The base branches offered are the remote's `environment/*` and
  `release/*` branches, with `productionBranch` first. Without prompts, `--team`, `--app`, and `--name` are required,
  and the base defaults to `productionBranch` (by default `environment/production`).

  `--team` matches a configured team ignoring case. Each part of the name must be a single valid git branch component:
  no `/`, spaces, `..`, or the other characters git refuses.

  A working tree with uncommitted changes is refused. If the branch already exists, on the remote or only locally, it is
  checked out instead of created.

EXAMPLES
  Start platform/core/PROJ-1058 from the production branch:

    $ sf simply cicd happy-soup release stage --team platform --app core --name PROJ-1058

  Stage from a release branch instead:

    $ sf simply cicd happy-soup release stage --team platform --app core --name PROJ-1058 --base-branch \
      release/2026-10-19

  Pick the team, application, and base branch from lists:

    $ sf simply cicd happy-soup release stage
```

_See code: [lib/commands/simply/cicd/happy-soup/release/stage.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/happy-soup/release/stage.js)_

## `sf simply cicd happy-soup sync-branches`

Merge a pushed branch into the environment branches that follow it, as branchSync in config/release.json lists them.

```
USAGE
  $ sf simply cicd happy-soup sync-branches --ci-commit-ref-name <value> --ci-commit-sha <value> --ci-project-path <value>
    --project-access-token <value> [--json] [--flags-dir <value>] [--ci-pipeline-url <value>] [-c <value>] [--wait
    <value>] [--dry-run] [--vcs-host <value>] [--vcs-provider github|gitlab]

FLAGS
  -c, --config=<value>                Path to the release configuration file. Defaults to config/release.json or
                                      release.json, searched for from the current directory up to the repository root.
      --ci-commit-ref-name=<value>    (required) [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] The branch that was pushed. Picks
                                      the branchSync rule whose source it is.
      --ci-commit-sha=<value>         (required) [env: SIMPLY_CICD_CI_COMMIT_SHA] The pushed commit, which is what gets
                                      synced. A later push to the source branch doesn't change what this run merges.
      --ci-pipeline-url=<value>       [env: SIMPLY_CICD_CI_PIPELINE_URL] The pipeline's URL, linked from each sync merge
                                      request's description.
      --ci-project-path=<value>       (required) [env: SIMPLY_CICD_CI_PROJECT_PATH] The project path (group/project on
                                      GitLab, owner/repo on GitHub), used to address the project in the API.
      --dry-run                       [env: SIMPLY_CICD_DRY_RUN] Report which targets would be synced, without creating,
                                      merging, or deleting anything.
      --project-access-token=<value>  (required) [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] A token that can create
                                      branches and merge: `api` scope on GitLab, or pull request and contents write
                                      access on GitHub. A CI job token can't merge.
      --vcs-host=<value>              [env: SIMPLY_CICD_VCS_HOST] The source-control host to talk to (e.g. gitlab.com).
      --vcs-provider=<option>         [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                      platform to talk to.
                                      <options: github|gitlab>
      --wait=<value>                  [default: 10, env: SIMPLY_CICD_MERGE_WAIT] Minutes to wait, per target, for the
                                      platform to decide whether the merge request can merge. A target still being
                                      checked after that is reported as stuck, with its merge request left open.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Merge a pushed branch into the environment branches that follow it, as branchSync in config/release.json lists them.

  Run this on every push to a branch that branchSync names as a source, usually the production branch. A merge from the
  merge-release job, a hotfix, and a manual merge all push to it, so all of them are synced.

  For example, `"branchSync": [{ "targets": ["environment/ldvtest", "environment/uat"] }]` syncs the production branch
  into those two branches, in that order. A rule's source defaults to productionBranch. For each target of the rule
  whose source is --ci-commit-ref-name, in order, this command does the following:

  1. Merges an open sync merge request left by an earlier run, if it can merge now.
  2. Stops for this target if the target already has every commit in --ci-commit-sha.
  3. Creates branch-sync/<target> at --ci-commit-sha, and opens a merge request from it into the target.
  4. Waits for the platform to decide whether it can merge, then merges it without squashing and deletes the sync
  branch.

  The source branch is never written to. A target that can't merge (a conflict, missing approvals, required checks that
  haven't passed, or unresolved threads) keeps its merge request open, and the message says what to do. The other
  targets still run, and the job then fails, listing every target that's stuck. This command never approves its own
  merge requests.

  To resolve a conflict, merge the target into the sync branch and resolve it there. Don't rebase the sync branch: that
  copies the source's commits onto the target as new ones.

  If no rule names --ci-commit-ref-name as its source, the command says so and succeeds without doing anything.

EXAMPLES
  Sync the production branch into the environment branches after a push:

    $ sf simply cicd happy-soup sync-branches --ci-commit-ref-name environment/production --ci-commit-sha \
      $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --ci-pipeline-url \
      $CI_PIPELINE_URL

  Check which targets would be synced, without changing anything:

    $ sf simply cicd happy-soup sync-branches --ci-commit-ref-name environment/production --ci-commit-sha \
      $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --dry-run
```

_See code: [lib/commands/simply/cicd/happy-soup/sync-branches.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/happy-soup/sync-branches.js)_

## `sf simply cicd notify build`

Send a build job's failure, or the package version it created, to Microsoft Teams, with issue-tracker integration.

```
USAGE
  $ sf simply cicd notify build [--json] [--flags-dir <value>] [--ci-commit-ref-name <value>] [--ci-job-name <value>]
    [--ci-job-stage <value>] [--ci-job-status <value>] [--ci-pipeline-id <value>] [--ci-pipeline-url <value>]
    [--ci-project-title <value>] [--subscriber-package-version-id <value>] [--enabled] [--alm-provider
    gitlab-issues|jira] [--alm-host <value>] [--alm-project-path <value>] [--alm-project-key <value>] [--alm-base-url
    <value>] [--teams-webhook-url <value>...] [--debug]

FLAGS
  --alm-base-url=<value>                   [env: SIMPLY_CICD_ALM_BASE_URL] Deprecated: use --alm-host. Full URL that an
                                           issue reference is appended to; overrides --alm-host when set.
  --alm-host=<value>                       [env: SIMPLY_CICD_ALM_HOST] Hostname of the issue tracker, e.g.
                                           jira.example.com. The ALM provider builds each issue's link from it.
  --alm-project-key=<value>                [env: SIMPLY_CICD_ALM_PROJECT_KEY] Project key used to search commit messages
                                           for issue references. Overrides alm.projectKeys in .sfdevrc.json (or
                                           SIMPLY_ALM_PROJECT_KEYS). Only used by prefix-keyed trackers such as Jira.
  --alm-project-path=<value>               [env: SIMPLY_CICD_ALM_PROJECT_PATH] Project (group/project) whose issues
                                           GitLab Issues references link to. Defaults to the repository the commits came
                                           from: CI_PROJECT_PATH, or each upgraded package's own project for happy-soup.
                                           Ignored by Jira.
  --alm-provider=<option>                  [env: SIMPLY_CICD_ALM_PROVIDER] The issue tracker whose reference format to
                                           look for in commit messages, and whose link format to use. Defaults to
                                           alm.provider in .sfdevrc.json (or SIMPLY_ALM_PROVIDER), then jira.
                                           <options: gitlab-issues|jira>
  --ci-commit-ref-name=<value>             [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] The git branch or tag ref for this
                                           pipeline run.
  --ci-job-name=<value>                    [env: SIMPLY_CICD_CI_JOB_NAME] The name of the current CI job.
  --ci-job-stage=<value>                   [env: SIMPLY_CICD_CI_JOB_STAGE] The stage of the current CI job.
  --ci-job-status=<value>                  [env: SIMPLY_CICD_CI_JOB_STATUS] The status of the current CI job: success,
                                           failed, or canceled. GitHub Actions' failure and cancelled also work.
  --ci-pipeline-id=<value>                 [env: SIMPLY_CICD_CI_PIPELINE_ID] The ID of the current CI pipeline.
  --ci-pipeline-url=<value>                [env: SIMPLY_CICD_CI_PIPELINE_URL] The URL of the current CI pipeline.
  --ci-project-title=<value>               [env: SIMPLY_CICD_CI_PROJECT_TITLE] The project title shown in the
                                           notification card's heading.
  --debug                                  [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --enabled                                [env: SIMPLY_CICD_ENABLED] Whether the notification is actually sent.
                                           Defaults to false so pipelines can gate this behind their own condition.
  --subscriber-package-version-id=<value>  [env: SIMPLY_CICD_SUBSCRIBER_PACKAGE_VERSION_ID] The subscriber package
                                           version ID (04t...) created by this job. Defaults to the one in
                                           subscriberPackageVersionId.env, written by build create-package-version.
  --teams-webhook-url=<value>...           One or more Teams webhook URLs to send the notification to.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Send a build job's failure, or the package version it created, to Microsoft Teams, with issue-tracker integration.

  Run in every build job's `after_script`. Which card it posts depends on `--ci-job-status`:

  - `failed`: a failure card with the job, stage, branch, and pipeline, whichever build job failed.
  - `canceled`: a canceled card with the same details, whichever build job was canceled.
  - `success`: a package version card, but only when the job created a package version. The card shows the new version
  tag, its `04t` ID, and the issue references in the commits since the previous version tag. Every other successful job
  sends nothing.
  - Anything else (e.g. `running`), or no status: nothing.

  The status is matched without regard to case, and GitHub Actions' `failure` and `cancelled` count as `failed` and
  `canceled`.

  The `04t` ID comes from `--subscriber-package-version-id`, or else from the `subscriberPackageVersionId.env` file that
  `build create-package-version` writes to the working directory. The new version's tag is the tag at `HEAD` annotated
  with that ID. The previous version's tag is the nearest earlier tag in the project's version tag format
  (`plugins.simply.versionTagFormat` or `SIMPLY_CICD_VERSION_TAG_FORMAT`). The command fetches tags, and the full
  history when the clone is shallow. If a tag or the history can't be found, the card shows `N/A` instead of failing the
  job.

EXAMPLES
  Post a card from a build job's after_script; it only sends one when the job failed or created a package version:

    $ sf simply cicd notify build --ci-job-name push-scratch --ci-job-status "$CI_JOB_STATUS" --teams-webhook-url \
      https://outlook.office.com/webhook/... --enabled

  Announce a package version with linked Jira stories:

    $ sf simply cicd notify build --ci-job-status success --alm-host jira.example.com --teams-webhook-url \
      https://outlook.office.com/webhook/... --enabled

FLAG DESCRIPTIONS
  --alm-host=<value>

    Hostname of the issue tracker, e.g. jira.example.com. The ALM provider builds each issue's link from it.

    Jira links to https://<host>/browse/<KEY>. GitLab Issues links to https://<host>/<project-path>/-/issues/<number>,
    with the host defaulting to the repository's host (CI_SERVER_HOST) and then gitlab.com. Falls back to alm.host in
    .sfdevrc.json (or SIMPLY_ALM_HOST). A value with an http:// or https:// scheme, or a context path such as
    jira.example.com/jira, is used as given. References are shown without links if no host can be resolved.
```

_See code: [lib/commands/simply/cicd/notify/build.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/notify/build.js)_

## `sf simply cicd notify happy-soup`

Send a happy-soup deployment stage notification to Microsoft Teams, with ALM story integration for upgraded packages.

```
USAGE
  $ sf simply cicd notify happy-soup [--json] [--flags-dir <value>] [--after-script] [--before-script] [--ci-commit-ref-name
    <value>] [--ci-environment-name <value>] [--ci-job-name <value>] [--ci-job-stage <value>] [--ci-job-status <value>]
    [--ci-job-token <value>] [--ci-pipeline-id <value>] [--ci-pipeline-url <value>] [--deploy-progress-file <value>]
    [--enabled] [--alm-provider gitlab-issues|jira] [--alm-host <value>] [--alm-project-path <value>] [--alm-project-key
    <value>] [--alm-base-url <value>] [--project-access-token <value>] [--teams-webhook-url <value>...]
    [--notify-on-completion] [--is-final-job] [--debug]

FLAGS
  --after-script                  Run the after-stage notification logic.
  --alm-base-url=<value>          [env: SIMPLY_CICD_ALM_BASE_URL] Deprecated: use --alm-host. Full URL that an issue
                                  reference is appended to; overrides --alm-host when set.
  --alm-host=<value>              [env: SIMPLY_CICD_ALM_HOST] Hostname of the issue tracker, e.g. jira.example.com. The
                                  ALM provider builds each issue's link from it.
  --alm-project-key=<value>       [env: SIMPLY_CICD_ALM_PROJECT_KEY] Project key used to search commit messages for
                                  issue references. Overrides alm.projectKeys in .sfdevrc.json (or
                                  SIMPLY_ALM_PROJECT_KEYS). Only used by prefix-keyed trackers such as Jira.
  --alm-project-path=<value>      [env: SIMPLY_CICD_ALM_PROJECT_PATH] Project (group/project) whose issues GitLab Issues
                                  references link to. Defaults to the repository the commits came from: CI_PROJECT_PATH,
                                  or each upgraded package's own project for happy-soup. Ignored by Jira.
  --alm-provider=<option>         [env: SIMPLY_CICD_ALM_PROVIDER] The issue tracker whose reference format to look for
                                  in commit messages, and whose link format to use. Defaults to alm.provider in
                                  .sfdevrc.json (or SIMPLY_ALM_PROVIDER), then jira.
                                  <options: gitlab-issues|jira>
  --before-script                 Run the before-stage (starting) notification logic.
  --ci-commit-ref-name=<value>    [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] The git branch or tag ref for this pipeline run.
  --ci-environment-name=<value>   [env: SIMPLY_CICD_CI_ENVIRONMENT_NAME] The name of the target CI environment.
  --ci-job-name=<value>           [env: SIMPLY_CICD_CI_JOB_NAME] The name of the current CI job.
  --ci-job-stage=<value>          [env: SIMPLY_CICD_CI_JOB_STAGE] The stage of the current CI job.
  --ci-job-status=<value>         [env: SIMPLY_CICD_CI_JOB_STATUS] The status of the current CI job: success, failed, or
                                  canceled. GitHub Actions' failure and cancelled also work.
  --ci-job-token=<value>          [env: SIMPLY_CICD_CI_JOB_TOKEN] The CI job token to try first when looking up an
                                  upgraded package's origin commit history. Falls back to --project-access-token if the
                                  job token can't read that repository.
  --ci-pipeline-id=<value>        [env: SIMPLY_CICD_CI_PIPELINE_ID] The ID of the current CI pipeline.
  --ci-pipeline-url=<value>       [env: SIMPLY_CICD_CI_PIPELINE_URL] The URL of the current CI pipeline.
  --debug                         [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --deploy-progress-file=<value>  [default: DEPLOY_PROGRESS.json, env: SIMPLY_CICD_DEPLOY_PROGRESS_FILE] Path to the
                                  deployment progress file to read upgraded package information from.
  --enabled                       [env: SIMPLY_CICD_ENABLED] Whether the notification is actually sent. Defaults to
                                  false so pipelines can gate this behind their own condition.
  --is-final-job                  Marks this job as the final job in the pipeline. Combined with --after-script and
                                  --notify-on-completion, this is what actually triggers the final notification.
  --notify-on-completion          Only send a notification on the final job of the pipeline, suppressing per-stage
                                  notifications.
  --project-access-token=<value>  [env: SIMPLY_CICD_PROJECT_ACCESS_TOKEN] A personal or project access token, used to
                                  look up an upgraded package's origin commit history when --ci-job-token isn't provided
                                  or can't read that repository.
  --teams-webhook-url=<value>...  One or more Teams webhook URLs to send the notification to.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Send a happy-soup deployment stage notification to Microsoft Teams, with ALM story integration for upgraded packages.

  Run with `--before-script` at the start of a stage to post a "starting" card, and with `--after-script` at the end to
  post a card for the job's `--ci-job-status`: a success, failure, or canceled card. A status that is set but not
  recognized (e.g. `running`) sends nothing. Without `--ci-job-status`, the job counts as successful, since GitLab only
  sets `CI_JOB_STATUS` in `after_script`. The status is matched without regard to case, and GitHub Actions' `failure`
  and `cancelled` count as `failed` and `canceled`. With `--notify-on-completion`, intermediate stage notifications are
  suppressed and only the final job (`--is-final-job` combined with `--after-script`) posts a card.

  On a successful `--after-script`, reads the packages upgraded by `deploy happy-soup install-packaged` from the deploy
  progress file, looks up the commit history between each package's previous and target version in its own origin
  repository, and includes any matched issue references per package in the notification.

EXAMPLES
  $ sf simply cicd notify happy-soup --before-script --ci-job-stage pre-destructive --teams-webhook-url https://outlook.office.com/webhook/... --enabled

  $ sf simply cicd notify happy-soup --after-script --is-final-job --notify-on-completion --ci-job-status success --teams-webhook-url https://outlook.office.com/webhook/... --enabled

FLAG DESCRIPTIONS
  --alm-host=<value>

    Hostname of the issue tracker, e.g. jira.example.com. The ALM provider builds each issue's link from it.

    Jira links to https://<host>/browse/<KEY>. GitLab Issues links to https://<host>/<project-path>/-/issues/<number>,
    with the host defaulting to the repository's host (CI_SERVER_HOST) and then gitlab.com. Falls back to alm.host in
    .sfdevrc.json (or SIMPLY_ALM_HOST). A value with an http:// or https:// scheme, or a context path such as
    jira.example.com/jira, is used as given. References are shown without links if no host can be resolved.
```

_See code: [lib/commands/simply/cicd/notify/happy-soup.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/notify/happy-soup.js)_

## `sf simply cicd notify project`

Send a project deployment notification to Microsoft Teams, with issue-tracker integration.

```
USAGE
  $ sf simply cicd notify project [--json] [--flags-dir <value>] [--after-script] [--before-script] [--ci-commit-ref-name
    <value>] [--ci-environment-name <value>] [--ci-job-name <value>] [--ci-job-stage <value>] [--ci-job-status <value>]
    [--ci-pipeline-id <value>] [--ci-pipeline-url <value>] [--ci-project-title <value>] [-v <value>] [--enabled]
    [--alm-provider gitlab-issues|jira] [--alm-host <value>] [--alm-project-path <value>] [--alm-project-key <value>]
    [--alm-base-url <value>] [--prev-installed-package-version <value>] [--subscriber-package-version-id <value>] [-o
    <value>] [--target-package-version <value>] [--teams-webhook-url <value>...] [--debug]

FLAGS
  -o, --target-org=<value>                      [env: SIMPLY_CICD_TARGET_ORG] Alias or username of the org to query for
                                                the previously installed package version. Must already be authenticated.
  -v, --target-dev-hub=<value>                  [env: SIMPLY_CICD_TARGET_DEV_HUB] Alias or username of the Dev Hub used
                                                to look up target package version information. Must already be
                                                authenticated.
      --after-script                            Run the after-deployment notification logic.
      --alm-base-url=<value>                    [env: SIMPLY_CICD_ALM_BASE_URL] Deprecated: use --alm-host. Full URL
                                                that an issue reference is appended to; overrides --alm-host when set.
      --alm-host=<value>                        [env: SIMPLY_CICD_ALM_HOST] Hostname of the issue tracker, e.g.
                                                jira.example.com. The ALM provider builds each issue's link from it.
      --alm-project-key=<value>                 [env: SIMPLY_CICD_ALM_PROJECT_KEY] Project key used to search commit
                                                messages for issue references. Overrides alm.projectKeys in
                                                .sfdevrc.json (or SIMPLY_ALM_PROJECT_KEYS). Only used by prefix-keyed
                                                trackers such as Jira.
      --alm-project-path=<value>                [env: SIMPLY_CICD_ALM_PROJECT_PATH] Project (group/project) whose issues
                                                GitLab Issues references link to. Defaults to the repository the commits
                                                came from: CI_PROJECT_PATH, or each upgraded package's own project for
                                                happy-soup. Ignored by Jira.
      --alm-provider=<option>                   [env: SIMPLY_CICD_ALM_PROVIDER] The issue tracker whose reference format
                                                to look for in commit messages, and whose link format to use. Defaults
                                                to alm.provider in .sfdevrc.json (or SIMPLY_ALM_PROVIDER), then jira.
                                                <options: gitlab-issues|jira>
      --before-script                           Run the before-deployment setup logic (resolves and records package
                                                versions).
      --ci-commit-ref-name=<value>              [env: SIMPLY_CICD_CI_COMMIT_REF_NAME] The git branch or tag ref for this
                                                pipeline run.
      --ci-environment-name=<value>             [env: SIMPLY_CICD_CI_ENVIRONMENT_NAME] The name of the target CI
                                                environment.
      --ci-job-name=<value>                     [env: SIMPLY_CICD_CI_JOB_NAME] The name of the current CI job.
      --ci-job-stage=<value>                    [env: SIMPLY_CICD_CI_JOB_STAGE] The stage of the current CI job (e.g.
                                                pre-destructive, post-destructive).
      --ci-job-status=<value>                   [env: SIMPLY_CICD_CI_JOB_STATUS] The status of the current CI job:
                                                success, failed, or canceled. GitHub Actions' failure and cancelled also
                                                work.
      --ci-pipeline-id=<value>                  [env: SIMPLY_CICD_CI_PIPELINE_ID] The ID of the current CI pipeline.
      --ci-pipeline-url=<value>                 [env: SIMPLY_CICD_CI_PIPELINE_URL] The URL of the current CI pipeline.
      --ci-project-title=<value>                [env: SIMPLY_CICD_CI_PROJECT_TITLE] The project title shown in the
                                                notification card's heading.
      --debug                                   [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
      --enabled                                 [env: SIMPLY_CICD_ENABLED] Whether the notification is actually sent.
                                                Defaults to false so pipelines can gate this behind their own condition.
      --prev-installed-package-version=<value>  The previously installed package version. Only needed if re-running
                                                --after-script without having run --before-script first in the same job.
      --subscriber-package-version-id=<value>   The subscriber package version ID (04t...) being deployed, used to
                                                resolve the target package version from the packaging DevHub.
      --target-package-version=<value>          The target package version. Only needed if re-running --after-script
                                                without having run --before-script first in the same job.
      --teams-webhook-url=<value>...            One or more Teams webhook URLs to send the notification to.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Send a project deployment notification to Microsoft Teams, with issue-tracker integration.

  Run once with `--before-script` at the start of a deployment pipeline (to record the previously installed and target
  package versions), and once with `--after-script` at the end (to post a card to Teams for the job's
  `--ci-job-status`).

  The after-script posts a success card, with the tracked issues that shipped between those two versions, when the
  `post-destructive` job succeeded; a failure card when the job failed; and a canceled card when it was canceled, at any
  stage. Anything else, including no status, sends nothing. The before-script does nothing for a canceled job. The
  status is matched without regard to case, and GitHub Actions' `failure` and `cancelled` count as `failed` and
  `canceled`.

EXAMPLES
  $ sf simply cicd notify project --before-script --ci-job-stage pre-destructive --target-org my-org --enabled

  $ sf simply cicd notify project --after-script --ci-job-stage post-destructive --ci-job-status success --teams-webhook-url https://outlook.office.com/webhook/... --enabled

FLAG DESCRIPTIONS
  --alm-host=<value>

    Hostname of the issue tracker, e.g. jira.example.com. The ALM provider builds each issue's link from it.

    Jira links to https://<host>/browse/<KEY>. GitLab Issues links to https://<host>/<project-path>/-/issues/<number>,
    with the host defaulting to the repository's host (CI_SERVER_HOST) and then gitlab.com. Falls back to alm.host in
    .sfdevrc.json (or SIMPLY_ALM_HOST). A value with an http:// or https:// scheme, or a context path such as
    jira.example.com/jira, is used as given. References are shown without links if no host can be resolved.
```

_See code: [lib/commands/simply/cicd/notify/project.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/notify/project.js)_

## `sf simply cicd notify teams`

Send a serialized JSON payload to a Microsoft Teams webhook.

```
USAGE
  $ sf simply cicd notify teams --payload <value> --webhook-url <value> [--json] [--flags-dir <value>] [--enabled]
  [--debug]

FLAGS
  --debug                [env: SIMPLY_CICD_DEBUG] Enable verbose debug logging.
  --enabled              [env: SIMPLY_CICD_ENABLED] Whether the notification is actually sent. Defaults to false so
                         pipelines can gate this behind their own condition.
  --payload=<value>      (required) The JSON payload to send to Teams, as a serialized string.
  --webhook-url=<value>  (required) [env: SIMPLY_CICD_WEBHOOK_URL] The Teams webhook URL to send the payload to.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Send a serialized JSON payload to a Microsoft Teams webhook.

  Posts a payload as-is to one or more Microsoft Teams incoming webhook URLs. Use this for custom notifications that
  don't fit the built-in `notify project`, `notify happy-soup`, or `notify build` card templates.

EXAMPLES
  $ sf simply cicd notify teams --payload '{"text":"Deployment complete"}' --webhook-url https://outlook.office.com/webhook/... --enabled
```

_See code: [lib/commands/simply/cicd/notify/teams.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/notify/teams.js)_

## `sf simply cicd sfdx-dependabot`

Automatically update downstream projects with a newly released Salesforce 2GP package version.

```
USAGE
  $ sf simply cicd sfdx-dependabot [--json] [--flags-dir <value>] [--vcs-host <value>] [--vcs-api-url <value>] [--vcs-token
    <value>] [--root-group-id <value>] [--subscriber-package-version-id <value>] [--devhub-username <value>] [--dry-run]
    [--project-allowlist <value>] [--project-denylist <value>] [--skip-archived] [--skip-forks] [--branch-prefix
    <value>] [--change-request-labels <value>] [--fail-on-error] [--max-projects <value>] [--vcs-provider github|gitlab]

FLAGS
  --branch-prefix=<value>                  [env: SIMPLY_CICD_BRANCH_PREFIX] Prefix used for generated branch names.
  --change-request-labels=<value>          [env: SIMPLY_CICD_CHANGE_REQUEST_LABELS] Comma-separated labels to apply to
                                           created or updated change requests (merge requests on GitLab, pull requests
                                           on GitHub).
  --devhub-username=<value>                [env: SIMPLY_CICD_DEVHUB_USERNAME] Salesforce DevHub username or alias used
                                           to resolve the package's name and version.
  --dry-run                                [env: SIMPLY_CICD_DRY_RUN] Run discovery and parsing, but perform zero write,
                                           commit, or change request operations.
  --fail-on-error                          [env: SIMPLY_CICD_FAIL_ON_ERROR] Return a non-zero exit code if one or more
                                           per-project operations fail.
  --max-projects=<value>                   [env: SIMPLY_CICD_MAX_PROJECTS] Optional safety limit restricting the maximum
                                           number of eligible projects to scan.
  --project-allowlist=<value>              [env: SIMPLY_CICD_PROJECT_ALLOWLIST] Comma-separated list of repository paths
                                           to include in the scan. If specified, only matching repositories are scanned.
  --project-denylist=<value>               [env: SIMPLY_CICD_PROJECT_DENYLIST] Comma-separated list of repository paths
                                           to exclude from scanning.
  --root-group-id=<value>                  [env: SIMPLY_CICD_ROOT_GROUP_ID] Group or organization ID, or URL-encoded
                                           path, to scan for downstream projects.
  --[no-]skip-archived                     [env: SIMPLY_CICD_SKIP_ARCHIVED] Skip archived repositories.
  --[no-]skip-forks                        [env: SIMPLY_CICD_SKIP_FORKS] Skip forked repositories.
  --subscriber-package-version-id=<value>  The newly released Salesforce subscriber package version ID (04t...).
  --vcs-api-url=<value>                    [env: SIMPLY_CICD_VCS_API_URL] Base URL of the VCS platform's API.
  --vcs-host=<value>                       [env: SIMPLY_CICD_VCS_HOST] Hostname of the VCS instance hosting the
                                           downstream projects.
  --vcs-provider=<option>                  [default: gitlab, env: SIMPLY_CICD_VCS_PROVIDER] The source-control-hosting
                                           platform to talk to.
                                           <options: github|gitlab>
  --vcs-token=<value>                      [env: SIMPLY_CICD_VCS_TOKEN] VCS access token with file-writing and change
                                           request privileges.

GLOBAL FLAGS
  --flags-dir=<value>  Import flag values from a directory.
  --json               Format output as json.

DESCRIPTION
  Automatically update downstream projects with a newly released Salesforce 2GP package version.

  Discovers repositories under a group or organization, reads each one's `sfdx-project.json`, and for any repository
  that both depends on the released package and has opted in via the `SIMPLY_CICD_SFDX_DEPENDABOT_ENABLED=TRUE`
  repository-level CI variable (the deprecated `SFDX_DEPENDABOT_ENABLED=TRUE` still works, with a warning, until a
  future release), opens (or updates) a change request bumping the dependency to the newly released version.

  Each eligible repository must explicitly opt in — this command never touches a downstream repository's dependencies
  without that variable set.

  Every flag can also be set through the `SIMPLY_CICD_` environment variable shown in its help. The older
  `SFDX_DEPENDABOT_*` variables (and `PACKAGING_DEVHUB_USERNAME` for `--devhub-username`) are deprecated: they are still
  read when neither the flag nor its `SIMPLY_CICD_` variable is set, with a warning, and will be removed in a future
  release.

EXAMPLES
  $ sf simply cicd sfdx-dependabot --root-group-id 12345 --subscriber-package-version-id 04tXXXXXXXXXXXXXXX --devhub-username hub@example.com --dry-run

  $ sf simply cicd sfdx-dependabot --root-group-id 12345 --subscriber-package-version-id 04tXXXXXXXXXXXXXXX --devhub-username hub@example.com --branch-prefix devops/dependabot --change-request-labels dependencies

  $ sf simply cicd sfdx-dependabot --vcs-provider github --root-group-id my-org --subscriber-package-version-id 04tXXXXXXXXXXXXXXX --devhub-username hub@example.com

FLAG DESCRIPTIONS
  --vcs-api-url=<value>  Base URL of the VCS platform's API.

    Only needed for self-hosted instances whose API is not at the provider's usual location. Falls back to the
    SIMPLY_CICD_VCS_API_URL environment variable, then the deprecated SFDX_DEPENDABOT_VCS_API_URL, then GitLab's
    CI_API_V4_URL.

  --vcs-host=<value>  Hostname of the VCS instance hosting the downstream projects.

    Defaults to the selected provider's public instance if not provided.
```

_See code: [lib/commands/simply/cicd/sfdx-dependabot.js](https://github.com/SimplySF/simply-plugins/blob/@simplysf/simply-cicd@1.0.1/packages/simply-cicd/lib/commands/simply/cicd/sfdx-dependabot.js)_
<!-- commandsstop -->

## License

Licensed under the [Apache-2.0](https://raw.githubusercontent.com/SimplySF/simply-plugins/main/LICENSE.txt) license.
