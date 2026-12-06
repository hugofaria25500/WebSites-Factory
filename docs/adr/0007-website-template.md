# ADR 0007 — Website template: static React SPA, contact by phone/WhatsApp/email

- **Status:** Accepted
- **Date:** 2026-12-06

## Context
Most clients need a fast, findable site with their services and a way to contact them, not an
application. The site must rank in Google for local searches, look good on phones, and be cheap to
host. The team already knows React + TypeScript + Tailwind from the webapp template.

## Options considered
### Option A — Astro (static HTML per page, React islands)
- ✅ Best SEO and speed: real HTML per page.
- ❌ A second framework to learn and maintain next to the webapp's React SPA.

### Option B — Vite + React SPA, reusing the webapp frontend's stack
- ✅ Same tools, rules, components and tests as the webapp; one way of working.
- ❌ The HTML is empty until JavaScript runs: Google renders it (slower indexing), social link previews don't.

### Option C — Vite + React with pre-rendering per route
- ✅ Real HTML per page with the same stack.
- ❌ Younger tools, more build complexity.

## Decision
We choose **Option B**, chosen by the owner, with mitigations for its SEO weakness:
- `plugins/seo.ts` writes the default `<head>` (title, description, canonical, Open Graph, schema.org `LocalBusiness` JSON-LD) into `index.html` at build time from `src/config/site.ts`, so link previews (WhatsApp, Facebook) and non-JS crawlers see real data. It also generates `sitemap.xml` and `robots.txt` from `src/config/pages.ts`.
- `usePageSeo` updates those tags on each page at runtime.
- The language is never taken from the browser (Googlebot uses English): Portuguese is indexed.
- Not-found pages get `noindex` (the server answers 200 for every path).

Other decisions:
| Topic | Decision | Why |
|---|---|---|
| Contact | Phone, WhatsApp and email links — **no forms, no backend** | Zero servers, nothing to secure; how local clients actually contact businesses |
| Business data | One file, `src/config/site.ts` | Header, footer, contact page, privacy policy and SEO never disagree |
| Text | i18n JSON per page (`pt-PT` default, `en`) | Same rule as the webapp; content separate from code |
| Removed from the webapp stack | TanStack Query, React Hook Form, Zod, Zustand, MSW, orval, sonner, JetBrains Mono | No API, no forms, no client state |
| Theme | Light only | Brand fidelity; one theme to check |
| Legal (PT/EU) | Privacy policy page, Complaints Book link in the footer, no tracking cookies by default | Mandatory for businesses in Portugal; consent banner avoided |
| Tests | Vitest for logic and every page; Playwright smoke on the production build (desktop + mobile) | Catches broken pages, SEO tags and contact links |

## Consequences
- Sites share the webapp's skills, agents and styling rules.
- If a client needs rich SEO content (blog, many landing pages) the SPA may not be enough: revisit with a new ADR (pre-rendering or Astro).
- A client wanting a form or online booking needs a project ADR (form service, booking widget, or the webapp template).
