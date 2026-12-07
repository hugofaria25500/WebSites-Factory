// Pure SEO builders, shared by the browser (usePageSeo) and the build (plugins/seo.ts).
// No React or browser APIs here: this file also runs in Node at build time.
import type { PageConfig, SiteConfig } from '@/config/types';

/** Absolute URL of a path on the production site: ("https://x.pt", "/sobre") → "https://x.pt/sobre". */
export function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, `${siteUrl}/`).toString();
}

/** Page title as shown in the browser tab and Google: "Serviços | Empresa". Home: just the name. */
export function pageTitle(siteName: string, title?: string): string {
  return title ? `${title} | ${siteName}` : siteName;
}

/** sitemap.xml listing the pages marked `isInSitemap`. */
export function buildSitemap(siteUrl: string, pages: readonly PageConfig[]): string {
  const urls = pages
    .filter((page) => page.isInSitemap)
    .map((page) => `  <url><loc>${escapeHtml(absoluteUrl(siteUrl, page.path))}</loc></url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

/** robots.txt: everything crawlable, pointing to the sitemap. */
export function buildRobots(siteUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(siteUrl, '/sitemap.xml')}\n`;
}

/**
 * schema.org structured data for a local business. Google uses it for the business panel
 * (address, phone, hours) in search and Maps results.
 */
export function buildLocalBusinessJsonLd(site: SiteConfig): Record<string, unknown> {
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': site.businessType,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    description: site.description,
    telephone: site.contact.phone.replaceAll(' ', ''),
    email: site.contact.email,
    ...(site.ogImage && { image: absoluteUrl(site.url, site.ogImage) }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    openingHoursSpecification: site.openingHours.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes,
    })),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

/**
 * Default <head> tags for index.html (home page values). Crawlers that don't run JavaScript —
 * WhatsApp, Facebook and LinkedIn link previews — only see these. Pages update them at runtime.
 */
export function buildHeadTags(site: SiteConfig): string {
  const url = absoluteUrl(site.url, '/');
  const tags = [
    `<title>${escapeHtml(site.name)}</title>`,
    meta('name', 'description', site.description),
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'pt_PT'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:title', site.name),
    meta('property', 'og:description', site.description),
    meta('property', 'og:url', url),
    ...(site.ogImage ? [meta('property', 'og:image', absoluteUrl(site.url, site.ogImage))] : []),
    meta('name', 'twitter:card', site.ogImage ? 'summary_large_image' : 'summary'),
    `<script type="application/ld+json">${jsonForScript(buildLocalBusinessJsonLd(site))}</script>`,
  ];
  return tags.join('\n    ');
}

function meta(attribute: 'name' | 'property', key: string, content: string): string {
  return `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

/** JSON safe inside <script>: a "</script>" in the data can't close the tag early. */
function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}
