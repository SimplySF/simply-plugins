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
import DeployHappySoupInstallPackaged from '../../../../../../src/commands/simply/cicd/deploy/happy-soup/install-packaged.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  deployHappySoup: vi.fn(),
}));

describe('deploy happy-soup install-packaged', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not require --ci-job-token', async () => {
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);

    await DeployHappySoupInstallPackaged.run(['--target-org', 'my-org']);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({
        stage: 'install-packaged',
        alias: 'my-org',
        installType: 'Upgrade',
        upgradeType: 'Mixed',
      }),
    );
  });

  it('accepts an explicit --upgrade-type', async () => {
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);

    await DeployHappySoupInstallPackaged.run(['--target-org', 'my-org', '--upgrade-type', 'Delete']);

    expect(deployHappySoup).toHaveBeenCalledWith(expect.objectContaining({ upgradeType: 'Delete' }));
  });

  it('accepts an explicit --install-type', async () => {
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);

    await DeployHappySoupInstallPackaged.run(['--target-org', 'my-org', '--install-type', 'All']);

    expect(deployHappySoup).toHaveBeenCalledWith(expect.objectContaining({ installType: 'All' }));
  });

  it('passes through the packaging devhub flag', async () => {
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);

    await DeployHappySoupInstallPackaged.run(['--target-org', 'my-org', '--target-dev-hub', 'packaging-devhub']);

    expect(deployHappySoup).toHaveBeenCalledWith(expect.objectContaining({ packagingDevhub: 'packaging-devhub' }));
  });

  it('passes the post-install script flags through', async () => {
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);

    await DeployHappySoupInstallPackaged.run([
      '--ci-job-token',
      'tok',
      '--source-branch-name',
      'release/uat',
      '--target-org',
      'my-org',
      '--rerun-post-install',
      'core',
      '--rerun-post-install',
      'billing',
      '--tests',
      'MyTest',
    ]);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({
        ciJobToken: 'tok',
        sourceBranchName: 'release/uat',
        postInstallProgressFile: 'POST_INSTALL_PROGRESS.json',
        rerunPostInstall: ['core', 'billing'],
        testLevel: 'RunLocalTests',
        tests: 'MyTest',
      }),
    );
  });
});
