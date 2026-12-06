---
name: new-page
description: Add a page to a website project — config, route, navigation, sections, i18n (pt-PT + en), SEO and tests. Use when the user asks for a new page on a site (e.g. "add a team page", "page per service").
argument-hint: <page purpose> [project] — e.g. "implantes dentários for sorriso-azul"
---

# New website page

Page: **$ARGUMENTS**

> **Project:** a website — `projects/<niche>/<company>/` or `templates/website/`. Ask if unclear. Paths below are relative to it. Read its `CLAUDE.md`, `docs/brief.md` and `.claude/rules/website.md`.

1. **Plan** (short, then go unless the user asked to review first): page id (camelCase), Portuguese slug (`/servicos/implantes`), in nav or not, in sitemap or not, the sections it needs (reuse `src/sections/` first; check the niche playbook and other projects of the niche), and where the content comes from in the brief.
2. **Config:** add `{ id, path, isInNav, isInSitemap }` to `src/config/pages.ts`.
3. **i18n:** create `src/i18n/locales/pt-PT/<id>.json` and `en/<id>.json` with `seo.title`, `seo.description`, `title` and section texts; register the namespace in `src/i18n/resources.ts`; add `nav.<id>` to `common.json` (both languages). Content by `content-writer` rules: no invented facts, `[PLACEHOLDER: ...]` for gaps.
4. **Page:** `src/pages/<Name>Page.tsx` — `usePageSeo(...)`, `<PageHeader>` with the single `<h1>`, sections, and a contact CTA at the end (`<CtaSection />`).
5. **Router:** add the id → element in `pageElements` (`src/app/router.tsx`); TypeScript fails until you do.
6. **Links:** link to it from related pages with `pathOf('<id>')`.
7. **Tests:** `app/router.test.tsx` already renders every page (one `<h1>`). Add a component test only for new behavior.
8. **Verify:** `pnpm lint && pnpm typecheck && pnpm test && pnpm build` (check `dist/sitemap.xml`), then look at it in `pnpm dev` on mobile width.
9. Commit: `feat(<company>): add <page> page`.
