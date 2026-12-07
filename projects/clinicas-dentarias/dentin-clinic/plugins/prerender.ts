// Vite plugin: after the build, writes one HTML file per route (servicos.html,
// servicos/pediatria.html, 404.html...). Each has the page's own <title>, description, canonical,
// Open Graph tags and structured data, plus a short static summary (h1, text, links) inside
// #root. Search engines, link previews and AI crawlers that don't run JavaScript read that;
// React replaces the summary when the app starts. See docs/adr/0002-route-shells-for-seo.md.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { site } from '../src/config/site.ts';
import { resources } from '../src/i18n/resources.ts';
import { buildNotFoundMeta, buildPageMetas, type PageMeta } from '../src/lib/page-meta.ts';
import { buildHeadTags, escapeHtml } from '../src/lib/seo.ts';

const HEAD_BLOCK = /<!-- seo:start -->[\s\S]*<!-- seo:end -->/;
const ROOT = '<div id="root"></div>';

export function prerender(): Plugin {
  let outDir = '';
  return {
    name: 'site-prerender',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const template = readFileSync(path.join(outDir, 'index.html'), 'utf8');
      if (!HEAD_BLOCK.test(template) || !template.includes(ROOT)) {
        throw new Error('index.html needs the seo markers and an empty #root to be prerendered.');
      }
      const translations = resources['pt-PT'];
      const metas = buildPageMetas(site, translations);
      for (const meta of metas) writePage(template, meta, metas);
      writePage(template, buildNotFoundMeta(site, translations), metas, '404.html');
    },
  };

  function writePage(template: string, meta: PageMeta, all: PageMeta[], fileName?: string) {
    const html = template
      .replace(HEAD_BLOCK, () => buildHeadTags(site, meta))
      .replace(ROOT, () => `<div id="root">${buildShell(meta, all)}</div>`);
    const file = path.join(outDir, fileName ?? fileFor(meta.path));
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, html);
  }
}

/** "/" → index.html, "/servicos" → servicos.html: served without a trailing slash. */
function fileFor(pagePath: string): string {
  return pagePath === '/' ? 'index.html' : `${pagePath.slice(1)}.html`;
}

function buildShell(meta: PageMeta, all: PageMeta[]): string {
  const links = all
    .map((page) => `<li><a href="${escapeHtml(page.path)}">${escapeHtml(page.heading)}</a></li>`)
    .join('');
  const { address } = site;
  return [
    '<div class="prerender-shell">',
    `<h1>${escapeHtml(meta.heading)}</h1>`,
    `<p>${escapeHtml(meta.summary)}</p>`,
    `<nav aria-label="${escapeHtml(resources['pt-PT'].common.nav.main)}"><ul>${links}</ul></nav>`,
    `<address>${escapeHtml(site.name)}, ${escapeHtml(address.street)}, ${escapeHtml(address.postalCode)} ${escapeHtml(address.city)}</address>`,
    '</div>',
  ].join('');
}
