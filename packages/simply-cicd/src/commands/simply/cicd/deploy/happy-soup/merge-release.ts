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

import { Messages } from '@salesforce/core';
import { Flags, SfCommand } from '@salesforce/sf-plugins-core';
import { DEFAULT_MERGE_WAIT_MINUTES, deployHappySoup } from '@simplysf/simply-cicd-core';
import { debugFlag, vcsFlags } from '../../../../../common/deploy/flags.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-cicd', 'simply.cicd.deploy.happy-soup.merge-release');

/**
 * Merges a happy-soup release branch's merge request into production after the production
 * close-out. See docs/design/0067-happy-soup-merge-release.md.
 */
export default class DeployHappySoupMergeRelease extends SfCommand<void> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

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
    'target-branch': Flags.string({
      summary: messages.getMessage('flags.target-branch.summary'),
      env: 'SIMPLY_CICD_TARGET_BRANCH',
    }),
    // Deliberately not SIMPLY_CICD_CI_MERGE_REQUEST_IID: a pipeline that hoists that one for
    // tag-deployment shouldn't silently choose which merge request this merges.
    'merge-request-iid': Flags.integer({
      summary: messages.getMessage('flags.merge-request-iid.summary'),
      min: 1,
      env: 'SIMPLY_CICD_MERGE_REQUEST_IID',
    }),
    squash: Flags.boolean({
      summary: messages.getMessage('flags.squash.summary'),
      default: false,
      env: 'SIMPLY_CICD_SQUASH',
    }),
    'remove-source-branch': Flags.boolean({
      summary: messages.getMessage('flags.remove-source-branch.summary'),
      default: false,
      env: 'SIMPLY_CICD_REMOVE_SOURCE_BRANCH',
    }),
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
    ...debugFlag,
    ...vcsFlags,
  };

  public async run(): Promise<void> {
    const { flags } = await this.parse(DeployHappySoupMergeRelease);

    await deployHappySoup({
      stage: 'merge-release',
      debug: flags.debug,
      ciCommitRefName: flags['ci-commit-ref-name'],
      ciCommitSha: flags['ci-commit-sha'],
      ciProjectPath: flags['ci-project-path'],
      projectAccessToken: flags['project-access-token'],
      targetBranch: flags['target-branch'],
      mergeRequestIid: flags['merge-request-iid']?.toString(),
      squash: flags.squash,
      removeSourceBranch: flags['remove-source-branch'],
      wait: flags.wait.toString(),
      dryRun: flags['dry-run'],
      vcsHost: flags['vcs-host'],
      vcsProvider: flags['vcs-provider'],
    });
  }
}
