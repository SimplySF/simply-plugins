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
import DeployHappySoupDeployUnpackaged from '../../../../../../src/commands/simply/cicd/deploy/happy-soup/deploy-unpackaged.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  deployHappySoup: vi.fn(),
}));

describe('deploy happy-soup deploy-unpackaged', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requires --ci-job-token', async () => {
    await expect(DeployHappySoupDeployUnpackaged.run(['--target-org', 'my-org'])).rejects.toThrow(/ci-job-token/i);
  });

  it('wires flags through to deployHappySoup with the correct stage', async () => {
    vi.mocked(deployHappySoup).mockResolvedValue(undefined);

    await DeployHappySoupDeployUnpackaged.run([
      '--ci-job-token',
      'tok',
      '--target-org',
      'my-org',
      '--deploy-config-file',
      'deployment-configs/uat.json',
    ]);

    expect(deployHappySoup).toHaveBeenCalledWith(
      expect.objectContaining({
        stage: 'deploy-unpackaged',
        ciJobToken: 'tok',
        alias: 'my-org',
        deployConfigFile: 'deployment-configs/uat.json',
      }),
    );
  });
});
