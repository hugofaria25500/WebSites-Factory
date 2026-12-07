# Design reference — dental clinic sites

Shared by every project in `projects/clinicas-dentarias/`. It records what two sites the owner
likes do, and the base structure we adopt. **Reference only:** we copy ideas (layout, rhythm,
sections), never their text, photos, logos or brand colors. Each clinic gets its own identity.

- Analysed: 2026-12-06, from the public HTML and CSS.
- Sources: [plenosorriso.pt](https://plenosorriso.pt/) (A) and [dentibus.pt](https://dentibus.pt/) (B).
- **Not seen:** the rendered pages and the photos (only file names, alt text and CSS). Layout of
  A is inferred from the markup. Check both in a browser before you rely on a detail.

## 1. The two sites at a glance

| | A — Pleno Sorriso | B — Dentibus |
|---|---|---|
| Kind | Group of 4 clinics, many pages | One clinic, **one page** with anchors |
| Mood | Corporate, friendly, blue | Premium, dark + gold, quiet luxury |
| Stack | WordPress, Betheme, Elementor | WordPress, custom theme |
| Pages | ~15: home, services (+1 page each), team, agreements, clinics, blog, contact, booking | Home only (`#sobre #servicos #espaco #avaliacoes #contacto`) |
| Languages | pt | pt + en (`?lang=en`) |
| Weakness | Heavy, generic builder look; no WhatsApp button | Single page: little SEO surface, services have no own URL |

**Take from A:** a page per service, a visible team page, agreements with logos, one clear
"Marcar Consulta" button everywhere. **Take from B:** the calm, premium look, the clinic gallery,
the numbered differentiators, the stats band, the legal strip with ERS and Livro de Reclamações.
**Beat both:** real SEO (page per service and per city/area), no heavy builder, fast, WhatsApp.

## 2. Page structure

### A — site map
`Início` · `Serviços Clínicos` (dropdown: Estética Dentária, Endodontia, Periodontia, Ortodontia,
Implantologia, Ver todos) · `Quem Somos` (dropdown: Acordos e Protocolos, Campanhas, Clínicas,
Marcar Consulta) · `Corpo Clínico` · `Blog` · `Contacto` · button **Marcar Consulta**.
Flat Portuguese slugs: `/estetica-dentaria/`, `/corpo-clinico/`, `/acordos-e-protocolos/`.
Footer: legal notices, privacy and cookies, EU ODR link, Livro de Reclamações, clinics, social.

### A — home, in order
1. Header: logo, menu with image dropdown, button.
2. Hero: H1 *"Criamos Sorrisos, Melhoramos Vidas"*, one line, one button, doctor image (split layout).
3. Quote block: one sentence on the mission and a "Saber mais".
4. **Services grid:** 6 image cards (title, one line, "Saber mais").
5. "Por que escolher": 3 numbered points with icons.
6. Photo strip of the clinic (5 images).
7. Clinics: address, phones, email and hours per location, map image.
8. Agreements: grid of ~25 partner logos.
9. Recognition: award badge.
10. Google reviews (6).
11. Final CTA band, footer, cookie bar.

### B — home, in order
1. Header: logo, 5 anchors, PT/EN switch, button **Marcar Consulta**. Shrinks on scroll (84 → 66 px).
2. Hero (full screen): eyebrow "Desde 2005 · Clínica Dentária", H1 with one emphasised word, lead,
   two buttons (solid + outline), doctor portrait.
3. **Stats band:** 4 counters (years, patients, specialties, satisfaction).
4. Doctor intro: portrait, heading, two paragraphs, credential line with OMD number.
5. **Clinic gallery:** 12 photos with captions (waiting room, surgery, equipment, children's room).
6. **Why us:** 4 numbered items (01–04).
7. **Services:** 16 cards grouped in 5 categories, each with image, category tag, one line.
8. Before/after cases (4 pairs).
9. Google reviews heading.
10. Contact: address, phone, email, hours, WhatsApp, map behind cookie consent.
11. **Legal strip:** ERS number, ERS, Livro de Reclamações and Livro de Elogios logos. Footer.

## 3. Design tokens

### B — Dentibus (exact, from `style.css`)
| Token | Value | Use |
|---|---|---|
| ink | `#25292B` | text, dark sections |
| ink-deep | `#1D2022` | hero, stats band, deepest dark |
| gold | `#E9D3A1` | accent, solid button, eyebrow |
| gold-soft | `#F0E1C2` | button hover |
| caramel | `#8C673A` | gold shadow, small accents |
| canvas | `#F5F2EC` | light section background |
| canvas-2 | `#EFE9DD` | alternate light background |
| glass-light | `rgba(255,255,255,.55)` + blur 16px | glass buttons and cards |
| radius | **4 px max** | sharp, architectural corners |
| shadows | `0 14px 36px -14px rgba(37,41,43,.16)`, `0 32px 70px -24px rgba(37,41,43,.24)` | soft, long, low contrast |
| ease | `cubic-bezier(.25,.1,.25,1)`, out: `cubic-bezier(.16,1,.3,1)` | |

- **Fonts:** headings Century Gothic → **Jost** (300–700), body **Inter** (300–700).
- **Headings:** uppercase, `letter-spacing: .05em`, weight 400 with the emphasised word at 500 in gold,
  size `clamp(1.75rem, 4.4vw, 3.5rem)`, line-height 1.16.
- **Eyebrow:** 9 px, weight 700, uppercase, `letter-spacing: .26em`, gold, with a thin line each side.
- **Nav links:** 10 px, 600, uppercase, `.16em`, underline grows from 0 on hover.
- **Spacing:** fluid. Sections `clamp(4.5rem, 3.4rem + 4vw, 8rem)` vertical, `clamp(20px, 6vw, 80px)` sides.
- **Motion:** buttons lift 2 px on hover; `reveal` fade-in on scroll (staggered `d1`, `d2`); `prefers-reduced-motion` respected.
- Note: 9–10 px text is too small. We keep the look at 12–14 px (WCAG, and ERS asks for legible text).

### A — Pleno Sorriso (most used values in the CSS)
| Token | Value | Use |
|---|---|---|
| blue | `#2B6CF5` | main brand, buttons, links (most frequent color) |
| navy | `#204289` | headings, dark bands |
| teal | `#036A96` | secondary accent |
| ink | `#161922` | text |
| sky | `#D5E5EE`, `#F5F5F5` | soft backgrounds |
| greys | `#626262`, `#5C6F84`, `#333333` | body text |

- **Fonts:** Plus Jakarta Sans (400–700) and Poppins (300–700). Builder defaults (Roboto) remain in the CSS.
- Rounded cards, image on top, white background, blue buttons. Standard builder rhythm; no distinctive motion.

## 4. Images

| Where | What | Notes |
|---|---|---|
| Hero | Doctor portrait (PNG cut-out, A and B) | B has no background photo, only a dark hero with a faint grid |
| Gallery (B) | 12 clinic photos, 900×700 | waiting room, surgery, equipment, exterior, children's rooms, CBCT |
| Service cards | A: photo per service. B: illustration/icon per service (PNG) | B repeats images across similar services |
| Cases (B) | Before/after pairs | **Avoid** for us: see section 6 |
| Reviews (A) | Google profile pictures | **Avoid** for us: see section 6 |
| Logos | Own SVG/PNG logo; ERS, Livro de Reclamações, Livro de Elogios badges | |
| Partners (A) | ~25 insurer/agreement logos | only with permission of each |

For our sites: real photos of the clinic and team (with consent), `.webp`, explicit `width`/`height`,
`loading="lazy"` below the fold, meaningful `alt`. No stock photos of "patients" presented as real.

## 5. Base structure for our clinic sites

Pages (slugs in Portuguese; `✓` = already in the template):

| Page | Path | In nav | Notes |
|---|---|---|---|
| Home | `/` | ✓ | sections below |
| Services | `/servicos` | ✓ | index of all services |
| One page per service | `/servicos/<slug>` | in services dropdown | **new:** own title, description, FAQ, CTA; in sitemap. Main SEO surface |
| Team | `/equipa` ✓ | ✓ | photo, role, cédula number and body |
| Agreements | `/convenios` ✓ | footer | real conditions only |
| About | `/sobre` ✓ | ✓ | story, space, values |
| Contact | `/contactos` ✓ | ✓ | map link, hours, phone, WhatsApp, email |
| Privacy | `/politica-de-privacidade` ✓ | footer | |
| Blog / tips | `/dicas` | optional | later, for SEO |

Home sections, in order:
1. **Hero** — eyebrow (area + type), H1 with one emphasised word, one line, two buttons (call / WhatsApp), photo or portrait.
2. **Trust band** — only verifiable items: ERS registration, years (if real), specialties offered, hours. No invented numbers.
3. **Services** — category groups, cards with icon, one line, link to the service page.
4. **Why us** — 3–4 numbered points. Facts only.
5. **The space** — photo gallery with captions.
6. **Team** — 3–4 cards with cédula, link to the team page.
7. **Agreements** — logos or text, only if real.
8. **FAQ** — first visit, payment, emergencies, children (feeds search results).
9. **Contact** — address, hours, phone, WhatsApp, email, directions.
10. **Legal strip** — ERS number, licence, Livro de Reclamações.

Layout components to build once in the template (not per clinic): `StatsBand`, `NumberedFeatures`,
`Gallery`, `ServiceCategoryGroup`, `ServicePage`, `LegalStrip`, a header that shrinks on scroll,
a `Reveal` fade-in that honours reduced motion.

## 6. What not to copy (Portuguese health advertising rules)

Both sites do things our playbook ([docs/niches/clinicas-dentarias.md](../../docs/niches/clinicas-dentarias.md))
treats as risky. Check the playbook's Legal section before adding any of these.

| Seen on the reference | Our rule |
|---|---|
| "Melhor clínica de Portugal" (review quote), "Taxa de satisfação" stat, "Excelência" | No superlatives or self-praise (OMD code, ERS). Don't show unverifiable stats |
| Before/after patient photos | Patient identification and result claims: avoid unless the playbook says it is allowed |
| Patient reviews as marketing | Not as testimonials. A link to the Google profile is the safest option |
| Award badge ("Melhores PME") | Only if real, current and documented |
| "Especialistas" for every dentist | Specialist title only when the Ordem granted it |
| Staff without cédula numbers | Show cédula number and body for every professional shown |
| Map loaded before consent | Load a map only after consent, or use a plain "Ver no mapa" link (no third-party cookies, no form) |

## 7. Decisions to take with the owner

1. **Mood for Salvi-Saúde:** dark and gold like B, or light and blue/teal like A? Proposal: a light,
   warm canvas (as B's `canvas`) with one deep brand color, and dark bands for the hero and stats.
2. **One page vs many:** many pages (A) for SEO, with B's polish. Recommended.
3. **Fonts:** a geometric display font (Jost-like) for headings plus Inter for body. Needs a self-hosted
   font dependency (`@fontsource-variable/jost`): say why in the PR.
4. **Corners:** B's 4 px is distinctive; our current 20 px is friendlier. Pick one for the whole site.
5. **Photos:** the clinic must supply real photos; without them we use clean illustrations or none.

## 8. Animation when a clinic has no photos

The owner liked this one (Patyly, 2026-12-07). Use it where a photo would go, in the intro section.

**What it looks like:** the clinic's symbol beats gently in a white circle; four service icons
orbit it on a dashed ring, always upright; a faint ring pulses outwards. In the hero, small copies
of the symbol rise slowly.

| Piece | Where (in [patyly](patyly/)) |
|---|---|
| Orbit illustration | `src/components/SmileOrbit.tsx`, used by `src/sections/IntroSection.tsx` |
| Rising symbols in the hero | `src/components/HeroBackground.tsx` |
| Animations (`beat`, `orbit`, `ring`, `rise`) | `src/styles/globals.css` |
| Symbol | `src/assets/mark.svg` |

To reuse it, copy those pieces into the new project (projects never import from each other), then:

- Swap `mark.svg` for the new clinic's symbol and keep its `width`/`height` in step.
- Pick four icons that match services the clinic really offers.
- Write the illustration's description in `intro.imageAlt` (both languages).
- Keep every animation behind `motion-safe:`, so it stops for visitors who ask for less motion.

Replace it with real photos when the clinic sends them.
