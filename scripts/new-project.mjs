#!/usr/bin/env node
// Creates a client project from a template: the mechanical part of the /new-project skill.
//
//   node scripts/new-project.mjs --template website --niche clinicas-dentarias --company sorriso-azul
//   node scripts/new-project.mjs --template webapp  --niche ginasios --company fit-lab --package pt.fitlab.app
//
// It copies templates/<template> to projects/<niche>/<company> (without build output or
// dependencies), renames the technical names (package, Docker project, Java package...) and fills
// the {{PLACEHOLDERS}} of the project docs. Content, brand and copy are done afterwards.

import { execFileSync, execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TEMPLATES = ['website', 'webapp'];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const JAVA_PACKAGE = /^[a-z][a-z0-9]*(?:\.[a-z][a-z0-9]*)+$/;
const TEMPLATE_JAVA_PACKAGE = 'com.example.app';

/** Never copied: dependencies, build output, test reports and local secrets. */
const SKIPPED = new Set([
  'node_modules',
  'dist',
  'target',
  'coverage',
  'playwright-report',
  'test-results',
  '.env',
]);

/** Docs with {{PLACEHOLDERS}} filled at creation. */
const DOCS_WITH_PLACEHOLDERS = ['CLAUDE.md', 'README.md', 'docs/brief.md'];

/**
 * Creates the project and returns its folder. Throws with a readable message on bad input.
 * `root` is the repo root (templates are read from it); `projectsDir` is where projects go.
 * `formatJava: false` skips the Maven formatting step (tests).
 */
export function createProject({
  root,
  template,
  niche,
  company,
  javaPackage,
  projectsDir = path.join(root, 'projects'),
  today = new Date().toISOString().slice(0, 10),
  formatJava = true,
}) {
  if (!TEMPLATES.includes(template)) {
    throw new Error(`--template must be one of: ${TEMPLATES.join(', ')}`);
  }
  for (const [name, value] of [['--niche', niche], ['--company', company]]) {
    if (!value || !SLUG.test(value)) {
      throw new Error(`${name} must be kebab-case (lowercase letters, digits, dashes): got "${value ?? ''}"`);
    }
  }
  if (template === 'webapp' && !JAVA_PACKAGE.test(javaPackage ?? '')) {
    throw new Error('--package is required for a webapp, e.g. pt.fitlab.app (lowercase, dot-separated)');
  }
  if (template === 'webapp' && javaPackage.startsWith(TEMPLATE_JAVA_PACKAGE)) {
    throw new Error(`--package must be the client's own package, not ${TEMPLATE_JAVA_PACKAGE}`);
  }

  const source = path.join(root, 'templates', template);
  const destination = path.join(projectsDir, niche, company);
  if (existsSync(destination)) throw new Error(`${destination} already exists`);

  mkdirSync(path.dirname(destination), { recursive: true });
  cpSync(source, destination, {
    recursive: true,
    filter: (file) => !SKIPPED.has(path.basename(file)) && !file.endsWith('.tsbuildinfo'),
  });

  const slug = `${niche}-${company}`;
  if (template === 'website') renameWebsite(destination, slug);
  else renameWebapp(destination, slug, company, javaPackage, formatJava);

  const placeholders = { COMPANY: company, NICHE: niche, TEMPLATE: template, CREATED: today };
  for (const doc of DOCS_WITH_PLACEHOLDERS) {
    editFile(path.join(destination, doc), (text) =>
      text.replace(/\{\{(COMPANY|NICHE|TEMPLATE|CREATED)\}\}/g, (_, key) => placeholders[key]),
    );
  }
  return destination;
}

function renameWebsite(dir, slug) {
  setPackageName(path.join(dir, 'package.json'), slug);
  // Cloudflare Pages project name = preview URL (https://<slug>.pages.dev).
  editFile(path.join(dir, 'wrangler.toml'), (text) => text.replace(/^name = ".*"$/m, `name = "${slug}"`));
}

function renameWebapp(dir, slug, company, javaPackage, formatJava) {
  setPackageName(path.join(dir, 'frontend', 'package.json'), `${slug}-frontend`);
  // A unique Docker Compose project per client: separate containers and database volumes.
  editFile(path.join(dir, 'compose.yml'), (text) => text.replace(/^name: .*$/m, `name: ${slug}`));

  const backend = path.join(dir, 'backend');
  editFile(path.join(backend, 'pom.xml'), (text) =>
    text
      .replace('<groupId>com.example</groupId>', `<groupId>${javaPackage}</groupId>`)
      .replace('<artifactId>app</artifactId>', `<artifactId>${company}</artifactId>`)
      .replace('<name>app</name>', `<name>${company}</name>`)
      .replace(/<description>.*<\/description>/, `<description>${company} API</description>`),
  );
  for (const sourceSet of ['main', 'test']) {
    const javaRoot = path.join(backend, 'src', sourceSet, 'java');
    const from = path.join(javaRoot, ...TEMPLATE_JAVA_PACKAGE.split('.'));
    const to = path.join(javaRoot, ...javaPackage.split('.'));
    if (!existsSync(from)) continue;
    mkdirSync(path.dirname(to), { recursive: true });
    renameSync(from, to);
    removeEmptyParents(path.dirname(from), javaRoot);
  }
  for (const file of filesUnder(backend)) {
    if (/\.(java|xml|ya?ml|properties)$/.test(file)) {
      editFile(file, (text) => text.replaceAll(TEMPLATE_JAVA_PACKAGE, javaPackage));
    }
  }
  if (formatJava) {
    // The new package sorts differently among the imports, so google-java-format must re-order
    // them, or `./mvnw verify` fails the Spotless check.
    try {
      if (process.platform === 'win32') {
        // A .cmd needs a shell, and cmd.exe doesn't search the current folder: absolute path.
        execSync(`"${path.join(backend, 'mvnw.cmd')}" -B -q spotless:apply`, { cwd: backend, stdio: 'inherit' });
      } else {
        execFileSync('./mvnw', ['-B', '-q', 'spotless:apply'], { cwd: backend, stdio: 'inherit' });
      }
    } catch {
      console.warn('Warning: run `./mvnw spotless:apply` in backend/ (needs Java 25) before committing.');
    }
  }
}

function setPackageName(file, name) {
  const pkg = JSON.parse(readFileSync(file, 'utf8'));
  pkg.name = name;
  writeFileSync(file, `${JSON.stringify(pkg, null, 2)}\n`);
}

function editFile(file, change) {
  if (!existsSync(file)) return;
  const before = readFileSync(file, 'utf8');
  const after = change(before);
  if (after !== before) writeFileSync(file, after);
}

function filesUnder(dir) {
  return readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.join(entry.parentPath, entry.name));
}

function removeEmptyParents(dir, stopAt) {
  let current = dir;
  while (current.startsWith(stopAt) && current !== stopAt && readdirSync(current).length === 0) {
    rmSync(current, { recursive: true });
    current = path.dirname(current);
  }
}

function parseArgs(args) {
  const options = {};
  for (let i = 0; i < args.length; i += 2) {
    const key = args[i]?.replace(/^--/, '');
    options[key === 'package' ? 'javaPackage' : key] = args[i + 1];
  }
  return options;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  try {
    const options = parseArgs(process.argv.slice(2));
    const destination = createProject({ root, ...options });
    const relative = path.relative(root, destination).split(path.sep).join('/');
    console.log(`Created ${relative} from templates/${options.template}.`);
    console.log('Next: fill docs/brief.md, then follow the /new-project skill (content, brand, checks).');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}
