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

import { describe, expect, it, vi } from 'vitest';
import { almOptions, resolveAlmProvider } from '../../../src/common/notify/flags.js';

describe('resolveAlmProvider', () => {
  it('uses the flag over the config', () => {
    const loadConfig = vi.fn(() => ({ alm: { provider: 'jira' as const } }));

    expect(resolveAlmProvider('gitlab-issues', { loadConfig })).toBe('gitlab-issues');
    expect(loadConfig).not.toHaveBeenCalled();
  });

  it("uses alm.provider when the flag isn't set", () => {
    expect(resolveAlmProvider(undefined, { loadConfig: () => ({ alm: { provider: 'gitlab-issues' } }) })).toBe(
      'gitlab-issues',
    );
  });

  it('defaults to jira when neither names a provider', () => {
    expect(resolveAlmProvider(undefined, { loadConfig: () => ({}) })).toBe('jira');
  });

  it('warns and defaults to jira when the config is malformed', () => {
    const warn = vi.fn();

    const provider = resolveAlmProvider(undefined, {
      loadConfig: () => {
        throw new Error('.sfdevrc.json is not valid JSON');
      },
      warn,
    });

    expect(provider).toBe('jira');
    expect(warn).toHaveBeenCalledWith(expect.stringMatching(/jira is used: \.sfdevrc\.json is not valid JSON/));
  });
});

describe('almOptions', () => {
  it('maps every flag and resolves the provider', () => {
    expect(
      almOptions(
        { 'alm-host': 'gitlab.example.com', 'alm-project-path': 'group/app', 'alm-project-key': 'ABC' },
        { loadConfig: () => ({ alm: { provider: 'gitlab-issues' } }) },
      ),
    ).toEqual({
      almProvider: 'gitlab-issues',
      almHost: 'gitlab.example.com',
      almProjectPath: 'group/app',
      almProjectKey: 'ABC',
      almBaseUrl: undefined,
    });
  });
});
