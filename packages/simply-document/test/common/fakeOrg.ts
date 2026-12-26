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

import JSZip from 'jszip';
import type { Connection } from '@salesforce/core';

const XMLNS = 'xmlns="http://soap.sforce.com/2006/04/metadata"';

type Listed = { fullName: string; manageableState?: string };
type RetrieveRequest = { unpackaged: { types: Array<{ name: string; members: string[] }> } };
type Members = Array<{ type: string; fullName: string }>;

/** An org's `connection.metadata`, serving `listMetadata` and `retrieve` from memory. */
export type FakeOrg = {
  /** `listMetadata` results by type, or by `Type/Folder` for what's in a folder. */
  listed: Record<string, Listed[] | Error>;
  /** Metadata-format files by the `Type:FullName` that returns them. Object parts go in `objectParts`. */
  files: Record<string, Record<string, string>>;
  /** The XML of each object part, by `Type:Object.Part`. */
  objectParts?: Record<string, string>;
  /** Fail any retrieve of more components than this, the way Salesforce does past its limit. */
  retrieveLimit?: number;
  /** A failure to report for every retrieve. */
  retrieveError?: string;
};

/** What the fake was asked for. */
export type FakeOrgCalls = { lists: string[]; retrieves: Members[] };

/** Wrap XML content in a metadata root element. */
export function xml(root: string, content = ''): string {
  return `<?xml version="1.0" encoding="UTF-8"?><${root} ${XMLNS}>${content}</${root}>`;
}

/** Build the `metadata` member of a connection to a fake org. */
export function fakeMetadata(org: FakeOrg): { metadata: Connection['metadata']; calls: FakeOrgCalls } {
  const calls: FakeOrgCalls = { lists: [], retrieves: [] };
  const metadata = {
    list: async ({ type, folder }: { type: string; folder?: string }) => {
      const key = folder ? `${type}/${folder}` : type;
      calls.lists.push(key);
      const listed = org.listed[key] ?? [];
      if (listed instanceof Error) throw listed;
      return listed;
    },
    retrieve: async (request: RetrieveRequest) => {
      calls.retrieves.push(
        request.unpackaged.types.flatMap(({ name, members }) =>
          [members].flat().map((fullName) => ({ type: name, fullName })),
        ),
      );
      return { id: String(calls.retrieves.length - 1) };
    },
    checkRetrieveStatus: async (id: string) => {
      const members = calls.retrieves[Number(id)];
      if (org.retrieveError) {
        return { id, done: true, success: false, status: 'Failed', errorMessage: org.retrieveError };
      }
      if (org.retrieveLimit !== undefined && members.length > org.retrieveLimit) {
        return {
          id,
          done: true,
          success: false,
          status: 'Failed',
          errorStatusCode: 'LIMIT_EXCEEDED',
          errorMessage: 'LIMIT_EXCEEDED: Too many files in retrieve call, limit is: 10000',
        };
      }
      return { id, done: true, success: true, status: 'Succeeded', ...(await zipOf(org, members)) };
    },
  };
  return { metadata: metadata as unknown as Connection['metadata'], calls };
}

async function zipOf(org: FakeOrg, members: Members) {
  const zip = new JSZip();
  const messages: Array<{ fileName: string; problem: string }> = [];
  const objects = new Map<string, string>();
  for (const { type, fullName } of members) {
    const part = org.objectParts?.[`${type}:${fullName}`];
    const files = org.files[`${type}:${fullName}`];
    if (part) {
      const object = fullName.split('.')[0];
      objects.set(object, (objects.get(object) ?? '') + part);
    } else if (files) {
      for (const [name, contents] of Object.entries(files)) zip.file(`unpackaged/${name}`, contents);
    } else {
      messages.push({
        fileName: 'unpackaged/package.xml',
        problem: `Entity of type '${type}' named '${fullName}' cannot be found`,
      });
    }
  }
  for (const [name, parts] of objects) zip.file(`unpackaged/objects/${name}.object`, xml('CustomObject', parts));
  zip.file('unpackaged/package.xml', xml('Package'));
  return { zipFile: await zip.generateAsync({ type: 'base64' }), messages };
}
