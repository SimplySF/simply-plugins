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
import path from 'node:path';
import type { Connection } from '@salesforce/core';
import { Duration } from '@salesforce/kit';
import { ComponentSet, MetadataConverter, type RetrieveResult } from '@salesforce/source-deploy-retrieve';
import type { TechnicalDesignDocumentData } from '@simplysf/simply-document-core';
import { DOCUMENTED_TYPES, type DocumentedType, OBJECT_CHILD_TYPES, scanProject } from './scanProject.js';

/** The parts of a `listMetadata` result that decide what gets documented. */
export type ListedComponent = { type: string; fullName: string; manageableState?: string | null };

/** What to retrieve, and the components whose names are all the document needs. */
export type OrgSelection = {
  retrieve: Array<{ type: string; fullName: string }>;
  nameOnly: Array<{ type: string; fullName: string }>;
};

/** Options for `scanOrg`. */
export type ScanOrgOptions = {
  /** The metadata types to document. Default: all of them. */
  types?: readonly DocumentedType[];
  /** The parts of an object to document. Default: all of them. */
  objectParts?: ReadonlySet<string>;
  /** Minutes to wait for each retrieve. */
  waitMinutes: number;
  /** Called as the work moves on. */
  onProgress?: (progress: OrgProgress) => void;
  /** Called with Salesforce's explanation for each component it listed but didn't return. */
  onWarning?: (problem: string) => void;
};

/** The step `scanOrg` is on. */
export type OrgProgress =
  { step: 'list' } | { step: 'retrieve'; count: number; done: number; total: number } | { step: 'scan'; name: string };

/**
 * Thrown when a retrieve fails. `limitExceeded` marks a request that was too large, which a smaller
 * one can still satisfy.
 */
export class OrgRetrieveError extends Error {
  public readonly limitExceeded: boolean;
  public constructor(message: string, limitExceeded = false) {
    super(message);
    this.name = 'OrgRetrieveError';
    this.limitExceeded = limitExceeded;
  }
}

/** Only the names of these are documented, and their files are often the largest in an org. */
const NAME_ONLY_TYPES = new Set<string>(['ExperienceBundle', 'DigitalExperienceBundle']);

/** Salesforce returns at most 10,000 files per retrieve, and many components have two or more. */
const RETRIEVE_BATCH_SIZE = 5000;

/** Types that can only be listed a folder at a time, and the type that lists their folders. */
const FOLDER_TYPES = new Map<string, string>([
  ['Dashboard', 'DashboardFolder'],
  ['EmailTemplate', 'EmailFolder'],
  ['Report', 'ReportFolder'],
]);

const LIST_CONCURRENCY = 10;

/** Custom objects, platform events, and custom metadata types. A standard object has no suffix. */
const CUSTOM_OBJECT_NAME = /__[a-z]+$/i;

/**
 * Whether the org owns a component. `installed` means it belongs to a managed package. A namespace
 * doesn't: an org with a namespace of its own has it on its own components too.
 */
function isOwn(component: ListedComponent): boolean {
  return component.manageableState !== 'installed' && !component.fullName.startsWith('standard__');
}

/**
 * Choose what to document from everything an org lists. Managed packages are left out, and so are
 * standard objects that nobody has customized.
 *
 * A standard or managed object is retrieved as its customized parts (`Account.Region__c`), not by
 * name. Naming it would also return its standard fields, which metadata gives no label or parent.
 *
 * @param listed - Every component the org listed, including objects' child components.
 * @param types - The metadata types to document.
 * @param objectParts - The parts that make a standard or managed object worth documenting.
 * @returns The components to retrieve, and those that need no retrieve.
 */
