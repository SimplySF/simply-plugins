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

import { SfCommand, Flags } from '@salesforce/sf-plugins-core';
import { Messages } from '@salesforce/core';
import { syncPackageDependencies, type DependencySyncResult } from '@simplysf/simply-package-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-package', 'simply.package.dependencies.sync');

export type { DependencySyncResult };

/**
 * Gives a project the package versions another project uses, read from that project's
 * `sfdx-project.json` in a local folder or a git repository.
 *
 * The work is simply-package-core's `syncPackageDependencies`; this command supplies the messages
 * and the table.
 */
export default class PackageDependenciesSync extends SfCommand<DependencySyncResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');
  public static readonly requiresProject = true;

  public static readonly flags = {
    source: Flags.string({
      summary: messages.getMessage('flags.source.summary'),
      description: messages.getMessage('flags.source.description'),
      char: 's',
      required: true,
    }),
    'source-ref': Flags.string({
      summary: messages.getMessage('flags.source-ref.summary'),
      description: messages.getMessage('flags.source-ref.description'),
    }),
    'source-path': Flags.string({
      summary: messages.getMessage('flags.source-path.summary'),
      description: messages.getMessage('flags.source-path.description'),
    }),
    'source-package': Flags.string({
      summary: messages.getMessage('flags.source-package.summary'),
      description: messages.getMessage('flags.source-package.description'),
    }),
    package: Flags.string({
      summary: messages.getMessage('flags.package.summary'),
      description: messages.getMessage('flags.package.description'),
      char: 'p',
      multiple: true,
    }),
    'upgrade-only': Flags.boolean({
      summary: messages.getMessage('flags.upgrade-only.summary'),
      description: messages.getMessage('flags.upgrade-only.description'),
      default: false,
    }),
    'add-missing': Flags.boolean({
      summary: messages.getMessage('flags.add-missing.summary'),
      description: messages.getMessage('flags.add-missing.description'),
      default: false,
    }),
    'remove-extra': Flags.boolean({
      summary: messages.getMessage('flags.remove-extra.summary'),
      default: false,
    }),
    'dry-run': Flags.boolean({
      summary: messages.getMessage('flags.dry-run.summary'),
      default: false,
    }),
  };

  /** @returns A row per package, where the source was read from, and whether the project file changed. */
  public async run(): Promise<DependencySyncResult> {
    const { flags } = await this.parse(PackageDependenciesSync);

    this.spinner.start(messages.getMessage('info.readingSource', [flags.source]), '', { stdout: true });
    const result = await syncPackageDependencies({
      projectDir: this.project!.getPath(),
      source: flags.source,
      sourceRef: flags['source-ref'],
      sourcePath: flags['source-path'],
      sourcePackage: flags['source-package'],
      packages: flags.package,
      upgradeOnly: flags['upgrade-only'],
      addMissing: flags['add-missing'],
      removeExtra: flags['remove-extra'],
      dryRun: flags['dry-run'],
    });
    this.spinner.stop();

    if (result.rows.length === 0) {
      this.info(messages.getMessage('info.noDependencies'));
      return result;
    }

    this.table({
      data: result.rows.map((row) => ({
        package: row.package,
        directory: row.packageDirectory ?? '',
        from: row.from ?? '',
        to: row.to ?? '',
        status: row.lowerVersion ? messages.getMessage('info.lowerVersion', [row.status]) : row.status,
      })),
      columns: [
        { key: 'package', name: 'PACKAGE' },
        { key: 'directory', name: 'DIRECTORY' },
        { key: 'from', name: 'FROM' },
        { key: 'to', name: 'TO' },
        { key: 'status', name: 'STATUS' },
      ],
    });
    this.info(this.outcome(result, flags['dry-run']));

    return result;
  }

  /** The closing line: whether `sfdx-project.json` changed, or would have. */
  // eslint-disable-next-line class-methods-use-this
  private outcome({ rows, written }: DependencySyncResult, dryRun: boolean): string {
    if (written) return messages.getMessage('info.written');
    const wouldChange = dryRun && rows.some((row) => row.status.startsWith('Would'));
    return messages.getMessage(wouldChange ? 'info.dryRun' : 'info.unchanged');
  }
}
