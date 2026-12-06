import { serviceConfigs } from './services';
import type { PageConfig } from './types';

/**
 * Every page of the site. The router, the header navigation and sitemap.xml are built from this
 * list, so a new page is added here first (see the /new-page skill).
 */
export const pages = [
  { id: 'home', path: '/', isInNav: true, isInSitemap: true },
  { id: 'services', path: '/servicos', isInNav: true, isInSitemap: true },
  { id: 'team', path: '/equipa', isInNav: true, isInSitemap: true },
  { id: 'about', path: '/sobre', isInNav: true, isInSitemap: true },
  { id: 'agreements', path: '/convenios', isInNav: false, isInSitemap: true },
  { id: 'contact', path: '/contactos', isInNav: true, isInSitemap: true },
  { id: 'privacy', path: '/politica-de-privacidade', isInNav: false, isInSitemap: false },
] as const satisfies readonly PageConfig[];

/** One page per service (/servicos/<slug>): the main surface for searches like "implantes Amora". */
export const servicePages: readonly PageConfig[] = serviceConfigs.map((service) => ({
  id: `service-${service.id}`,
  path: `/servicos/${service.slug}`,
  isInNav: false,
  isInSitemap: true,
}));

/** Static pages plus service pages: what the router tests and sitemap.xml cover. */
export const allPages: readonly PageConfig[] = [...pages, ...servicePages];

export type PageId = (typeof pages)[number]['id'];

/** Path of a page by id: `pathOf('contact')` → "/contactos". Use it for every internal link. */
export function pathOf(id: PageId): string {
  // The list is static and PageId comes from it, so the page always exists.
  return pages.find((page) => page.id === id)?.path ?? '/';
}
