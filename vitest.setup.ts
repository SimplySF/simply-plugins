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

import { Console } from 'node:console';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterAll } from 'vitest';

// Vitest replaces the global `console` with its own console-like object for capturing test
// output, but that replacement doesn't carry over Node's `Console` class. `patch-console` (used
// by ink, which oclif's table renderer depends on) does `new console.Console(...)` and throws
// "console.Console is not a constructor" without it.
if (typeof console.Console !== 'function') {
  (console as unknown as { Console: typeof Console }).Console = Console;
}

// A git hook, such as husky's pre-push running these tests, exports variables like GIT_DIR and
// GIT_INDEX_FILE. Every git command a test runs would inherit them and act on this repository
// instead of the test's temporary one: committing to its branches, tagging, and even setting
// core.bare. Clearing them here protects every test, not just the ones that remember to.
for (const name of Object.keys(process.env).filter((key) => key.startsWith('GIT_'))) {
  delete process.env[name];
}

// Every `Command.run()` loads oclif's config, which on Windows starts PowerShell to detect the shell
// unless SHELL is set. That costs seconds per test, and about 17s each when Turborepo runs the tests
// with its filtered environment, enough to hit the timeouts.
if (process.platform === 'win32') {
  process.env.SHELL ??= 'cmd.exe';
}

// `@salesforce/core`'s TestContext keeps aliases in one fixed file under the temp directory, and
// rewrites it in place. With test files sharing that directory, one can read the aliases while
// another has the file half-written, and fail with "Unexpected end of JSON input". Give each test
// file a temp directory of its own.
const tempVariables = ['TMPDIR', 'TEMP', 'TMP'];
const originalTemp = tempVariables.map((name) => [name, process.env[name]] as const);
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'simply-plugins-test-'));
for (const name of tempVariables) {
  process.env[name] = tempDir;
}
afterAll(() => {
  for (const [name, value] of originalTemp) {
    if (value === undefined) delete process.env[name];
    else process.env[name] = value;
  }
  try {
    fs.rmSync(tempDir, { recursive: true, force: true, maxRetries: 3 });
  } catch {
    // Windows can still hold a file open here. It's only a temp directory, so leave it.
  }
});
