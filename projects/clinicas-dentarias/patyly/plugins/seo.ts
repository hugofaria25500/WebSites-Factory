// Vite plugin: builds the SEO files from the site config, so they can't drift from the code.
// - index.html: default <head> tags (title, description, Open Graph, structured data).
// - dist/sitemap.xml and dist/robots.txt (build only).
import type { Plugin } from 'vite';
import { allPages } from '../src/config/pages.ts';
import { site } from '../src/config/site.ts';
import { buildHeadTags, buildRobots, buildSitemap } from '../src/lib/seo.ts';

const HEAD_MARKER = '<!-- seo:head -->';

export function seo(): Plugin {
  return {
    name: 'site-seo',
    transformIndexHtml(html) {
      if (!html.includes(HEAD_MARKER)) {
        throw new Error(`index.html must contain ${HEAD_MARKER} inside <head>.`);
      }
      return html.replace(HEAD_MARKER, buildHeadTags(site));
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: buildSitemap(site.url, allPages),
      });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots(site.url) });
    },
  };
}
