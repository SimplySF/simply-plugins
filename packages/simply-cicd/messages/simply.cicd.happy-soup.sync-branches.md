# summary

Merge a pushed branch into the environment branches that follow it, as branchSync in config/release.json lists them.

# description

Run this on every push to a branch that branchSync names as a source, usually the production branch. A merge from the merge-release job, a hotfix, and a manual merge all push to it, so all of them are synced.

For example, `"branchSync": [{ "targets": ["environment/ldvtest", "environment/uat"] }]` syncs the production branch into those two branches, in that order. A rule's source defaults to productionBranch. For each target of the rule whose source is --ci-commit-ref-name, in order, this command does the following:

1. Merges an open sync merge request left by an earlier run, if it can merge now.
2. Stops for this target if the target already has every commit in --ci-commit-sha.
3. Creates branch-sync/<target> at --ci-commit-sha, and opens a merge request from it into the target.
4. Waits for the platform to decide whether it can merge, then merges it without squashing and deletes the sync branch.

The source branch is never written to. A target that can't merge (a conflict, missing approvals, required checks that haven't passed, or unresolved threads) keeps its merge request open, and the message says what to do. The other targets still run, and the job then fails, listing every target that's stuck. This command never approves its own merge requests.

To resolve a conflict, merge the target into the sync branch and resolve it there. Don't rebase the sync branch: that copies the source's commits onto the target as new ones.

If no rule names --ci-commit-ref-name as its source, the command says so and succeeds without doing anything.

# flags.ci-commit-ref-name.summary

The branch that was pushed. Picks the branchSync rule whose source it is.

# flags.ci-commit-sha.summary

The pushed commit, which is what gets synced. A later push to the source branch doesn't change what this run merges.

# flags.ci-project-path.summary

The project path (group/project on GitLab, owner/repo on GitHub), used to address the project in the API.

# flags.project-access-token.summary

A token that can create branches and merge: `api` scope on GitLab, or pull request and contents write access on GitHub. A CI job token can't merge.

# flags.ci-pipeline-url.summary

The pipeline's URL, linked from each sync merge request's description.

# flags.wait.summary

Minutes to wait, per target, for the platform to decide whether the merge request can merge. A target still being checked after that is reported as stuck, with its merge request left open.

# flags.dry-run.summary

Report which targets would be synced, without creating, merging, or deleting anything.

# tableTitle

Syncing %s (%s)

# notConfigured

No branch sync is configured for %s in config/release.json.

# error.stuck

%s target(s) couldn't be synced: %s. Their merge requests, if any, are still open. See the warnings above for what to do.

# examples

- Sync the production branch into the environment branches after a push:

  <%= config.bin %> <%= command.id %> --ci-commit-ref-name environment/production --ci-commit-sha $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --ci-pipeline-url $CI_PIPELINE_URL

- Check which targets would be synced, without changing anything:

  <%= config.bin %> <%= command.id %> --ci-commit-ref-name environment/production --ci-commit-sha $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --dry-run
