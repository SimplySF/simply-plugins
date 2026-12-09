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

import fs from 'node:fs/promises';
import os from 'node:os';
import { Env } from '@salesforce/kit';
import { SfCommand, Flags } from '@salesforce/sf-plugins-core';
import { Messages } from '@salesforce/core';
import { confirm, requireConnection, targetOrgFlags } from '@simplysf/simply-plugin-kit';
import {
  removeInstalledPackageComponents,
  type RemoveComponentResult,
  type RemoveInstalledPackageComponentsResult,
} from '@simplysf/simply-package-core';
import { manifestSelectors } from '../../../../common/manifestSelectors.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-package', 'simply.package.component.remove');

/** simply-package-core's own default, which it doesn't export. Ten at once removed cleanly in a scratch org. */
const DEFAULT_CONCURRENCY = 5;

export type { RemoveComponentResult, RemoveInstalledPackageComponentsResult };

/** Without a terminal, how often at most a progress line is printed while the removals run. */
const PROGRESS_LINE_INTERVAL_MS = 10_000;

type RemovalProgress = {
  /** `sent` of `total` Remove requests have returned (simply-package-core's `onRemoveSent`). */
  sent: (sent: number, total: number) => void;
  /** The removal is over, or failed: clear whatever is still on screen. */
  stop: () => void;
};

const writeLine = (line: string): void => {
  process.stderr.write(`${line}${os.EOL}`);
};

const STATUS_LABELS: Record<RemoveComponentResult['status'], string> = {
  removed: 'Removed',
  'would-remove': 'Would remove',
  'not-in-package': 'Not in package',
  failed: 'Failed',
};

/**
 * Removes components from an installed no-namespace unlocked package without deleting them from
 * the org: what Setup's Remove link on the package's View Components page does. A dry run resolves
 * everything and shows the plan before the prompt; the work is simply-package-core's
 * `removeInstalledPackageComponents` (see design 0072).
 */
