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

import { Messages, type Org, StateAggregator } from '@salesforce/core';
import type { Duration } from '@salesforce/kit';
import { Flags, type SfCommand } from '@salesforce/sf-plugins-core';
import type { TechnicalDesignDocumentData } from '@simplysf/simply-document-core';
import { type DocumentedType, OBJECT_CHILD_TYPES, scanProjectWithSpinner } from './scanProject.js';
import { type OrgProgress, OrgRetrieveError, scanOrg } from './scanOrg.js';

Messages.importMessagesDirectoryFromMetaUrl(import.meta.url);
const messages = Messages.loadMessages('@simplysf/simply-document', 'simply.document.source');

/** Flags shared by the commands that document either a source directory or an org. */
export const sourceFlags = {
  directory: Flags.directory({
    summary: messages.getMessage('flags.directory.summary'),
    description: messages.getMessage('flags.directory.description'),
    char: 'd',
    exists: true,
  }),
  'target-org': Flags.optionalOrg({
    summary: messages.getMessage('flags.target-org.summary'),
    description: messages.getMessage('flags.target-org.description'),
  }),
  'api-version': Flags.orgApiVersion(),
  wait: Flags.duration({
    summary: messages.getMessage('flags.wait.summary'),
    char: 'w',
    unit: 'minutes',
    defaultValue: 33,
    min: 1,
  }),
};

/** The parsed values of `sourceFlags`. */
export type SourceFlags = {
  directory?: string;
  'target-org'?: Org;
  'api-version'?: string;
  wait: Duration;
};

/** What a document was generated from, as reported in `--json` output. */
export type DocumentSourceResult =
  { type: 'directory'; directory: string } | { type: 'org'; username?: string; orgId: string };

/** Where to read metadata from. */
export type DocumentSource =
  { type: 'directory'; directory: string } | { type: 'org'; org: Org; apiVersion?: string; waitMinutes: number };

/**
 * Choose between `--directory` and `--target-org`.
 *
 * oclif's `exactlyOne` can't do this. `--target-org` fills itself in from the configured default org,
 * which oclif counts as given, so `--directory` would fail for anyone who has a default org.
 *
 * @param flags - The parsed `sourceFlags`.
 * @param targetOrgIsDefault - Whether `--target-org` came from configuration instead of the command line.
 * @returns The source to read.
 * @throws When both flags were typed, or neither gives a source.
 */
export function resolveSource(flags: SourceFlags, targetOrgIsDefault: boolean): DocumentSource {
  const org = flags['target-org'];
  if (flags.directory !== undefined) {
    if (org && !targetOrgIsDefault) throw messages.createError('error.twoSources');
    return { type: 'directory', directory: flags.directory };
  }
  if (!org) throw messages.createError('error.noSource');
  return { type: 'org', org, apiVersion: flags['api-version'], waitMinutes: flags.wait.minutes };
}

/** Describe a source for `--json` output. */
export function describeSource(source: DocumentSource): DocumentSourceResult {
  return source.type === 'directory'
    ? { type: 'directory', directory: source.directory }
    : { type: 'org', username: source.org.getUsername(), orgId: source.org.getOrgId() };
}

/** The title of a document about an org: the one given, else its alias, else its username. */
export async function orgTitle(org: Org, explicit?: string): Promise<string | undefined> {
  const title = explicit?.trim();
  if (title) return title;
  const username = org.getUsername();
  if (!username) return undefined;
  const { aliases } = await StateAggregator.getInstance();
  return aliases.get(username) ?? username;
}

/**
 * Scan either source under the command's spinner.
 *
 * @param command - The running command, whose spinner and warnings are used.
 * @param source - The source to scan.
 * @param types - The metadata types to document. Default: all of them.
 * @param objectParts - The parts of an object to document. Default: all of them.
 * @returns The scanned metadata.
 */
export async function scanSource(
  command: SfCommand<unknown>,
  source: DocumentSource,
  types?: readonly DocumentedType[],
  objectParts: ReadonlySet<string> = OBJECT_CHILD_TYPES,
): Promise<TechnicalDesignDocumentData> {
  if (source.type === 'directory') {
    return scanProjectWithSpinner(command, source.directory, {
      types: types && [...types, ...(types.includes('CustomObject') ? objectParts : [])],
    });
  }

  const problems: string[] = [];
  command.spinner.start(messages.getMessage('info.readingOrg'));
  try {
    return await scanOrg(source.org.getConnection(source.apiVersion), {
      types,
      objectParts,
      waitMinutes: source.waitMinutes,
      onProgress: (progress) => {
        command.spinner.status = describeProgress(progress);
      },
      onWarning: (problem) => problems.push(problem),
    });
  } catch (error) {
    if (error instanceof OrgRetrieveError) {
      throw messages.createError('error.retrieveFailed', [error.message], [], error);
    }
    if (isAccessError(error)) {
      throw messages.createError('error.insufficientAccess', [(error as Error).message], [], error as Error);
    }
    throw error;
  } finally {
    command.spinner.stop();
    for (const problem of problems) command.warn(messages.getMessage('warning.notReturned', [problem]));
  }
}

function describeProgress(progress: OrgProgress): string {
  switch (progress.step) {
    case 'list':
      return messages.getMessage('info.listing');
    case 'retrieve':
      return messages.getMessage('info.retrieving', [
        progress.done + 1,
        progress.done + progress.count,
        progress.total,
      ]);
    case 'scan':
      return progress.name;
  }
}

function isAccessError(error: unknown): boolean {
  const { name, errorCode } = (error ?? {}) as { name?: string; errorCode?: string };
  return [name, errorCode].some((value) => value?.replace(/^sf:/, '') === 'INSUFFICIENT_ACCESS');
}
