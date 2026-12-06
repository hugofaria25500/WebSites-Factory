#!/usr/bin/env node
// Finds the projects of the factory (templates and client projects) and their type.
//
//   node scripts/projects.mjs list              → table of every project
//   node scripts/projects.mjs list --json       → same, as JSON
//   node scripts/projects.mjs changed <git-ref> → projects changed since <git-ref>, as
//                                                  GitHub Actions outputs (websites=[...], webapps=[...])
//
// A project is a folder `templates/<name>` or `projects/<niche>/<company>`. Its type comes from
// its files: `backend/pom.xml` → webapp, `package.json` at the root → website.

import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Changes here affect every project, so they re-check all of them. */
const SHARED_PATHS = ['.github/workflows/', 'scripts/'];

/** Type of the project in `dir`, or null if the folder isn't a project. */
export function projectType(dir) {
  if (existsSync(path.join(dir, 'backend', 'pom.xml'))) return 'webapp';
  if (existsSync(path.join(dir, 'package.json'))) return 'website';
  return null;
}

/** Every template and client project under `root`, sorted by path. */
export function findProjects(root) {
  const found = [];
  const add = (relativeDir, extra) => {
    const type = projectType(path.join(root, relativeDir));
    if (type) found.push({ path: relativeDir, type, ...extra });
  };

  for (const name of subfolders(path.join(root, 'templates'))) {
    add(`templates/${name}`, { kind: 'template' });
  }
  for (const niche of subfolders(path.join(root, 'projects'))) {
    for (const company of subfolders(path.join(root, 'projects', niche))) {
      add(`projects/${niche}/${company}`, { kind: 'project', niche, company });
    }
  }
  return found.sort((a, b) => a.path.localeCompare(b.path));
}

/** The projects touched by `changedFiles` (repo-relative, forward slashes). */
export function projectsChangedBy(projects, changedFiles) {
  if (changedFiles.some((file) => SHARED_PATHS.some((shared) => file.startsWith(shared)))) {
    return projects;
  }
  return projects.filter((project) =>
    changedFiles.some((file) => file.startsWith(`${project.path}/`)),
  );
}

function subfolders(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !entry.name.startsWith('_'))
    .map((entry) => entry.name);
}

/** Files changed between `base` and HEAD; null when `base` isn't a usable commit. */
function changedFilesSince(root, base) {
  try {
    const output = execFileSync('git', ['diff', '--name-only', `${base}...HEAD`], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return output.split('\n').filter(Boolean);
  } catch {
    return null; // first push of a branch, shallow clone...: check everything
  }
}

function main(args) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const [command, argument] = args;
  const projects = findProjects(root);

  if (command === 'list') {
    if (argument === '--json') {
      console.log(JSON.stringify(projects, null, 2));
      return;
    }
    for (const project of projects) {
      console.log(`${project.type.padEnd(8)} ${project.kind.padEnd(9)} ${project.path}`);
    }
    return;
  }

  if (command === 'changed' && argument) {
    const files = changedFilesSince(root, argument);
    const changed = files === null ? projects : projectsChangedBy(projects, files);
    const pathsOf = (type) => JSON.stringify(changed.filter((p) => p.type === type).map((p) => p.path));
    console.log(`websites=${pathsOf('website')}`);
    console.log(`webapps=${pathsOf('webapp')}`);
    return;
  }

  console.error('Usage: node scripts/projects.mjs list [--json] | changed <git-ref>');
  process.exit(1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2));
}
