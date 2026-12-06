// Tests for the factory scripts. Run: node --test scripts/
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createProject } from './new-project.mjs';
import { findProjects, projectsChangedBy } from './projects.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scratch = mkdtempSync(path.join(tmpdir(), 'factory-test-'));
after(() => rmSync(scratch, { recursive: true, force: true }));

const read = (...parts) => readFileSync(path.join(...parts), 'utf8');

describe('findProjects', () => {
  it('finds templates and client projects with their type', () => {
    const root = path.join(scratch, 'find');
    for (const [dir, file] of [
      ['templates/website', 'package.json'],
      ['templates/webapp/backend', 'pom.xml'],
      ['projects/gyms/fit-lab', 'package.json'],
      ['projects/gyms/notes', 'README.md'],
    ]) {
      mkdirSync(path.join(root, dir), { recursive: true });
      writeFileSync(path.join(root, dir, file), '{}');
    }

    const projects = findProjects(root);

    assert.deepEqual(
      projects.map((p) => [p.path, p.type, p.kind]),
      [
        ['projects/gyms/fit-lab', 'website', 'project'],
        ['templates/webapp', 'webapp', 'template'],
        ['templates/website', 'website', 'template'],
      ],
    );
  });
});

describe('projectsChangedBy', () => {
  const projects = [
    { path: 'templates/website', type: 'website' },
    { path: 'projects/gyms/fit-lab', type: 'website' },
    { path: 'projects/gyms/fit', type: 'website' },
  ];

  it('returns only the projects that contain a changed file', () => {
    const changed = projectsChangedBy(projects, ['projects/gyms/fit-lab/src/App.tsx', 'docs/x.md']);

    assert.deepEqual(changed.map((p) => p.path), ['projects/gyms/fit-lab']);
  });

  it('returns every project when shared CI files change', () => {
    assert.equal(projectsChangedBy(projects, ['.github/workflows/ci.yml']).length, 3);
    assert.equal(projectsChangedBy(projects, ['scripts/projects.mjs']).length, 3);
  });

  it('returns nothing for documentation-only changes', () => {
    assert.deepEqual(projectsChangedBy(projects, ['docs/niches/gyms.md', 'CLAUDE.md']), []);
  });
});

describe('createProject', () => {
  const projectsDir = path.join(scratch, 'projects');

  it('creates a website with its own names and filled docs', () => {
    const dir = createProject({
      root: ROOT,
      template: 'website',
      niche: 'dental-clinics',
      company: 'blue-smile',
      projectsDir,
      today: '2026-12-06',
    });

    assert.equal(JSON.parse(read(dir, 'package.json')).name, 'dental-clinics-blue-smile');
    assert.match(read(dir, 'wrangler.toml'), /^name = "dental-clinics-blue-smile"$/m);
    assert.match(read(dir, 'CLAUDE.md'), /blue-smile/);
    assert.doesNotMatch(read(dir, 'CLAUDE.md'), /\{\{[A-Z]+\}\}/);
    assert.equal(existsSync(path.join(dir, 'node_modules')), false);
    assert.equal(existsSync(path.join(dir, 'dist')), false);
  });

  it('creates a webapp with its own Java package and Docker project', () => {
    const dir = createProject({
      root: ROOT,
      template: 'webapp',
      niche: 'gyms',
      company: 'fit-lab',
      javaPackage: 'pt.fitlab.app',
      projectsDir,
      formatJava: false, // Maven is too slow for a unit test; CI verifies real projects
    });

    const javaMain = path.join(dir, 'backend', 'src', 'main', 'java');
    assert.equal(existsSync(path.join(javaMain, 'pt', 'fitlab', 'app', 'Application.java')), true);
    assert.equal(existsSync(path.join(javaMain, 'com')), false);
    assert.match(read(javaMain, 'pt', 'fitlab', 'app', 'Application.java'), /^package pt\.fitlab\.app;/m);
    assert.match(read(dir, 'backend', 'pom.xml'), /<groupId>pt\.fitlab\.app<\/groupId>/);
    assert.match(read(dir, 'compose.yml'), /^name: gyms-fit-lab$/m);
    assert.equal(JSON.parse(read(dir, 'frontend', 'package.json')).name, 'gyms-fit-lab-frontend');
  });

  it('rejects names that are not kebab-case', () => {
    assert.throws(
      () => createProject({ root: ROOT, template: 'website', niche: 'Ginásios', company: 'x', projectsDir }),
      /--niche must be kebab-case/,
    );
  });

  it('requires a Java package for a webapp', () => {
    assert.throws(
      () => createProject({ root: ROOT, template: 'webapp', niche: 'gyms', company: 'other', projectsDir }),
      /--package is required/,
    );
  });

  it('never overwrites an existing project', () => {
    assert.throws(
      () =>
        createProject({ root: ROOT, template: 'website', niche: 'dental-clinics', company: 'blue-smile', projectsDir }),
      /already exists/,
    );
  });
});
