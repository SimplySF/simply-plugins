# summary

Compile the project's UTAM page objects for a package version and publish them to an npm registry.

# description

Gives every Salesforce Unlocked Package version a matching npm package of compiled UTAM page objects, so a UI-test suite can install exactly the page objects that describe the package version it is testing against.

Runs after `build create-package-version`, whose `04t` it takes as input — from `--subscriber-package-version-id`, from `SIMPLY_CICD_BUILT_SUBSCRIBER_PACKAGE_VERSION_ID` (or the deprecated `SUBSCRIBER_PACKAGE_VERSION_ID`) in the environment (how a separate job receives that command's dotenv report), or from the dotenv file itself (how a later step in the same job sees it). It copies every `**/__utam__/**/*.utam.json` page object and `**/__utam__/**/*.utam.js` utility under the default package directory into a staging directory outside the repo, compiles them there with the UTAM compiler, and publishes the result: the compiled page objects under `pageObjects/` (`.js`, `.cjs`, `.d.ts`, `.d.cts`), the utilities under `utils/`, and the sources under `source/`. When page objects use profiles, the profiles config is published as `profiles.config.json`, for a test suite to pass to its UTAM loader as `<package>/profiles.config.json`. The compiler writes nothing into the repo; a relative `lint.lintingOutputFile` in the project's compiler config is resolved against the working directory.

The npm version is derived from the Salesforce version number the same way `sfdx-project.json` writes a dependency pin: `1.2.3.4` becomes `1.2.3-4`, with the git tag's suffix carried as a second prerelease identifier and as the dist-tag, so `1.2.3.4` built from a `beta` package branch is `1.2.3-4.beta` at `beta`, and a release build is `1.2.3-4` at `latest`.

The compiler is installed at run time rather than shipped with this plugin, so nothing is downloaded unless the command actually runs.

Skips (without failing) when `SIMPLY_CICD_PACKAGE_CHANGED=FALSE` (or the deprecated `PACKAGE_CHANGED=FALSE`) is set in the environment (see `build determine-package-changes`), when `--disabled` is passed, when no package version ID can be found, when the project authors no page objects, or when this exact version is already on the registry — which is what makes retrying a job that died after publishing succeed rather than fail on a version conflict. Any other failure fails the job, including two page objects (or utilities) with the same file name, which would compile to the same output file, and a compile that leaves any page object out: a missing or empty page-object package would silently break every UI test pinned to that version.

On success, appends `SIMPLY_CICD_UTAM_PAGE_OBJECTS_PACKAGE` and `SIMPLY_CICD_UTAM_PAGE_OBJECTS_VERSION` to `--out` (plus the deprecated `UTAM_PAGE_OBJECTS_PACKAGE` and `UTAM_PAGE_OBJECTS_VERSION`, which will be removed in a future release), so a downstream job can install the package without knowing the mapping rule.

Registry authentication is not this command's job: set it up before the command runs, in user-level npm config (for example `npm config set -- "//<registry host and path>/:_authToken=<token>"`, which writes `~/.npmrc`) or in an `.npmrc` that `NPM_CONFIG_USERCONFIG` points at. npm runs from a staging directory outside the repo, so a project-level `.npmrc` in the repo is not read.

Configure the package name, the compiler's type aliases, extra peer dependencies, and a project-owned compiler config under `plugins.simply.utam` in `sfdx-project.json`.

# flags.target-dev-hub.summary

Alias or username of the Dev Hub that owns the package version. Must already be authenticated.

# flags.subscriber-package-version-id.summary

Subscriber package version ID (04t) to publish page objects for. Falls back to SIMPLY_CICD_BUILT_SUBSCRIBER_PACKAGE_VERSION_ID (or the deprecated SUBSCRIBER_PACKAGE_VERSION_ID) in the environment, then to the same key in --env-file.

# flags.npm-package-name.summary

npm package name to publish the page objects under. Required unless `plugins.simply.utam.packageName` is set in sfdx-project.json; the flag wins when both are present.

# flags.npm-registry.summary

Registry to publish to. Defaults to whatever npm itself is configured to use. Authenticating to it is the job's responsibility — see the description.

# flags.npm-access.summary

Passed through to npm publish --access. Needed on npmjs.com to publish a scoped package publicly.

# flags.npm-dist-tag.summary

Dist-tag to publish under, overriding the one derived from the git tag's suffix.

# flags.ci-commit-ref-name.summary

Git branch or ref name being built. With --package-release-branch-prefix, reproduces the suffix `create-package-version` put on the git tag, so the npm version mirrors it.

# flags.package-release-branch-prefix.summary

Prefix identifying release branches. Determines whether the npm version and dist-tag carry a branch suffix.

# flags.utam-version.summary

npm version spec of the UTAM compiler to install and compile with.

# flags.dry-run.summary

Compile and pack the package without publishing it, copying the tarball into the project directory.

# flags.out.summary

Dotenv file to append the published package name and version to.

# flags.env-file.summary

Dotenv file to read SIMPLY_CICD_BUILT_SUBSCRIBER_PACKAGE_VERSION_ID from when it isn't passed as a flag or set in the environment.

# examples

- Publish page objects for the version this pipeline just created, reading its ID from the dotenv file:

  <%= config.bin %> <%= command.id %> --target-dev-hub my-packaging-devhub

- Publish to a GitLab project registry on a release-branch build:

  <%= config.bin %> <%= command.id %> --target-dev-hub my-packaging-devhub --ci-commit-ref-name release/1.2 --package-release-branch-prefix release/ --npm-registry https://gitlab.example.com/api/v4/projects/42/packages/npm/

- Compile and pack without publishing, to inspect what would be produced:

  <%= config.bin %> <%= command.id %> --target-dev-hub my-packaging-devhub --subscriber-package-version-id 04tXXXXXXXXXXXXXXX --dry-run
