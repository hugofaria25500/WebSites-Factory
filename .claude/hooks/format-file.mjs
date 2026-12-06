// PostToolUse hook (Edit | Write | MultiEdit)
// Formats the file Claude just changed so code is always in the project style.
// - Files of a Node project (a website, or a webapp's frontend/) → that project's Prettier, once
//   its dependencies are installed. The project is the nearest folder with node_modules/prettier.
// - Java files are formatted by `./mvnw spotless:apply` (too slow to run after every edit;
//   CI checks it).
// Never blocks: formatting problems are reported by lint/CI instead.

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { projectDir, readInput, relativePath } from './lib.mjs';

const input = await readInput();
const filePath = input.tool_input?.file_path;
if (!filePath) process.exit(0);

const root = path.resolve(projectDir(input)); // resolve: same separators as path.join below
const rel = relativePath(input, filePath);

const PRETTIER_EXT = /\.(ts|tsx|js|jsx|mjs|cjs|json|css|html|md|yml|yaml)$/i;
const isGenerated = /(^|\/)src\/api\/generated\//.test(rel);

if (PRETTIER_EXT.test(rel) && !isGenerated && !rel.startsWith('..')) {
  const packageDir = nearestPrettierDir(path.dirname(path.join(root, rel)), root);
  if (packageDir) {
    const prettier = path.join(packageDir, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
    spawnSync(process.execPath, [prettier, '--write', '--log-level', 'warn', path.join(root, rel)], {
      cwd: packageDir,
      stdio: 'ignore',
      timeout: 20_000,
    });
  }
}

process.exit(0);

/** The closest folder (up to the repo root) whose dependencies include Prettier. */
function nearestPrettierDir(start, stop) {
  for (let dir = start; dir.startsWith(stop); dir = path.dirname(dir)) {
    if (existsSync(path.join(dir, 'node_modules', 'prettier', 'bin', 'prettier.cjs'))) return dir;
    if (dir === stop) break;
  }
  return null;
}
