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
import { deployProject } from '@simplysf/simply-cicd-core';
import DeployProjectInstallPackaged from '../../../../../../src/commands/simply/cicd/deploy/project/install-packaged.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  deployProject: vi.fn(),
}));

describe('deploy project install-packaged', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requires --ci-job-token', async () => {
    await expect(DeployProjectInstallPackaged.run(['--target-org', 'my-org'])).rejects.toThrow(/ci-job-token/i);
  });

  it('wires flags through to deployProject, defaulting install-type to Upgrade', async () => {
    vi.mocked(deployProject).mockResolvedValue(undefined);

    await DeployProjectInstallPackaged.run([
      '--ci-job-token',
      'tok',
      '--target-org',
      'my-org',
      '--subscriber-package-version-id',
      '04tXXX',
    ]);

    expect(deployProject).toHaveBeenCalledWith(
      expect.objectContaining({
        stage: 'install-packaged',
        ciJobToken: 'tok',
        alias: 'my-org',
        subscriberPackageVersionId: '04tXXX',
        installType: 'Upgrade',
        upgradeType: 'Mixed',
      }),
    );
  });

  it('accepts an explicit --upgrade-type', async () => {
    vi.mocked(deployProject).mockResolvedValue(undefined);

    await DeployProjectInstallPackaged.run([
      '--ci-job-token',
      'tok',
      '--target-org',
      'my-org',
      '--upgrade-type',
      'Delete',
    ]);

    expect(deployProject).toHaveBeenCalledWith(expect.objectContaining({ upgradeType: 'Delete' }));
  });

  it('accepts an explicit --install-type', async () => {
    vi.mocked(deployProject).mockResolvedValue(undefined);

    await DeployProjectInstallPackaged.run([
      '--ci-job-token',
      'tok',
      '--target-org',
      'my-org',
      '--install-type',
      'Delta',
    ]);

    expect(deployProject).toHaveBeenCalledWith(expect.objectContaining({ installType: 'Delta' }));
  });

  it('passes the post-install script flags through', async () => {
    vi.mocked(deployProject).mockResolvedValue(undefined);

    await DeployProjectInstallPackaged.run([
      '--ci-job-token',
      'tok',
      '--target-org',
      'my-org',
      '--rerun-post-install',
      'core',
      '--rerun-post-install',
      'billing',
      '--tests',
      'MyTest',
    ]);

    expect(deployProject).toHaveBeenCalledWith(
      expect.objectContaining({
        postInstallProgressFile: 'POST_INSTALL_PROGRESS.json',
        rerunPostInstall: ['core', 'billing'],
        testLevel: 'RunLocalTests',
        tests: 'MyTest',
      }),
    );
  });
});
