import type { SiteConfig } from '@/config/types';
import { site } from '@/config/site';
import {
  absoluteUrl,
  buildHeadTags,
  buildLocalBusinessJsonLd,
  buildRobots,
  buildSitemap,
  pageTitle,
} from './seo';

const SITE_URL = 'https://www.example.pt';

describe('seo', () => {
  it('builds absolute URLs from paths', () => {
    expect(absoluteUrl(SITE_URL, '/')).toBe('https://www.example.pt/');
    expect(absoluteUrl(SITE_URL, '/sobre')).toBe('https://www.example.pt/sobre');
  });

  it('adds the site name to page titles, except on the home page', () => {
    expect(pageTitle('Clínica', 'Serviços')).toBe('Serviços | Clínica');
    expect(pageTitle('Clínica')).toBe('Clínica');
  });

  it('lists only the pages marked for the sitemap', () => {
    const sitemap = buildSitemap(SITE_URL, [
      { id: 'home', path: '/', isInNav: true, isInSitemap: true },
      { id: 'privacy', path: '/privacidade', isInNav: false, isInSitemap: false },
    ]);

    expect(sitemap).toContain('<loc>https://www.example.pt/</loc>');
    expect(sitemap).not.toContain('privacidade');
  });

  it('points robots.txt to the sitemap', () => {
    expect(buildRobots(SITE_URL)).toContain('Sitemap: https://www.example.pt/sitemap.xml');
  });

  it('describes the business for Google, without empty optional fields', () => {
    const jsonLd = buildLocalBusinessJsonLd({ ...site, ogImage: '', social: {} });

    expect(jsonLd).toMatchObject({
      '@type': site.businessType,
      name: site.name,
      telephone: site.contact.phone.replaceAll(' ', ''),
      address: { addressLocality: site.address.city, addressCountry: 'PT' },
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
      'content="https://www.example.pt/og.jpg"',
    );
  });
});
