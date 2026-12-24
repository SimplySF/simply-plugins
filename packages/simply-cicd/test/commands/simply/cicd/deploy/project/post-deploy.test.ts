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
import DeployProjectPostDeploy from '../../../../../../src/commands/simply/cicd/deploy/project/post-deploy.js';

vi.mock('@simplysf/simply-cicd-core', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@simplysf/simply-cicd-core')>()),
  deployProject: vi.fn(),
}));

describe('deploy project post-deploy', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requires --ci-job-token', async () => {
    await expect(DeployProjectPostDeploy.run(['--target-org', 'my-org'])).rejects.toThrow(/ci-job-token/i);
  });

  it('wires flags through to deployProject with the correct stage', async () => {
    vi.mocked(deployProject).mockResolvedValue(undefined);

    await DeployProjectPostDeploy.run([
      '--ci-job-token',
      'tok',
      '--target-org',
      'my-org',
      '--vcs-host',
      'gitlab.example.com',
    ]);

    expect(deployProject).toHaveBeenCalledWith(
      expect.objectContaining({
        stage: 'post-deploy',
        ciJobToken: 'tok',
        alias: 'my-org',
        vcsHost: 'gitlab.example.com',
        vcsProvider: 'gitlab',
      }),
    );
  });
});
