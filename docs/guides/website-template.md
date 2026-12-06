# How the website template works

> Applies to [`templates/website/`](../../templates/website/) and every project created from it.
> Paths are relative to the project folder. Why it is built this way: [ADR 0007](../adr/0007-website-template.md).

A React SPA (Vite, TypeScript, Tailwind 4, shadcn/ui, i18next) with no backend. Visitors contact
the business by phone, WhatsApp or email.

## The big picture

```
 src/config/site.ts ─┬─► header, footer, contact page, privacy policy   (runtime)
 (business data)     └─► plugins/seo.ts ─► index.html <head> + JSON-LD (build time)
 src/config/pages.ts ─┬─► router + header navigation                    (runtime)
 (every page)         └─► plugins/seo.ts ─► dist/sitemap.xml, robots.txt (build time)
 src/i18n/locales/   ───► every visible text, pt-PT and en
```

Change a phone number once, in `site.ts`, and every place that shows it — including Google's
structured data — follows.

## What to edit for a new client

| To change | Edit | Notes |
|---|---|---|
| Name, contacts, address, hours, social, domain | `src/config/site.ts` | `businessType` is a [schema.org type](https://schema.org/LocalBusiness#subtypes): `Dentist`, `HealthClub`, `Restaurant`... |
| Pages and their URLs | `src/config/pages.ts` (+ `app/router.tsx`) | Use `/new-page` |
| Any text | `src/i18n/locales/<lang>/<page>.json` | Same keys in both languages (a test checks) |
| Which services / FAQ / testimonials / agreements exist | `src/content/*.ts` | Ids here, text in i18n. An empty testimonials list hides the section |
| Team members (name, photo, licence number) | `src/config/team.ts` | Role and qualifications in `i18n/.../team.json`; a member without text doesn't compile. Delete the team page if the site has none |
| Health registration numbers (ERS, establishment, licence) | `site.health` in `src/config/site.ts` | Optional. Shown in the footer and on the contact page |
| Languages offered | `LANGUAGES` in `src/i18n/resources.ts` | With one language the switcher disappears |
| Brand color, radius, font | `src/styles/globals.css` | Tokens only; contrast ≥ 4.5:1 |
| Logo, favicon, Open Graph image | `public/` (`favicon.svg`, `og-image.jpg` 1200×630) and `site.ogImage` | |
| Production domain redirect | `public/.htaccess` | Uncomment the www or non-www rule |

## Pages and sections

| Page | Sections |
|---|---|
| Home `/` | Hero (with contact buttons) · services preview · testimonials · FAQ · final CTA |
| Services `/servicos` | Header · services grid · CTA |
| About `/sobre` | Header · story · values · CTA |
| Contact `/contactos` | Header · contact buttons · phone, email, address + directions, opening hours |
| Team `/equipa` | Header · team cards (photo, role, qualifications, licence number) · CTA. In nav and sitemap |
| Agreements `/convenios` | Header · list of agreements with conditions · CTA. In sitemap only; remove if the business has none |
| Privacy `/politica-de-privacidade` | GDPR policy for a site without forms or tracking cookies |
| 404 | Not-found page with `noindex` |

Always present: sticky header with navigation (mobile menu), language switcher, footer with
contacts, hours, social, legal name + NIF, privacy policy and **Livro de Reclamações** link, and a
floating WhatsApp button.

## SEO, in short
- **Build time:** `index.html` gets the home page's title, description, canonical, Open Graph and `LocalBusiness` JSON-LD — what WhatsApp/Facebook previews and non-JS crawlers see.
- **Runtime:** each page calls `usePageSeo({ title, description, path })`, which updates those tags.
- **Sitemap:** pages with `isInSitemap: true`. Submit `https://<domain>/sitemap.xml` in Google Search Console after launch.
- **Language:** Portuguese unless the visitor picks English (stored in `localStorage`). The browser language is ignored so Google indexes Portuguese.

## Contacts
`src/lib/contact-links.ts` builds `tel:`, `https://wa.me/...` (with a prefilled message from i18n)
and `mailto:` links. `<ContactActions />` shows the three buttons; leave `contact.whatsapp` empty
to hide WhatsApp everywhere.

## Making it Portuguese-only
Keep only `'pt-PT'` in `SUPPORTED_LANGUAGES` (`src/i18n/resources.ts`), delete the `en` imports and
files, and remove `<LanguageSwitcher />` from `SiteHeader`.

## Tests

| Command | What |
|---|---|
| `pnpm test` | Unit tests (`lib/`, `hooks/`, i18n key parity) and every page through the real router |
| `pnpm coverage` | Same, with the 80% gate on `lib/` and `hooks/` |
| `pnpm e2e` | Builds, serves `dist/` and runs smoke tests on desktop and mobile |

## Deploying
Preview on Cloudflare Pages, production on Hostinger: [deploy guide](deploy.md).
