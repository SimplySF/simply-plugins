# summary

Run the pre-install stage of a happy-soup deployment.

# description

Runs the `bin/preInstall.sh` script (if present) for each configured deployment that participates in this stage, cloning each repo fresh and resuming from the deployment progress file unless --start-from is given.

Run it between `pre-destructive` and `install-packaged`, for work that has to happen before packages install: deploying metadata a package needs, or releasing components from the package that owns them (`simply package component remove`) so that another package can take them over.

# examples

- <%= config.bin %> <%= command.id %> --ci-job-token $CI_JOB_TOKEN --target-org my-org --source-branch-name release/uat
