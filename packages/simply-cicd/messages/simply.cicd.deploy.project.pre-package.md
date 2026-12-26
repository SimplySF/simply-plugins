# summary

Run the pre-package stage of a project deployment.

# description

Runs the `bin/prePackage.sh` script (if present) against the local project directory, resuming from the deployment progress file unless --start-from is given.

Run it between `pre-destructive` and `install-packaged`, for work that has to happen before packages install: deploying metadata a package needs, or releasing components from the package that owns them (`simply package component remove`) so that another package can take them over.

# examples

- <%= config.bin %> <%= command.id %> --ci-job-token $CI_JOB_TOKEN --target-org my-org
