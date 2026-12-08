// What every page of the site says about itself to search engines, built from the Portuguese
// translations. Used by plugins/prerender.ts at build time; a test checks that the pages set the
// same values at runtime (usePageSeo), so the two can't drift. Pure code: no browser APIs, and
// only relative imports, because the build runs it in Node.
import { allPages } from '../config/pages';
import { type ServiceId, serviceConfigs, servicePath } from '../config/services';
import type { SiteConfig } from '../config/types';
import type { resources } from '../i18n/resources';
import { buildBreadcrumbJsonLd, buildServiceJsonLd, pageTitle, type SeoPage } from './seo';

export type Translations = (typeof resources)['pt-PT'];

export type PageMeta = SeoPage & {
  /** The page's <h1>, repeated in the static summary. */
  heading: string;
  /** One or two sentences under the heading. */
  summary: string;
};

/** The "Endodontia em Sesimbra" title and the snippet of a service page. Also used by the page itself. */
export function serviceSeo(
  tr: Translations,
  id: ServiceId,
): { title: string; description: string; heading: string; summary: string } {
  const item = tr.services.items[id];
  return {
    title: `${item.title} ${tr.services.seoLocation}`,
    description: `${item.description} ${tr.services.seoSuffix}`,
    heading: item.title,
    summary: item.description,
  };
}

/** Meta of every page in src/config/pages.ts plus one per service, keyed by path. */
export function buildPageMetas(site: SiteConfig, tr: Translations): PageMeta[] {
  const home = { name: tr.common.nav.home, path: '/' };
  const services = { name: tr.common.nav.services, path: '/servicos' };

  const staticMetas: Record<
    string,
    Omit<PageMeta, 'path' | 'jsonLd'> & { crumbs: (typeof home)[] }
  > = {
    '/': {
      title: pageTitle(site.name, tr.home.seo.title),
      description: tr.home.seo.description,
      heading: `${tr.home.hero.title} ${tr.home.hero.titleHighlight}`,
      summary: tr.home.hero.subtitle,
      crumbs: [],
    },
    '/servicos': {
      title: pageTitle(site.name, tr.services.seo.title),
      description: tr.services.seo.description,
      heading: tr.services.title,
      summary: tr.services.subtitle,
      crumbs: [home, services],
    },
    '/equipa': {
      title: pageTitle(site.name, tr.team.seo.title),
      description: tr.team.seo.description,
      heading: tr.team.title,
      summary: tr.team.subtitle,
      crumbs: [home, { name: tr.common.nav.team, path: '/equipa' }],
    },
    '/contactos': {
      title: pageTitle(site.name, tr.contact.seo.title),
      description: tr.contact.seo.description,
      heading: tr.contact.title,
      summary: tr.contact.subtitle,
      crumbs: [home, { name: tr.common.nav.contact, path: '/contactos' }],
    },
    '/politica-de-privacidade': {
      title: pageTitle(site.name, tr.privacy.seo.title),
      description: tr.privacy.seo.description,
      heading: tr.privacy.title,
      summary: tr.privacy.seo.description,
      crumbs: [home, { name: tr.common.nav.privacy, path: '/politica-de-privacidade' }],
    },
  };

  return allPages.map((page): PageMeta => {
    const fixed = staticMetas[page.path];
    if (fixed) {
      const { crumbs, ...meta } = fixed;
      return {
        ...meta,
        path: page.path,
        jsonLd: crumbs.length > 1 ? [buildBreadcrumbJsonLd(site, crumbs)] : [],
      };
    }
    const service = serviceConfigs.find((config) => servicePath(config.id) === page.path);
    if (!service) throw new Error(`No SEO text for the page ${page.path}`);
    const seo = serviceSeo(tr, service.id);
    return {
      title: pageTitle(site.name, seo.title),
      description: seo.description,
      heading: seo.heading,
      summary: seo.summary,
      path: page.path,
      jsonLd: [
        buildBreadcrumbJsonLd(site, [home, services, { name: seo.heading, path: page.path }]),
        buildServiceJsonLd(site, {
          name: seo.heading,
          description: seo.description,
          path: page.path,
        }),
      ],
    };
  });
}

/** The 404 page: out of search results. */
export function buildNotFoundMeta(site: SiteConfig, tr: Translations): PageMeta {
  return {
    title: pageTitle(site.name, tr.common.notFound.title),
    description: tr.common.notFound.description,
    heading: tr.common.notFound.title,
    summary: tr.common.notFound.description,
    path: '/404',
    isNoIndex: true,
  };
}
