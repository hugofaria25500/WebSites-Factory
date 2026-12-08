# ADR 0002 — Route shells for SEO

- **Status:** Accepted
- **Date:** 2026-12-07

## Context
The site is a single-page app: every URL used to return the same `index.html`. Google runs
JavaScript, but WhatsApp, Facebook and LinkedIn previews do not, and Google indexes plain HTML
faster. With 21 pages (17 services) each page needs its own title, description, canonical URL,
structured data and visible text in the HTML. See [ADR 0007](/docs/adr/0007-website-template.md).

## Options considered
### Option A — Keep the SPA, set tags with JavaScript only
- ✅ Nothing to build
- ❌ Link previews and non-JS crawlers see the home page for every URL

### Option B — Full pre-rendering / SSR (render the React app at build time)
- ✅ Complete HTML for every page
- ❌ New tooling; hydration problems with `Reveal`, `CountUp` and `IntersectionObserver`

### Option C — Route shells (chosen)
- ✅ One build step (`plugins/prerender.ts`), no new dependency, no hydration
- ✅ Each page gets its own `<head>`, JSON-LD and a short static summary in `#root`
- ❌ The static summary is short, not the full page; React replaces it when it loads

## Decision
We choose **C**. After the build, `plugins/prerender.ts` writes `servicos.html`,
`servicos/<slug>.html`, `contactos.html`, `politica-de-privacidade.html` and `404.html` from
`dist/index.html`, using `src/lib/page-meta.ts` (the single source of every page's SEO text). A unit
test checks the runtime `usePageSeo` values match it.

Hosting:
- **Apache (Hostinger):** `.htaccess` rewrites `/servicos` → `servicos.html`, sets `DirectorySlash Off`
  (no redirect to `/servicos/`) and `ErrorDocument 404 /404.html` (a real 404 status).
- **Cloudflare Pages (preview):** serves `servicos.html` at `/servicos` by itself.

## Consequences
- Adding a page means adding its text in `page-meta.ts` (the build fails otherwise).
- `site.url` is still `https://www.example.pt`; canonicals, sitemap and JSON-LD use it until the real domain is set.
- **Untested on Hostinger.** After going live check `curl -I /servicos` returns 200 without a redirect and an unknown path returns 404.
- Full SSR stays an option if the shell text proves too thin. The same idea can later be ported to `templates/website`.
