import type { SiteConfig } from '@/config/types';
import { site } from '@/config/site';
import {
  absoluteUrl,
  buildBreadcrumbJsonLd,
  buildHeadTags,
  buildLocalBusinessJsonLd,
  buildRobots,
  buildServiceJsonLd,
  buildSitemap,
  businessId,
  pageTitle,
} from './seo';

const SITE_URL = 'https://www.espacooralface.com';

describe('seo', () => {
  it('builds absolute URLs from paths', () => {
    expect(absoluteUrl(SITE_URL, '/')).toBe('https://www.espacooralface.com/');
    expect(absoluteUrl(SITE_URL, '/sobre')).toBe('https://www.espacooralface.com/sobre');
  });

  it('adds the site name to page titles, except on the home page', () => {
    expect(pageTitle('Clínica', 'Serviços')).toBe('Clínica | Serviços');
    expect(pageTitle('Clínica')).toBe('Clínica');
  });

  it('lists only the pages marked for the sitemap', () => {
    const sitemap = buildSitemap(SITE_URL, [
      { id: 'home', path: '/', isInNav: true, isInSitemap: true },
      { id: 'privacy', path: '/privacidade', isInNav: false, isInSitemap: false },
    ]);

    expect(sitemap).toContain('<loc>https://www.espacooralface.com/</loc>');
    expect(sitemap).not.toContain('privacidade');
  });

  it('points robots.txt to the sitemap', () => {
    expect(buildRobots(SITE_URL)).toContain('Sitemap: https://www.espacooralface.com/sitemap.xml');
  });

  it('describes the business for Google, without empty optional fields', () => {
    const jsonLd = buildLocalBusinessJsonLd({ ...site, ogImage: '', social: {} });

    expect(jsonLd).toMatchObject({
      '@type': site.businessType,
      name: site.name,
      telephone: site.contact.phone.replaceAll(' ', ''),
      address: { addressLocality: site.address.city, addressCountry: 'PT' },
      hasMap: site.address.mapsUrl,
    });
    expect(jsonLd).not.toHaveProperty('image');
    expect(jsonLd).not.toHaveProperty('sameAs');
  });

  it('escapes business data in the head tags', () => {
    const hostile: SiteConfig = { ...site, name: 'A & B "</script><script>alert(1)//' };

    const tags = buildHeadTags(hostile);

    expect(tags).toContain('<title>A &amp; B &quot;&lt;/script&gt;');
    expect(tags).not.toContain('</script><script>');
  });

  it('adds the Open Graph image only when there is one', () => {
    expect(buildHeadTags({ ...site, ogImage: '' })).not.toContain('og:image');
    expect(buildHeadTags({ ...site, ogImage: '/og.jpg' })).toContain(
      'content="https://www.espacooralface.com/og.jpg"',
    );
  });
});

describe('seo of a single page', () => {
  const page = {
    title: 'Espaço Oral Face | Endodontia em Sesimbra',
    description: 'Consultas de endodontia.',
    path: '/servicos/endodontia',
  };

  it('uses the page title, canonical URL and own structured data', () => {
    const tags = buildHeadTags(site, {
      ...page,
      jsonLd: [buildBreadcrumbJsonLd(site, [{ name: 'Início', path: '/' }])],
    });

    expect(tags).toContain('<title>Espaço Oral Face | Endodontia em Sesimbra</title>');
    expect(tags).toContain(
      '<link rel="canonical" href="https://www.espacooralface.com/servicos/endodontia" />',
    );
    expect(tags.match(/application\/ld\+json/g)).toHaveLength(2);
    expect(tags).not.toContain('noindex');
  });

  it('keeps a page out of search results when asked', () => {
    expect(buildHeadTags(site, { ...page, isNoIndex: true })).toContain('content="noindex"');
  });

  it('wraps the tags in markers so the build can replace them', () => {
    const tags = buildHeadTags(site);

    expect(tags.startsWith('<!-- seo:start -->')).toBe(true);
    expect(tags.endsWith('<!-- seo:end -->')).toBe(true);
  });

  it('numbers the breadcrumbs from 1 with absolute URLs', () => {
    const crumbs = buildBreadcrumbJsonLd(site, [
      { name: 'Início', path: '/' },
      { name: 'Serviços', path: '/servicos' },
    ]);

    expect(crumbs).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1, item: 'https://www.espacooralface.com/' },
        { position: 2, item: 'https://www.espacooralface.com/servicos' },
      ],
    });
  });

  it('links a service to the business by its @id', () => {
    const service = buildServiceJsonLd(site, { name: 'Pediatria', description: 'x', path: '/p' });

    expect(service).toMatchObject({ '@type': 'Service', provider: { '@id': businessId(site) } });
    expect(buildLocalBusinessJsonLd(site)).toMatchObject({ '@id': businessId(site) });
  });
});
