import { expect, test } from '@playwright/test';

// Smoke tests on the production build: the journeys a visitor of a business site takes.

test('home page shows the business and a way to call', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Ligar' }).first()).toHaveAttribute(
    'href',
    /^tel:\+\d+$/,
  );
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
