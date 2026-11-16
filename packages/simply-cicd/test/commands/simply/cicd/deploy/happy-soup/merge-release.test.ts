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

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { deployHappySoup } from '@simplysf/simply-cicd-core';
import DeployHappySoupMergeRelease from '../../../../../../src/commands/simply/cicd/deploy/happy-soup/merge-release.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  deployHappySoup: vi.fn(),
}));

const requiredFlags = [
  '--ci-commit-ref-name',
  'release/2026-10-19',
  '--ci-commit-sha',
  'abc123',
  '--ci-project-path',
  'group/project',
  '--project-access-token',
  'tok',
];

describe('deploy happy-soup merge-release', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);
  });

  it('requires the release branch, deployed commit, project, and token', async () => {
    await expect(DeployHappySoupMergeRelease.run([])).rejects.toThrow(/ci-commit-ref-name/i);
    await expect(DeployHappySoupMergeRelease.run(requiredFlags.slice(0, 2))).rejects.toThrow(/ci-commit-sha/i);
  });

  it('wires the required flags and defaults through to the merge-release stage', async () => {
    await DeployHappySoupMergeRelease.run(requiredFlags);

    expect(deployHappySoup).toHaveBeenCalledWith({
      stage: 'merge-release',
      debug: false,
      ciCommitRefName: 'release/2026-10-19',
      ciCommitSha: 'abc123',
      ciProjectPath: 'group/project',
      projectAccessToken: 'tok',
      targetBranch: undefined,
      mergeRequestIid: undefined,
      squash: false,
      removeSourceBranch: false,
      wait: '10',
      dryRun: false,
      vcsHost: undefined,
      vcsProvider: 'gitlab',
    });
  });

  it('passes the optional flags through', async () => {
    await DeployHappySoupMergeRelease.run([
      ...requiredFlags,
      '--target-branch',
      'main',
      '--merge-request-iid',
      '42',
      '--squash',
      '--remove-source-branch',
      '--wait',
      '3',
      '--dry-run',
      '--vcs-provider',
      'github',
      '--vcs-host',
      'github.example.com',
    ]);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({
        targetBranch: 'main',
        mergeRequestIid: '42',
        squash: true,
        removeSourceBranch: true,
        wait: '3',
        dryRun: true,
        vcsProvider: 'github',
        vcsHost: 'github.example.com',
      }),
    );
  });

  it('rejects a merge request number or wait below 1', async () => {
    await expect(DeployHappySoupMergeRelease.run([...requiredFlags, '--merge-request-iid', '0'])).rejects.toThrow(
      /merge-request-iid/,
    );
    await expect(DeployHappySoupMergeRelease.run([...requiredFlags, '--wait', '0'])).rejects.toThrow(/wait/);
    expect(deployHappySoup).not.toHaveBeenCalled();
  });
});