export default class PackageComponentRemove extends SfCommand<RemoveInstalledPackageComponentsResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    ...SfCommand.baseFlags,
    ...targetOrgFlags,
    package: Flags.string({
      summary: messages.getMessage('flags.package.summary'),
      description: messages.getMessage('flags.package.description'),
      char: 'p',
      required: true,
    }),
    component: Flags.string({
      summary: messages.getMessage('flags.component.summary'),
      description: messages.getMessage('flags.component.description'),
      char: 'c',
      multiple: true,
      exactlyOne: ['component', 'manifest'],
    }),
    manifest: Flags.file({
      summary: messages.getMessage('flags.manifest.summary'),
      description: messages.getMessage('flags.manifest.description'),
      char: 'x',
      exists: true,
      exactlyOne: ['component', 'manifest'],
    }),
    concurrency: Flags.integer({
      summary: messages.getMessage('flags.concurrency.summary'),
      description: messages.getMessage('flags.concurrency.description'),
      default: DEFAULT_CONCURRENCY,
      min: 1,
      max: 10,
    }),
    'dry-run': Flags.boolean({
      summary: messages.getMessage('flags.dry-run.summary'),
      default: false,
    }),
    'no-prompt': Flags.boolean({
      summary: messages.getMessage('flags.no-prompt.summary'),
      default: false,
    }),
  };

  /**
   * @returns The resolved package and one result per distinct component. With `--dry-run`, or when
   * the prompt is declined, the results are the plan. Sets `process.exitCode = 1` when any removal
   * failed.
   */
  public async run(): Promise<RemoveInstalledPackageComponentsResult> {
    const { flags } = await this.parse(PackageComponentRemove);
    const dryRun = flags['dry-run'];

    const canPrompt = !flags['no-prompt'] && !this.jsonEnabled() && Boolean(process.stdin.isTTY);
    if (!dryRun && !flags['no-prompt'] && !canPrompt) {
      throw messages.createError('errors.cannotPrompt');
    }

    const components = flags.manifest
      ? manifestSelectors(await fs.readFile(flags.manifest, 'utf-8'))
      : (flags.component ?? []);
    const connection = requireConnection(flags);
    const org = flags['target-org'].getUsername() ?? connection.getUsername() ?? '';

    // Resolve everything first, so a bad selector fails before anyone is asked anything, and the
    // prompt can say exactly what will be removed.
    this.spinner.start(messages.getMessage('info.resolving'));
    const plan = await removeInstalledPackageComponents({
      connection,
      package: flags.package,
      components,
      dryRun: true,
    });
    this.spinner.stop();

    this.styledHeader(messages.getMessage('info.header', [plan.package.name, plan.package.id]));
    this.showResults(plan.results);

    const toRemove = plan.results.filter((result) => result.status === 'would-remove').length;
    if (dryRun) {
      this.info(messages.getMessage('info.dryRunSummary', [toRemove, plan.results.length - toRemove]));
      return plan;
    }
    if (toRemove === 0) {
      this.info(messages.getMessage('info.nothingToRemove'));
      return plan;
    }
    if (canPrompt && !(await this.confirmRemoval(toRemove, plan.package.name, org))) {
      this.info(messages.getMessage('info.cancelled'));
      return plan;
    }

    const progress = this.removalProgress(toRemove);
    let result: RemoveInstalledPackageComponentsResult;
    try {
      result = await removeInstalledPackageComponents({
        connection,
        package: plan.package.id,
        components,
        concurrency: flags.concurrency,
        onRemoveSent: (sent, total) => progress.sent(sent, total),
      });
    } finally {
      progress.stop();
    }

    this.showResults(result.results);
    const count = (status: RemoveComponentResult['status']): number =>
      result.results.filter((entry) => entry.status === status).length;
    const failed = count('failed');
    this.info(messages.getMessage('info.summary', [count('removed'), count('not-in-package'), failed]));
    if (failed > 0) {
      process.exitCode = 1;
    }
    return result;
  }

  /**
   * Asks before removing. Overridable (protected, not `private`) so tests can stub it instead of
   * driving the real terminal prompt.
   */
  // eslint-disable-next-line class-methods-use-this
  protected async confirmRemoval(count: number, packageName: string, org: string): Promise<boolean> {
    return confirm({ message: messages.getMessage('prompt.confirm', [count, packageName, org]), ms: 60_000 });
  }

  /**
   * Shows the removal's progress. In a terminal: a progress bar that advances as each Remove request
   * returns, then a spinner while the reload verifies them. Otherwise (CI, `--json`, or
   * `SF_USE_PROGRESS_BAR=false`): a plain line on stderr at most every 10 seconds and when the last
   * request returns. These are written to stderr directly, because the command's own loggers are
   * silent under `--json`, and a long CI run should still show it's moving. Stdout stays pure JSON.
   */
  private removalProgress(planned: number): RemovalProgress {
    const useBar =
      Boolean(process.stdin.isTTY) && !this.jsonEnabled() && new Env().getBoolean('SF_USE_PROGRESS_BAR', true);
    let verifying = false;
    const startVerifying = (): void => {
      verifying = true;
      if (useBar) {
        this.progress.finish();
        this.spinner.start(messages.getMessage('info.verifying'));
      } else {
        writeLine(messages.getMessage('info.verifying'));
      }
    };

    if (useBar) {
      this.progress.start(
        planned,
        {},
        { title: messages.getMessage('info.progressTitle'), format: '%s | {bar} | {value}/{total}' },
      );
      return {
        sent: (sent, total): void => {
          this.progress.setTotal(total);
          this.progress.update(sent);
          if (sent === total) startVerifying();
        },
        stop: (): void => {
          if (verifying) this.spinner.stop();
          else this.progress.stop();
        },
      };
    }

    writeLine(messages.getMessage('info.removing', [planned]));
    let lastLine = Date.now();
    return {
      sent: (sent, total): void => {
        if (sent === total || Date.now() - lastLine >= PROGRESS_LINE_INTERVAL_MS) {
          writeLine(messages.getMessage('info.progress', [sent, total]));
          lastLine = Date.now();
        }
        if (sent === total) startVerifying();
      },
      stop: (): void => {},
    };
  }

  private showResults(results: RemoveComponentResult[]): void {
    this.table({
      data: results.map((result) => ({
        selector: result.selector,
        name: result.component?.label ?? '',
        type: result.component?.typeLabel ?? '',
        id: result.id,
        status: STATUS_LABELS[result.status],
        error: result.error ?? '',
      })),
      columns: [
        { key: 'selector', name: 'COMPONENT' },
        { key: 'name', name: 'NAME' },
        { key: 'type', name: 'TYPE' },
        { key: 'id', name: 'ID' },
        { key: 'status', name: 'STATUS' },
        ...(results.some((result) => result.error) ? [{ key: 'error' as const, name: 'ERROR' }] : []),
      ],
    });
  }
}