export function selectComponents(
  listed: ListedComponent[],
  types: readonly DocumentedType[],
  objectParts = OBJECT_CHILD_TYPES,
): OrgSelection {
  const own = listed.filter(isOwn);
  const wholeObjects = new Set(
    own.filter(({ type, fullName }) => type === 'CustomObject' && CUSTOM_OBJECT_NAME.test(fullName)).map(toName),
  );
  const parts = own.filter(
    ({ type, fullName }) =>
      objectParts.has(type) &&
      !wholeObjects.has(objectOf(fullName, '.')) &&
      (type !== 'CustomField' || fullName.endsWith('__c')),
  );
  const documentedObjects = new Set([...wholeObjects, ...parts.map(({ fullName }) => objectOf(fullName, '.'))]);

  const selection: OrgSelection = { retrieve: [], nameOnly: [] };
  const wanted = new Set<string>(types);
  for (const { type, fullName } of own) {
    if (!wanted.has(type) || type === 'CustomObject') continue;
    if (type === 'Layout' && !documentedObjects.has(objectOf(fullName, '-'))) continue;
    selection[NAME_ONLY_TYPES.has(type) ? 'nameOnly' : 'retrieve'].push({ type, fullName });
  }
  if (wanted.has('CustomObject')) {
    selection.retrieve.push(
      ...[...wholeObjects].map((fullName) => ({ type: 'CustomObject', fullName })),
      ...parts.map(({ type, fullName }) => ({ type, fullName })),
    );
  }
  return selection;
}

function toName(component: { fullName: string }): string {
  return component.fullName;
}

function objectOf(fullName: string, separator: string): string {
  return fullName.split(separator, 1)[0];
}

/** jsforce reports a type the org doesn't have as a SOAP fault named `sf:INVALID_TYPE`. */
function isInvalidTypeError(error: unknown): boolean {
  const { name, errorCode } = (error ?? {}) as { name?: string; errorCode?: string };
  return [name, errorCode].some((value) => value === 'sf:INVALID_TYPE' || value === 'INVALID_TYPE');
}

/**
 * List an org's components of the given types. `ComponentSet.fromConnection` isn't used because it
 * treats every failed call as "none of these", which would leave sections out of the document, or
 * all of them when the user lacks permission, without saying so.
 */
async function listComponents(
  connection: Connection,
  types: readonly DocumentedType[],
  objectParts: ReadonlySet<string>,
): Promise<ListedComponent[]> {
  const inFolders = types.flatMap((type) => {
    const folderType = FOLDER_TYPES.get(type);
    return folderType ? [{ type, folderType }] : [];
  });
  // Layouts are chosen by the objects they belong to.
  const needsObjects = types.includes('CustomObject') || types.includes('Layout');
  const queries = new Set<string>([
    ...types.filter((type) => !FOLDER_TYPES.has(type)),
    ...(needsObjects ? ['CustomObject', ...objectParts] : []),
    ...inFolders.map(({ folderType }) => folderType),
  ]);

  const list = async (query: { type: string; folder?: string }): Promise<ListedComponent[]> => {
    try {
      const result = [(await connection.metadata.list(query)) ?? []].flat();
      // Salesforce leaves the type blank on some components, so take it from the query.
      return result.map(({ fullName, manageableState }) => ({ type: query.type, fullName, manageableState }));
    } catch (error) {
      if (isInvalidTypeError(error)) return [];
      throw error;
    }
  };

  const topLevel = await inChunks(
    [...queries].map((type) => ({ type })),
    list,
  );
  const folderQueries = inFolders.flatMap(({ type, folderType }) =>
    topLevel
      .filter((component) => component.type === folderType && isOwn(component))
      .map(({ fullName }) => ({ type, folder: fullName })),
  );
  return [...topLevel, ...(await inChunks(folderQueries, list))];
}

async function inChunks<T, R>(items: T[], run: (item: T) => Promise<R[]>): Promise<R[]> {
  const results: R[] = [];
  for (let start = 0; start < items.length; start += LIST_CONCURRENCY) {
    // eslint-disable-next-line no-await-in-loop -- limits how many calls are open at once
    results.push(...(await Promise.all(items.slice(start, start + LIST_CONCURRENCY).map(run))).flat());
  }
  return results;
}

