---
title: 'Deploy — Happy Soup'
description: 'Command reference for the unpackaged (happy-soup) deploy pipeline stages.'
---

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
