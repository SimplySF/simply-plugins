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

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execCmd, TestSession } from '@salesforce/cli-plugins-testkit';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { DependencySyncResult } from './../../../../../src/commands/simply/package/dependencies/sync.js';

describe('simply package dependencies sync', () => {
  let session: TestSession;

  /** Set a project file's one dependency to `lib` at this version. */
  function setVersion(projectJsonPath: string, version: string): void {
    const alias = `lib@${version}`;
    const project = {
      packageDirectories: [
        {
          path: 'force-app',
          default: true,
          package: 'my-app',
          versionNumber: '1.0.0.NEXT',
          dependencies: [{ package: alias }],
        },
      ],
      packageAliases: { [alias]: `04t${version.replace(/\W/g, '').padStart(12, '0')}AAA` },
    };
    fs.writeFileSync(projectJsonPath, JSON.stringify(project, null, 2));
  }

  beforeAll(async () => {
    // No org flags on this command, so the session needs no dev hub and no scratch org.
    session = await TestSession.create({ devhubAuthStrategy: 'NONE', project: { name: 'sync-project' } });
  });

  it('should match a tag in a git repository', () => {
    const repo = path.join(session.dir, 'source');
    fs.mkdirSync(repo);
    const git = (...args: string[]): string =>
      execFileSync('git', ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', ...args], {
        cwd: repo,
        encoding: 'utf-8',
      });
    git('init', '--quiet', '--initial-branch', 'main');
    setVersion(path.join(repo, 'sfdx-project.json'), '2.0.0-1');
    git('add', '.');
    git('commit', '--quiet', '-m', 'initial');
    git('tag', 'v2');
    const projectJsonPath = path.join(session.project.dir, 'sfdx-project.json');
    setVersion(projectJsonPath, '1.0.0-1');

    const output = execCmd<DependencySyncResult>(
      `simply package dependencies sync --source ${pathToFileURL(repo).href} --source-ref v2 --json`,
      { ensureExitCode: 0 },
    ).jsonOutput;

    expect(output!.result).toMatchObject({
      written: true,
      rows: [{ package: 'lib', from: '1.0.0-1', to: '2.0.0-1', status: 'Updated' }],
    });
    expect(fs.readFileSync(projectJsonPath, 'utf-8')).toContain('"package": "lib@2.0.0-1"');
  });

  afterAll(async () => {
    await session?.clean();
  });
});
