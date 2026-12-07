import { allPages } from '@/config/pages';
import { site } from '@/config/site';
import { resources } from '@/i18n/resources';
import i18n from '@/i18n';
import { renderSite } from '@/test/render';
import { buildNotFoundMeta, buildPageMetas } from './page-meta';

const tr = resources['pt-PT'];
const metas = buildPageMetas(site, tr);

describe('page meta', () => {
  it('covers every page of the site once', () => {
    expect(metas.map((meta) => meta.path).sort()).toEqual(allPages.map((p) => p.path).sort());
  });

  it('has a unique title and description per page', () => {
    expect(new Set(metas.map((meta) => meta.title)).size).toBe(metas.length);
    expect(new Set(metas.map((meta) => meta.description)).size).toBe(metas.length);
  });

  it.each(metas.map((meta) => [meta.path, meta] as const))(
    'keeps %s within the Google snippet limits',
    (_path, meta) => {
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expect(meta.description.length).toBeGreaterThanOrEqual(50);
      expect(meta.description.length).toBeLessThanOrEqual(160);
    },
  );

  it('adds breadcrumbs and a Service to service pages', () => {
    const pediatrics = metas.find((meta) => meta.path === '/servicos/pediatria');

    expect(pediatrics?.jsonLd?.map((data) => data['@type'])).toEqual(['BreadcrumbList', 'Service']);
  });

  it('keeps the 404 page out of search results', () => {
    expect(buildNotFoundMeta(site, tr)).toMatchObject({ isNoIndex: true });
  });

  it.each(metas.map((meta) => [meta.path, meta] as const))(
    'matches what %s sets in the browser',
    async (path, meta) => {
      await i18n.changeLanguage('pt-PT');

      renderSite(path);

      await vi.waitFor(() => {
        expect(document.title).toBe(meta.title);
      });
      expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
        'content',
        meta.description,
      );
    },
  );
});
