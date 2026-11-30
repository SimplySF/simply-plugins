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
import { select } from '@simplysf/simply-plugin-kit';
import {
  updatePackageDependencies,
  type DependencyUpdateEvent,
  type DependencyUpdateMode,
  type DependencyUpdateStage,
  type PackageDependenciesManageResult,
  type VersionChoice,
} from '@simplysf/simply-package-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-package', 'simply.package.dependencies.manage');

export type { PackageDependenciesManageResult };

/** The spinner text for each of the engine's two slow stages. */
const STAGE_MESSAGES: Record<DependencyUpdateStage, string> = {
  'analyzing-project': 'info.analyzingDependencies',
  'loading-dev-hub': 'info.loadingDevHubData',
};

/**
 * Interactively updates package dependency versions in sfdx-project.json by querying the Dev
 * Hub for available versions. Supports interactive selection or automatic update to the latest
 * released or latest build version.
 *
 * The work is simply-package-core's `updatePackageDependencies`; this command supplies the
 * messages, the spinner, and the prompt.
 */
export default class PackageDependenciesManage extends SfCommand<PackageDependenciesManageResult[]> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');
  public static readonly requiresProject = true;

  public static readonly flags = {
    ...SfCommand.baseFlags,
    branch: Flags.string({
      summary: messages.getMessage('flags.branch.summary'),
      description: messages.getMessage('flags.branch.description'),
      char: 'b',
    }),
    'update-to-released': Flags.boolean({
      summary: messages.getMessage('flags.update-to-released.summary'),
      description: messages.getMessage('flags.update-to-released.description'),
      default: false,
      exclusive: ['update-to-latest'],
    }),
    'update-to-latest': Flags.boolean({
      summary: messages.getMessage('flags.update-to-latest.summary'),
      description: messages.getMessage('flags.update-to-latest.description'),
      default: false,
      exclusive: ['update-to-released'],
    }),
    'api-version': Flags.orgApiVersion(),
    'target-dev-hub': Flags.requiredHub(),
  };

  /** @returns A per-package-directory summary of the changes made (or proposed and applied). */
  public async run(): Promise<PackageDependenciesManageResult[]> {
    const { flags } = await this.parse(PackageDependenciesManage);

    const mode: DependencyUpdateMode = flags['update-to-released']
      ? 'released'
      : flags['update-to-latest']
        ? 'latest'
        : 'interactive';

    return updatePackageDependencies({
      connection: flags['target-dev-hub'].getConnection(flags['api-version']),
      project: this.project!,
      mode,
      branch: flags.branch,
      selectVersion: ({ packageDisplayName, choices }) =>
        this.promptForVersion(messages.getMessage('prompt.selectVersion', [packageDisplayName]), choices),
      onStage: (stage, status) => {
        if (status === 'started') this.spinner.start(messages.getMessage(STAGE_MESSAGES[stage]));
        else this.spinner.stop();
      },
      onDependency: (event) => this.report(event),
    });
  }

  /**
   * Prompt the user to interactively select a version. Overridable (protected, not `private`)
   * so tests can stub it instead of driving the real terminal prompt.
   *
   * @returns The `value` of the selected {@link VersionChoice}.
   */
  // eslint-disable-next-line class-methods-use-this
  protected async promptForVersion(message: string, choices: VersionChoice[]): Promise<string> {
    return select({ message, options: choices.map(({ value, name }) => ({ value, label: name })), maxItems: 8 });
  }

  /** Prints what happened to one dependency, exactly as the command always has. */
  private report(event: DependencyUpdateEvent): void {
    const name = event.dependencyDisplayName;
    switch (event.kind) {
      case 'not-managed':
        this.info('');
        this.info(messages.getMessage('info.dependencyNotManagedByDevHub', [name]));
        return;
      case 'reviewing':
        this.info('');
        this.info(messages.getMessage('info.reviewingDependency', [name]));
        this.info('');
        return;
      case 'no-alternatives':
        this.info(messages.getMessage('info.noAlternatesFound', [name]));
        return;
      case 'ignored':
        this.info(messages.getMessage('info.versionIgnored', [name]));
        break;
      case 'selected':
        this.info(messages.getMessage('info.versionSelected', [name, event.newAlias]));
        break;
    }
    this.info('');
    this.info('*'.repeat(88));
    this.info('');
  }
}
