# summary

Merge the release branch's merge request into production after the production close-out.

# description

Run this after the production `deployment-close-out` job, for example with `needs: [prod-deployment-close-out]`. It does the following, in order:

1. Finds the open merge request from --ci-commit-ref-name into --target-branch, or uses the one given by --merge-request-iid.
2. Checks that the merge request holds only the deployed commit (--ci-commit-sha) and the `[skip ci]` commits `deployment-close-out` adds. If anything else was pushed to the release branch after the deploy, it stops without merging.
3. Marks the merge request ready if it's a draft.
4. Waits for the platform to decide whether it can merge.
5. Merges it, guarded by the checked head commit. If the branch moves in between, the platform refuses the merge.

A merge request that has already merged is reported as such, so retrying the job is safe. Missing approvals, required checks, conflicts, and unresolved threads each fail with a message saying what to fix. This command never approves its own merge request.

The close-out commit is `[skip ci]`, so it never runs a pipeline. On GitLab, "Pipelines must succeed" then also needs "Skipped pipelines are considered successful". On GitHub, required status checks on the target branch block the merge the same way.

# flags.ci-commit-ref-name.summary

The release branch, which is the merge request's source.

# flags.ci-commit-sha.summary

The commit this pipeline deployed. The merge request may hold only this commit and the close-out commits on top of it.

# flags.ci-project-path.summary

The project path (group/project on GitLab, owner/repo on GitHub), used to address the project in the API.

# flags.project-access-token.summary

A token that can merge: `api` scope on GitLab, or pull request and contents write access on GitHub. A CI job token can't merge.

# flags.target-branch.summary

The merge request's target. Defaults to `productionBranch` from config/release.json (environment/production if it isn't set).

# flags.merge-request-iid.summary

Merge this merge request instead of looking one up by source and target branch. It must still be from --ci-commit-ref-name into --target-branch.

# flags.squash.summary

Squash the commits into one on merge.

# flags.remove-source-branch.summary

Delete the release branch after merging. GitLab only; GitHub follows the repository's "Automatically delete head branches" setting.

# flags.wait.summary

Minutes to wait for the platform to decide whether the merge request can merge.

# flags.dry-run.summary

Find and check the merge request, then report what would be merged, without marking it ready or merging it.

# examples

- Merge the release after the production close-out:

  <%= config.bin %> <%= command.id %> --ci-commit-ref-name release/2026-10-19 --ci-commit-sha $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN

- Check what would be merged, without merging:

  <%= config.bin %> <%= command.id %> --ci-commit-ref-name release/2026-10-19 --ci-commit-sha $CI_COMMIT_SHA --ci-project-path group/project --project-access-token $PROJECT_ACCESS_TOKEN --dry-run
