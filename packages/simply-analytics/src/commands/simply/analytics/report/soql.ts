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

import { access, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { type Connection, Messages } from '@salesforce/core';
import { Flags, SfCommand } from '@salesforce/sf-plugins-core';
import {
  chainResolvers,
  orgSchemaResolver,
  parseReport,
  projectSchemaResolver,
  readOrgReport,
  reportToSoql,
  type ReportDefinition,
  type ReportSoqlResult,
} from '@simplysf/simply-analytics-core';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-analytics', 'simply.analytics.report.soql');

export type ReportSoqlCommandResult = ReportSoqlResult & {
  /** Where the query was written, with `--output-file`. */
  outputFile?: string;
};

/** The SFDX project directory containing `directory`: the nearest one with an sfdx-project.json. */
async function projectDirFrom(directory: string): Promise<string | undefined> {
  for (let current = path.resolve(directory); ; current = path.dirname(current)) {
    try {
      // eslint-disable-next-line no-await-in-loop -- each step depends on the one before
      await access(path.join(current, 'sfdx-project.json'));
      return current;
    } catch {
      if (path.dirname(current) === current) return undefined;
    }
  }
}

async function readReportFile(file: string): Promise<ReportDefinition> {
  let xml: string;
  try {
    xml = await readFile(file, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw messages.createError('error.fileNotFound', [file]);
    }
    throw messages.createError('error.unreadableFile', [file, (error as Error).message]);
  }
  return parseReport(xml);
}

export default class ReportSoql extends SfCommand<ReportSoqlCommandResult> {
  public static readonly summary = messages.getMessage('summary');
  public static readonly description = messages.getMessage('description');
  public static readonly examples = messages.getMessages('examples');

  public static readonly flags = {
    file: Flags.file({ char: 'f', summary: messages.getMessage('flags.file.summary'), exactlyOne: ['file', 'report'] }),
    report: Flags.string({
      char: 'r',
      summary: messages.getMessage('flags.report.summary'),
      exactlyOne: ['file', 'report'],
    }),
    'target-org': Flags.optionalOrg({ char: 'o', summary: messages.getMessage('flags.target-org.summary') }),
    'api-version': Flags.orgApiVersion(),
    aggregate: Flags.boolean({ summary: messages.getMessage('flags.aggregate.summary'), default: false }),
    strict: Flags.boolean({ summary: messages.getMessage('flags.strict.summary'), default: false }),
    'output-file': Flags.string({ summary: messages.getMessage('flags.output-file.summary') }),
  };

  public async run(): Promise<ReportSoqlCommandResult> {
    const { flags } = await this.parse(ReportSoql);
    const connection: Connection | undefined = flags['target-org']?.getConnection(flags['api-version']);

    let report: ReportDefinition;
    let projectDir: string | undefined;
    if (flags.file) {
      report = await readReportFile(flags.file);
      projectDir = await projectDirFrom(path.dirname(path.resolve(flags.file)));
    } else {
      if (!connection) throw messages.createError('error.orgRequired');
      report = await readOrgReport(connection, flags.report as string);
      projectDir = await projectDirFrom(process.cwd());
    }

    // A file is converted as its project describes it, and the org fills in the rest. A report read
    // from the org is converted as the org describes it.
    const project = projectDir ? projectSchemaResolver(projectDir) : undefined;
    const org = connection ? orgSchemaResolver(connection) : undefined;
    const resolver = flags.file ? chainResolvers(project, org) : chainResolvers(org, project);
    const result = await reportToSoql(report, { resolver, aggregate: flags.aggregate });

    if (flags.strict && result.warnings.length > 0) {
      throw messages.createError('error.strict', [
        result.warnings.length,
        result.warnings.map((warning) => `${warning.element}: ${warning.message}`).join('; '),
      ]);
    }
    for (const warning of result.warnings) this.warn(`${warning.element}: ${warning.message}`);
    for (const notice of result.notices) this.logToStderr(messages.getMessage('info.notice', [notice]));

    const outputFile = flags['output-file'];
    if (outputFile) {
      await writeFile(outputFile, `${result.soql}\n`);
      this.logToStderr(messages.getMessage('info.wroteFile', [outputFile]));
    } else {
      this.log(result.soql);
    }
    return { ...result, ...(outputFile ? { outputFile } : {}) };
  }
}
