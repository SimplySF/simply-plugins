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

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import PackageDependenciesSync from '../../../../../src/commands/simply/package/dependencies/sync.js';

// The sync engine itself is covered in simply-package-core. These tests pin down the command's
// side: flag mapping, the project it changes, and the result.

type Dependency = { package: string };

describe('simply package dependencies sync', () => {
  let originalCwd: string;
  let root: string;

  /** Write a project whose packages pin these versions, given as `{ 'my-app': ['lib@1.0.0-1'] }`. */
  function writeProject(folder: string, packages: Record<string, string[]>): void {
    const aliases = Object.values(packages)
      .flat()
      .map((alias) => [alias, `04t${alias.replace(/\W/g, '').padStart(12, '0')}AAA`]);
    fs.mkdirSync(path.join(root, folder), { recursive: true });
    fs.writeFileSync(
      path.join(root, folder, 'sfdx-project.json'),
      JSON.stringify({
        packageDirectories: Object.entries(packages).map(([name, dependencies], index) => {
          fs.mkdirSync(path.join(root, folder, name), { recursive: true });
          return {
            path: name,
            default: index === 0,
            package: name,
            versionNumber: '1.0.0.NEXT',
            dependencies: dependencies.map((alias) => ({ package: alias })),
          };
        }),
        packageAliases: Object.fromEntries(aliases) as Record<string, string>,
      }),
    );
  }

  const dependencies = (index = 0): string[] => {
    const text = fs.readFileSync(path.join(root, 'app', 'sfdx-project.json'), 'utf8');
    const project = JSON.parse(text) as { packageDirectories: Array<{ dependencies: Dependency[] }> };
    return project.packageDirectories[index].dependencies.map((dependency) => dependency.package);
  };

  beforeEach(() => {
    originalCwd = process.cwd();
    root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'simply-package-dependencies-sync-')));
    writeProject('app', { one: ['lib@1.0.0-1', 'extra@1.0.0-1'], two: ['lib@1.0.0-1'] });
    writeProject('release/project', { first: ['new@1.0.0-1', 'lib@2.0.0-1'], second: ['lib@3.0.0-1'] });
    process.chdir(path.join(root, 'app'));
  });

  afterEach(() => {
    process.chdir(originalCwd);
    fs.rmSync(root, { recursive: true, force: true });
  });

  const source = ['--source', '../release', '--source-path', 'project', '--source-package', 'first'];

  it('updates only the versions both projects share by default', async () => {
    const result = await PackageDependenciesSync.run(source);

    expect(result.written).toBe(true);
    expect(result.rows.map((row) => [row.package, row.status])).toStrictEqual([
      ['lib', 'Updated'],
      ['extra', 'Not in source'],
      ['lib', 'Updated'],
      ['new', 'Not in this project'],
    ]);
    expect(dependencies(0)).toStrictEqual(['lib@2.0.0-1', 'extra@1.0.0-1']);
    expect(dependencies(1)).toStrictEqual(['lib@2.0.0-1']);
  });

  it('makes a full match of the one package it is given', async () => {
    await PackageDependenciesSync.run([...source, '--package', 'one', '--add-missing', '--remove-extra']);

    expect(dependencies(0)).toStrictEqual(['new@1.0.0-1', 'lib@2.0.0-1']);
    expect(dependencies(1)).toStrictEqual(['lib@1.0.0-1']);
  });

  it('keeps a newer version with --upgrade-only', async () => {
    writeProject('app', { one: ['lib@2.5.0-1'], two: ['lib@1.0.0-1'] });
    const result = await PackageDependenciesSync.run([...source, '--upgrade-only']);

    expect(result.rows.slice(0, 2).map((row) => row.status)).toStrictEqual(['Not an upgrade', 'Updated']);
    expect(dependencies(0)).toStrictEqual(['lib@2.5.0-1']);
    expect(dependencies(1)).toStrictEqual(['lib@2.0.0-1']);
  });

  it('writes nothing with --dry-run', async () => {
    const result = await PackageDependenciesSync.run([...source, '--dry-run']);

    expect(result.written).toBe(false);
    expect(result.rows[0].status).toBe('Would update');
    expect(dependencies(0)).toStrictEqual(['lib@1.0.0-1', 'extra@1.0.0-1']);
  });

  it('passes --source-ref on, which a local folder refuses', async () => {
    await expect(PackageDependenciesSync.run([...source, '--source-ref', 'main'])).rejects.toMatchObject({
      name: 'InvalidSourceRefError',
    });
  });

  it('fails on a conflict, changing nothing', async () => {
    await expect(PackageDependenciesSync.run(source.slice(0, 4))).rejects.toMatchObject({
      name: 'DependencySyncConflictError',
    });
    expect(dependencies(0)).toStrictEqual(['lib@1.0.0-1', 'extra@1.0.0-1']);
  });
});
