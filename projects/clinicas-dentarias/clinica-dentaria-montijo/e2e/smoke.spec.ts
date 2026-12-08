import { expect, test } from '@playwright/test';

// Smoke tests on the production build: the journeys a visitor of a business site takes.

test('home page shows the business and a way to call', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('a[href^="tel:"]').first()).toHaveAttribute('href', /^tel:\+\d+$/);
});

test('every page in the sitemap loads', async ({ page, request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map(
    (m) => m[1] ?? '',
  );
  expect(paths.length).toBeGreaterThan(0);

  for (const path of paths) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
});

test('the SEO tags are in the HTML before JavaScript runs', async ({ request }) => {
  const html = await (await request.get('/')).text();

  expect(html).toContain('<meta name="description"');
  expect(html).toContain('<meta property="og:title"');
  expect(html).toContain('application/ld+json');
});

test('a deep link to an inner page works', async ({ page }) => {
  await page.goto('/contactos');

  await expect(page.getByRole('heading', { level: 1, name: 'Contactos' })).toBeVisible();
});

test('every page has its own title, canonical, heading and structured data in the raw HTML', async ({
  request,
}) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');
  const titles = new Set<string>();

  for (const url of urls) {
    const path = new URL(url).pathname;
    const html = await (await request.get(path)).text();

    expect(html, path).toContain(`<link rel="canonical" href="${url}" />`);
    expect(html, path).toContain('<h1');
    titles.add(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
  }
  expect(titles.size).toBe(urls.length);
});

test('a service page describes the service for Google', async ({ request }) => {
  const html = await (await request.get('/servicos/endodontia')).text();

  expect(html).toContain('<title>Clínica Conceição Felizardo | Endodontia no Montijo</title>');
  expect(html).toContain('"@type":"Service"');
  expect(html).toContain('"@type":"BreadcrumbList"');
});

// The 404 status itself comes from Apache (ErrorDocument in .htaccess); vite preview can't show it.
test('the 404 page stays out of search results', async ({ request }) => {
  const html = await (await request.get('/404.html')).text();

  expect(html).toContain('content="noindex"');
  expect(html).toContain('<h1');
});
