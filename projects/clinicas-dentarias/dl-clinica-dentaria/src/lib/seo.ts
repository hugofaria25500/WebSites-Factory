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
    '@id': businessId(site),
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
    ...(site.address.latitude !== undefined && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: site.address.latitude,
        longitude: site.address.longitude,
      },
    }),
    hasMap: site.address.mapsUrl,
    openingHoursSpecification: site.openingHours.map((hours) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: hours.days,
      opens: hours.opens,
      closes: hours.closes,
    })),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

/** Stable id of the business in structured data, so other entities (services) can point to it. */
export function businessId(site: SiteConfig): string {
  return `${absoluteUrl(site.url, '/')}#business`;
}

/** schema.org breadcrumbs: Home › Services › Pediatrics. Lets Google show the path in results. */
export function buildBreadcrumbJsonLd(
  site: SiteConfig,
  crumbs: readonly { name: string; path: string }[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(site.url, crumb.path),
    })),
  };
}

/** schema.org Service offered by the business, in the area it serves. */
export function buildServiceJsonLd(
  site: SiteConfig,
  service: { name: string; description: string; path: string },
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.description,
    url: absoluteUrl(site.url, service.path),
    areaServed: { '@type': 'City', name: site.address.city },
    provider: { '@id': businessId(site) },
  };
}

/** What a page contributes to its <head>. `title` is the full browser title. */
export type SeoPage = {
  title: string;
  description: string;
  path: string;
  /** Keep the page out of search results (404). */
  isNoIndex?: boolean;
  /** Structured data of this page, besides the business itself. */
  jsonLd?: readonly Record<string, unknown>[];
};

/**
 * <head> tags between <!-- seo:start --> and <!-- seo:end -->. Without `page` they are the home
 * page's, which is what index.html gets; plugins/prerender.ts calls it again for every route.
 * Crawlers that don't run JavaScript (WhatsApp, Facebook, LinkedIn previews) only see these.
 */
export function buildHeadTags(site: SiteConfig, page?: SeoPage): string {
  const title = page?.title ?? site.name;
  const description = page?.description ?? site.description;
  const url = absoluteUrl(site.url, page?.path ?? '/');
  const structuredData = [buildLocalBusinessJsonLd(site), ...(page?.jsonLd ?? [])];
  const tags = [
    '<!-- seo:start -->',
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    ...(page?.isNoIndex ? [meta('name', 'robots', 'noindex')] : []),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'pt_PT'),
    meta('property', 'og:site_name', site.name),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    ...(site.ogImage ? [meta('property', 'og:image', absoluteUrl(site.url, site.ogImage))] : []),
    meta('name', 'twitter:card', site.ogImage ? 'summary_large_image' : 'summary'),
    ...structuredData.map(
      (data) => `<script type="application/ld+json">${jsonForScript(data)}</script>`,
    ),
    '<!-- seo:end -->',
  ];
  return tags.join('\n    ');
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function meta(attribute: 'name' | 'property', key: string, content: string): string {
  return `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
}

/** JSON safe inside <script>: a "</script>" in the data can't close the tag early. */
function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c');
}
