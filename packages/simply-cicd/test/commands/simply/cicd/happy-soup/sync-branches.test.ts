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
import {
  loadReleaseConfig,
  parseReleaseConfig,
  syncEnvironmentBranches,
  type BranchSyncResult,
} from '@simplysf/simply-cicd-core';
import HappySoupSyncBranches from '../../../../../src/commands/simply/cicd/happy-soup/sync-branches.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  loadReleaseConfig: vi.fn(),
  syncEnvironmentBranches: vi.fn(),
}));

const SHA = 'a'.repeat(40);

const config = parseReleaseConfig({ branchSync: [{ targets: ['environment/ldvtest', 'environment/uat'] }] });

const requiredFlags = [
  '--ci-commit-ref-name',
  'environment/production',
  '--ci-commit-sha',
  SHA,
  '--ci-project-path',
  'group/project',
  '--project-access-token',
  'tok',
];

function result(statuses: Array<BranchSyncResult['targets'][number]['status']>): BranchSyncResult {
  return {
    source: 'environment/production',
    sourceSha: SHA,
    configured: true,
    targets: statuses.map((status, index) => ({
      target: index === 0 ? 'environment/ldvtest' : 'environment/uat',
      status,
      commits: 2,
      ...(status === 'Blocked' ? { detail: 'conflicts', mergeRequest: { iid: 7, title: 'Sync' } } : {}),
    })),
  };
}

describe('simply cicd happy-soup sync-branches', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(loadReleaseConfig).mockReturnValue({ config });
    vi.mocked(syncEnvironmentBranches).mockResolvedValue(result(['Merged', 'Up to date']));
  });

  it('requires the pushed branch, commit, project, and token', async () => {
    await expect(HappySoupSyncBranches.run([])).rejects.toThrow(/ci-commit-ref-name/i);
    await expect(HappySoupSyncBranches.run(requiredFlags.slice(0, 2))).rejects.toThrow(/ci-commit-sha/i);
    expect(syncEnvironmentBranches).not.toHaveBeenCalled();
  });

  it('passes the configured rules, the pushed commit, and the defaults through', async () => {
    const synced = await HappySoupSyncBranches.run(requiredFlags);

    expect(synced.targets).toHaveLength(2);
    expect(syncEnvironmentBranches).toHaveBeenCalledWith(
      expect.objectContaining({
        rules: [{ source: 'environment/production', targets: ['environment/ldvtest', 'environment/uat'] }],
        sourceBranch: 'environment/production',
        sourceSha: SHA,
        pipelineUrl: undefined,
        waitMinutes: 10,
        dryRun: false,
      }),
    );
    const [{ vcs }] = vi.mocked(syncEnvironmentBranches).mock.calls[0];
    expect(vcs.project).toBe('group/project');
    expect(vcs.provider.kind).toBe('gitlab');
  });

  it('passes the optional flags through', async () => {
    await HappySoupSyncBranches.run([
      ...requiredFlags,
      '--ci-pipeline-url',
      'https://gitlab.example.com/g/p/-/pipelines/1',
      '--config',
      'other/release.json',
      '--wait',
      '3',
      '--dry-run',
      '--vcs-provider',
      'github',
    ]);

    expect(loadReleaseConfig).toHaveBeenCalledWith(expect.objectContaining({ configPath: 'other/release.json' }));
    expect(syncEnvironmentBranches).toHaveBeenCalledWith(
      expect.objectContaining({
        pipelineUrl: 'https://gitlab.example.com/g/p/-/pipelines/1',
        waitMinutes: 3,
        dryRun: true,
      }),
    );
    expect(vi.mocked(syncEnvironmentBranches).mock.calls[0][0].vcs.provider.kind).toBe('github');
  });

  it('fails the job, naming the stuck targets, when any target is blocked or failed', async () => {
    vi.mocked(syncEnvironmentBranches).mockResolvedValue(result(['Merged', 'Blocked']));

    await expect(HappySoupSyncBranches.run(requiredFlags)).rejects.toThrow(
      /1 target\(s\) couldn't be synced: environment\/uat/,
    );
  });

  it('succeeds when no rule names the pushed branch', async () => {
    vi.mocked(syncEnvironmentBranches).mockResolvedValue({
      source: 'feature/x',
      sourceSha: SHA,
      configured: false,
      targets: [],
    });

    await expect(HappySoupSyncBranches.run(requiredFlags)).resolves.toMatchObject({ configured: false });
  });

  it('rejects a wait below 1', async () => {
    await expect(HappySoupSyncBranches.run([...requiredFlags, '--wait', '0'])).rejects.toThrow(/wait/);
    expect(syncEnvironmentBranches).not.toHaveBeenCalled();
  });
});
