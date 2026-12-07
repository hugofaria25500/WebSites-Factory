# salvi-saude — website

Client project of the factory. Niche: **clinicas-dentarias** · Template: **website** · Created: 2026-12-06

All paths in this file are relative to this folder. Factory-wide rules, agents and skills live at
the repo root (`/CLAUDE.md`, `/.claude/`, `/docs/`).

## Read first

| File                                           | What                                                                                              |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [docs/brief.md](docs/brief.md)                 | **The client:** business, audience, services, tone, contacts, status. Source of truth for content |
| `/docs/niches/clinicas-dentarias.md` (repo root)        | What works in this niche: pages, sections, keywords, legal notes                                  |
| [docs/adr/](docs/adr/README.md)                | Decisions specific to this project                                                                |
| `/docs/guides/website-template.md` (repo root) | How this template works                                                                           |

## Where things are

| Path                       | What                                                                                          |
| -------------------------- | --------------------------------------------------------------------------------------------- |
| `src/config/site.ts`       | Business data: name, contacts, address, hours, social, URL. **One source for the whole site** |
| `src/config/pages.ts`      | Every page: id, path (pt-PT slug), nav, sitemap                                               |
| `src/pages/`               | One component per page; `app/router.tsx` maps page ids to them                                |
| `src/sections/`            | Page sections (hero, services, FAQ, CTA...)                                                   |
| `src/content/`             | Structure of lists (services, FAQ, testimonials): ids and icons                               |
| `src/i18n/locales/<lang>/` | **All text**, one JSON per page (`pt-PT` default, `en`)                                       |
| `src/styles/globals.css`   | Design tokens: brand color, radius, font                                                      |
| `public/`                  | Static files; `.htaccess` (Hostinger) and `_headers` (Cloudflare preview)                     |
| `plugins/seo.ts`           | Builds `<head>` tags, `sitemap.xml` and `robots.txt` from the config                          |
| `plugins/prerender.ts` | After the build, writes one HTML file per page (own head, JSON-LD, summary) and `404.html` ([ADR 0002](docs/adr/0002-route-shells-for-seo.md)) |

## Commands

| Task                  | Command                                                     |
| --------------------- | ----------------------------------------------------------- |
| Dev server            | `pnpm dev` → http://localhost:5173                          |
| Tests / coverage      | `pnpm test` / `pnpm coverage`                               |
| Lint, types, format   | `pnpm lint && pnpm typecheck && pnpm format:check`          |
| Production build      | `pnpm build` → `dist/`                                      |
| E2E (build + preview) | `pnpm e2e` (once: `pnpm e2e:install`)                       |
| Google reviews        | `pnpm reviews:find "<name town>"` then `pnpm reviews:fetch` (needs `.env`, [ADR 0001](docs/adr/0001-google-reviews.md)) |
| Client preview        | `pnpm deploy:preview` → Cloudflare Pages (`/preview` skill) |
| Production            | Upload `dist/` to Hostinger (`/launch` skill)               |

## Rules for this project

- Content comes from `docs/brief.md`. Missing information → `[PLACEHOLDER: what is missing]`, never invented (no fake reviews, prices, certifications or numbers).
- No forms and no backend: contact is phone, WhatsApp and email ([ADR 0007](/docs/adr/0007-website-template.md)).
- New page → `/new-page`. New section or component → `/new-component`.
