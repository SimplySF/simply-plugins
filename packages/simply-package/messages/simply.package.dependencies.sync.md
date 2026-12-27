# summary

Match a Salesforce project's package dependencies to another project's.

# description

Reads the sfdx-project.json of another project, the source, and gives this project the same package versions. The source can be a local folder or a git repository on any host, such as GitHub or GitLab. The source is never changed, and no org or Dev Hub is needed.

By default, only the versions of packages that both projects depend on change. Packages that only one of them has are listed, and left as they are. Use --add-missing and --remove-extra for a full match. A version can go down as well as up; the output marks each one that goes down.

These are never changed, added, or removed: packages this project builds itself, and packages listed under plugins.simply.dependencies.ignore in sfdx-project.json.

The packageAliases that the new versions need are copied from the source, and version aliases that nothing uses any more are removed. If the two projects conflict, for example because the source uses one package at two versions, the command lists every conflict and changes nothing.

# flags.source.summary

Project to match: a local folder or a git URL.

# flags.source.description

A value with a URL scheme, or in the "git@host:group/repo" form, is a git URL. Anything else is a folder, relative to the current directory, and is read as it is on disk. For a git URL, the command runs your own git, with the SSH key or credential helper you already use, and downloads only the project file. A URL that contains credentials is rejected.

# flags.source-ref.summary

Branch, tag, or full commit SHA to read from the source repository.

# flags.source-ref.description

The default is the repository's default branch. Only for a git URL.

# flags.source-path.summary

Folder inside the source that holds its sfdx-project.json.

# flags.source-path.description

For a repository that holds several projects. The default is the source's root.

# flags.source-package.summary

Name of the one package in the source to read dependencies from.

# flags.source-package.description

The default is every package directory in the source. Use this when the source's packages use different versions of the same dependency.

# flags.package.summary

Name of a package in this project to change. Can be specified multiple times.

# flags.package.description

The default is every package directory in this project.

# flags.add-missing.summary

Also add packages that only the source depends on.

# flags.add-missing.description

Each one is added in the position the source's order gives it, because Salesforce installs dependencies in listed order. When this project has more than one package, use --package to say which to add to.

# flags.remove-extra.summary

Also remove packages that the source doesn't depend on.

# flags.dry-run.summary

Show what would change, without writing sfdx-project.json.

# info.readingSource

Reading %s

# info.noDependencies

Neither project declares any package dependencies.

# info.lowerVersion

%s (lower version)

# info.written

Updated sfdx-project.json.

# info.dryRun

Dry run: sfdx-project.json wasn't changed.

# info.unchanged

Nothing to change in sfdx-project.json.

# examples

- Use the versions that a project in a neighboring folder uses:

  <%= config.bin %> <%= command.id %> --source ../release-project

- Use the versions from a GitHub repository, at a tag:

  <%= config.bin %> <%= command.id %> --source https://github.com/acme/release-project.git --source-ref v2.4.0

- Preview a full match with a project on a self-managed GitLab server:

  <%= config.bin %> <%= command.id %> --source git@gitlab.acme.com:salesforce/release-project.git --add-missing --remove-extra --dry-run

- Change only one package in this project, using one package in the source:

  <%= config.bin %> <%= command.id %> --source ../release-project --source-package release-app --package my-app