/** Retrieve components in metadata format, unzipped into `output`. */
async function retrieveBatch(
  connection: Connection,
  components: OrgSelection['retrieve'],
  output: string,
  options: ScanOrgOptions,
): Promise<void> {
  await fs.mkdir(output, { recursive: true });
  const operation = await new ComponentSet(components).retrieve({
    usernameOrConnection: connection,
    output,
    format: 'metadata',
    unzip: true,
  });
  const result: RetrieveResult = await operation.pollStatus({ timeout: Duration.minutes(options.waitMinutes) });
  const response = result.response as RetrieveResult['response'] & { errorMessage?: string; errorStatusCode?: string };
  const problems = [response.messages ?? []].flat().map(({ problem }) => problem);
  if (!response.success) {
    const reason = response.errorMessage ?? problems.join(' ');
    throw new OrgRetrieveError(
      reason || String(response.status),
      response.errorStatusCode === 'LIMIT_EXCEEDED' || /LIMIT_EXCEEDED|too many files/i.test(reason),
    );
  }
  for (const problem of problems) options.onWarning?.(problem);
}

/** Retrieve everything, halving any batch that turns out to be too large. */
async function retrieveAll(
  connection: Connection,
  components: OrgSelection['retrieve'],
  output: string,
  options: ScanOrgOptions,
): Promise<string[]> {
  const pending: Array<OrgSelection['retrieve']> = [];
  for (let start = 0; start < components.length; start += RETRIEVE_BATCH_SIZE) {
    pending.push(components.slice(start, start + RETRIEVE_BATCH_SIZE));
  }
  const directories: string[] = [];
  let done = 0;
  /* eslint-disable no-await-in-loop -- one retrieve at a time; Salesforce queues them anyway */
  for (let batch = pending.shift(); batch; batch = pending.shift()) {
    options.onProgress?.({ step: 'retrieve', count: batch.length, done, total: components.length });
    const directory = path.join(output, String(directories.length));
    try {
      await retrieveBatch(connection, batch, directory, options);
      directories.push(directory);
      done += batch.length;
    } catch (error) {
      if (!(error instanceof OrgRetrieveError && error.limitExceeded && batch.length > 1)) throw error;
      const middle = Math.ceil(batch.length / 2);
      pending.unshift(batch.slice(0, middle), batch.slice(middle));
    }
  }
  /* eslint-enable no-await-in-loop */
  return directories;
}

/**
 * Read an org's metadata into the shared documentation input: list it, retrieve what
 * `selectComponents` picks into a temporary directory, and scan that directory as a project.
 *
 * The retrieve is in metadata format and converted here, inside the temporary directory. A source
 * format retrieve would apply the `.forceignore` of whatever project the command is run from.
 *
 * @param connection - The org to read.
 * @param options - What to document, how long to wait, and progress callbacks.
 * @returns The same data `scanProject` returns for a source directory.
 */
export async function scanOrg(connection: Connection, options: ScanOrgOptions): Promise<TechnicalDesignDocumentData> {
  const types = options.types ?? DOCUMENTED_TYPES;
  options.onProgress?.({ step: 'list' });
  const objectParts = options.objectParts ?? OBJECT_CHILD_TYPES;
  const listed = await listComponents(connection, types, objectParts);
  const { retrieve, nameOnly } = selectComponents(listed, types, objectParts);

  const workDirectory = await fs.mkdtemp(path.join(os.tmpdir(), 'simply-document-org-'));
  try {
    const source = path.join(workDirectory, 'source');
    await fs.mkdir(source);
    // The converter needs a project around its output, and an ignore file of its own.
    await fs.writeFile(path.join(workDirectory, '.forceignore'), '');
    await fs.writeFile(
      path.join(workDirectory, 'sfdx-project.json'),
      JSON.stringify({ packageDirectories: [{ path: 'source', default: true }] }),
    );

    for (const directory of await retrieveAll(connection, retrieve, path.join(workDirectory, 'metadata'), options)) {
      // eslint-disable-next-line no-await-in-loop -- batches can hold parts of the same object
      await new MetadataConverter().convert(ComponentSet.fromSource(directory), 'source', {
        type: 'directory',
        outputDirectory: source,
        genUniqueDir: false,
      });
    }

    const data = await scanProject(source, { onComponent: (name) => options.onProgress?.({ step: 'scan', name }) });
    const names = (type: DocumentedType): Array<{ name: string }> =>
      nameOnly.filter((component) => component.type === type).map(({ fullName }) => ({ name: fullName }));
    return {
      ...data,
      experienceBundles: names('ExperienceBundle'),
      digitalExperienceBundles: names('DigitalExperienceBundle'),
    };
  } finally {
    await fs.rm(workDirectory, { recursive: true, force: true });
  }
}
