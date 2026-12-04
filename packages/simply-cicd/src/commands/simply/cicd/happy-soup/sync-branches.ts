/*
 * Copyright (c) 2026, SimplySF.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { Messages, SfError } from '@salesforce/core';
import { Flags, SfCommand } from '@salesforce/sf-plugins-core';
import {
  branchSyncFailed,
  createVcsProvider,
  DEFAULT_MERGE_WAIT_MINUTES,
  loadReleaseConfig,
  syncEnvironmentBranches,
  type BranchSyncResult,
} from '@simplysf/simply-cicd-core';
import { vcsFlags } from '../../../../common/deploy/flags.js';
import { releaseConfigFlags, repositoryRoot } from '../../../../common/happySoup/flags.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-cicd', 'simply.cicd.happy-soup.sync-branches');

export type HappySoupSyncBranchesResult = BranchSyncResult;

/**
 * Merges a pushed branch into the environment branches `branchSync` in config/release.json names.
 * See docs/design/0075-happy-soup-branch-sync.md.
 */
export default class HappySoupSyncBranches extends SfCommand<HappySoupSyncBranchesResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');
  public static readonly enableJsonFlag = true;

  public static readonly flags = {
    ...SfCommand.baseFlags,
    'ci-commit-ref-name': Flags.string({
      summary: messages.getMessage('flags.ci-commit-ref-name.summary'),
      required: true,
      env: 'SIMPLY_CICD_CI_COMMIT_REF_NAME',
    }),
    'ci-commit-sha': Flags.string({
      summary: messages.getMessage('flags.ci-commit-sha.summary'),
      required: true,
      env: 'SIMPLY_CICD_CI_COMMIT_SHA',
    }),
    'ci-project-path': Flags.string({
      summary: messages.getMessage('flags.ci-project-path.summary'),
      required: true,
      env: 'SIMPLY_CICD_CI_PROJECT_PATH',
    }),
    'project-access-token': Flags.string({
      summary: messages.getMessage('flags.project-access-token.summary'),
      required: true,
      env: 'SIMPLY_CICD_PROJECT_ACCESS_TOKEN',
    }),
    'ci-pipeline-url': Flags.string({
      summary: messages.getMessage('flags.ci-pipeline-url.summary'),
      env: 'SIMPLY_CICD_CI_PIPELINE_URL',
    }),
    config: releaseConfigFlags.config,
    wait: Flags.integer({
      summary: messages.getMessage('flags.wait.summary'),
      min: 1,
      default: DEFAULT_MERGE_WAIT_MINUTES,
      env: 'SIMPLY_CICD_MERGE_WAIT',
    }),
    'dry-run': Flags.boolean({
      summary: messages.getMessage('flags.dry-run.summary'),
      default: false,
      env: 'SIMPLY_CICD_DRY_RUN',
    }),
    ...vcsFlags,
  };

  public async run(): Promise<HappySoupSyncBranchesResult> {
    const { flags } = await this.parse(HappySoupSyncBranches);
    const { config } = loadReleaseConfig({ configPath: flags.config, stopAt: await repositoryRoot() });

    const result = await syncEnvironmentBranches({
      vcs: {
        provider: createVcsProvider(flags['vcs-provider'], {
          host: flags['vcs-host'],
          token: flags['project-access-token'],
        }),
        // GitLab takes the URL-encoded path in place of the numeric ID, and GitHub's key is the path.
        project: flags['ci-project-path'],
      },
      rules: config.branchSync,
      sourceBranch: flags['ci-commit-ref-name'],
      sourceSha: flags['ci-commit-sha'],
      pipelineUrl: flags['ci-pipeline-url'],
      waitMinutes: flags.wait,
      dryRun: flags['dry-run'],
    });

    this.report(result);
    if (branchSyncFailed(result)) {
      const stuck = result.targets
        .filter((target) => target.status === 'Blocked' || target.status === 'Failed')
        .map((target) => target.target);
      throw SfError.create({
        name: 'BranchSyncStuck',
        message: messages.getMessage('error.stuck', [stuck.length, stuck.join(', ')]),
        exitCode: 1,
        data: result,
      });
    }
    return result;
  }

  private report(result: BranchSyncResult): void {
    if (!result.configured) {
      this.log(messages.getMessage('notConfigured', [result.source]));
      return;
    }
    this.table({
      title: messages.getMessage('tableTitle', [result.source, result.sourceSha.slice(0, 8)]),
      data: result.targets.map((target) => ({
        Target: target.target,
        Status: target.status,
        Commits: target.commits,
        'Merge request': target.mergeRequest ? (target.mergeRequest.webUrl ?? `#${target.mergeRequest.iid}`) : '',
        'Merge commit': target.mergeCommitSha ?? '',
      })),
    });
    for (const target of result.targets) {
      if (!target.detail) {
        continue;
      }
      const line = `${target.target}: ${target.detail}`;
      if (target.status === 'Blocked' || target.status === 'Failed') {
        this.warn(line);
      } else {
        this.log(line);
      }
    }
  }
}
