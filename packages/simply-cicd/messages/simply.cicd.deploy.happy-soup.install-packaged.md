# summary

Install packaged dependencies into the target org for a happy-soup deployment.

# description

Installs the packaged dependencies declared in `sfdx-project.json` into the target org (`--target-org`, or your default org when omitted), which must already be authenticated. For every dependency that upgrades an already-installed package, records the previous/target version and origin commit information to the deploy progress file, for `notify happy-soup` to look up related stories from later.

A package's post-install script, `bin/postInstall.sh` in its own repository, runs right after the package and before the next one. It runs on every deployment, also when the package is already installed, so it must be safe to repeat. Set `postInstall` to `true` on the package's entry in the deployment config to use it. This needs --source-branch-name or --deploy-config-file, and --ci-job-token to clone the repository. If a script fails, the stage stops, and a retry runs the script again before it installs the next package.

# flags.install-type.summary

The type of dependency installation to perform.

# flags.upgrade-type.summary

Upgrade type for the dependency installs; available only for unlocked packages.

# flags.upgrade-type.description

For package upgrades, specifies whether to mark all removed components as deprecated (DeprecateOnly), to delete removed components that can be safely deleted and deprecate the others (Mixed), or to delete all removed components, except for custom objects and custom fields, that don't have dependencies (Delete). The default is Mixed. DeprecateOnly and Delete only apply to unlocked package upgrades. Delete is not confirmed first: like every other prompt in a pipeline, it is auto-approved.

# flags.ci-job-token.summary

The CI job token used to clone the repositories of packages with a post-install script. Only required when there are any to run.

# flags.target-dev-hub.summary

Alias or username of the Dev Hub used to look up package version information for upgraded packages. Must already be authenticated. Omitted entirely (with a warning) when not provided, skipping origin lookup for upgraded packages.

# examples

- <%= config.bin %> <%= command.id %> --target-org my-org

- Run post-install scripts for the packages that release/2026-10-19's deployment config names:

  <%= config.bin %> <%= command.id %> --target-org my-org --source-branch-name release/2026-10-19 --ci-job-token $CI_JOB_TOKEN
