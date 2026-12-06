# Niche playbook — Clínicas dentárias (dental clinics)

- **Slug:** `clinicas-dentarias` (folder `projects/clinicas-dentarias/`)
- **Last updated:** 2026-12-06
- **Projects:** see `projects/README.md`
- **Status of the legal section:** read from the primary sources listed at the end on 2026-12-06. What was **not** verified is listed under [Not verified](#not-verified). Not legal advice: have the clinic confirm anything marked ⚠️ with the OMD or its lawyer.

## The business
Private dental practices (medicina dentária): one or a few dentists (médicos dentistas), often a small team with hygienists and assistants. Revenue is per treatment, mostly paid by the patient; some accept insurance or health-subsystem agreements (convenções). Higher-value treatments (implants, orthodontics, rehabilitation) drive the margin.

The market is regulated twice: the **OMD** (Ordem dos Médicos Dentistas) regulates the dentists, and the **ERS** (Entidade Reguladora da Saúde) regulates the establishment and all health advertising — **including websites and social networks**. The ERS has closed and suspended dental establishments (see Sources) and can sanction advertising offences; treat the legal section as a hard requirement.

## Visitors
| | |
|---|---|
| Who visits | Adults choosing a clinic near home or work; parents choosing for children; people with a toothache looking for an urgent appointment; some foreign residents |
| What they want to know first | Where it is, opening hours, can I call/WhatsApp now, which treatments, who the dentists are, whether the clinic accepts my insurance/health plan |
| Main objections | Fear of pain; cost (implants are expensive and not covered by the State — [Deco Proteste](https://www.deco.proteste.pt/saude/higiene-oral/noticias/implantes-dentarios-caros-sem-comparticipacao-estado)); "can I trust them?" |
| How they contact | Phone first (urgent), then WhatsApp. No forms (health data — see Legal) |

Observed on clinic aggregators (not search-volume data): implants, All-on-4/All-on-6, aligners (Invisalign-type), whitening and crowns are the treatments people compare most.

## Recommended template
**`website`** (no backend). A clinic needs a `webapp` only for a patient area, online booking with accounts, or anything that stores clinical data. Health data is a special category under the GDPR (art. 9): that is a project ADR, a data-protection impact assessment and a different hosting conversation — not a quick add-on.

## Pages and sections
| Page | Sections | Notes |
|---|---|---|
| Home `/` | Hero (city + "clínica dentária" + call/WhatsApp), services preview, why choose us (verifiable facts only), team preview, insurance/convenções, FAQ, location + hours, final CTA | **Remove the testimonials section** (see Legal) |
| Serviços `/servicos` | Grid of the treatments the clinic really provides | One page per major service helps local SEO |
| Serviço `/servicos/<slug>` | What it is, who it's for, how it works, FAQ, "avaliação prévia é necessária" notice, CTA | Required notice: see Legal #7 |
| Equipa `/equipa` | Each professional: name, photo, qualifications, **cédula number**, OMD specialty only if granted | Photos need the professional's consent |
| A clínica `/clinica` | Real photos of the premises, equipment, accessibility, parking/transport | No patients in photos |
| Convenções e seguros `/convencoes` | Accepted insurers/subsystems **and their restrictions**, where the contract terms can be consulted | Required by ERS art. 3.º 2 c) |
| Contactos `/contactos` | Phone, WhatsApp, email, address + directions, hours, urgent-care hours if real | |
| Privacidade `/politica-de-privacidade` | Template page, plus a paragraph about health information shared by WhatsApp/phone | Review with the clinic |

Suggested slugs (Portuguese, ASCII): `implantes-dentarios`, `ortodontia`, `branqueamento-dentario`, `odontopediatria`, `endodontia`, `periodontologia`, `cirurgia-oral`, `reabilitacao-oral`, `higiene-oral`, `urgencia-dentaria`. Only for services the clinic actually provides.

## Trust signals (only real ones)
- Dentist names with **OMD cédula number** and qualifications (also a legal requirement when professionals are shown).
- ERS registration and licence numbers in the footer (legal requirement, doubles as trust).
- OMD specialty title **only** when granted by the OMD.
- Years in business, equipment and techniques — with a scientific source if technical claims are made (ERS art. 3.º 2 f).
- Real photos of the clinic and team.
- Google rating shown as a link to the Google Business Profile, not copied testimonials (⚠️ see Legal #5).

## Keywords (pt-PT)
**Hypotheses, not data.** No search-volume source was available. Validate with Google Search Console after launch and Google Keyword Planner before the first project.

| Intent | Patterns |
|---|---|
| Service + city/area | `dentista <cidade>`, `clínica dentária <cidade>`, `clínica dentária <bairro>` |
| Treatment | `implantes dentários <cidade>`, `ortodontia <cidade>`, `branqueamento dentário <cidade>`, `odontopediatria <cidade>` |
| Urgent | `dentista de urgência <cidade>`, `urgência dentária <cidade>` |
| Insurance | `dentista <seguradora/subsistema> <cidade>` |

schema.org `businessType`: **`Dentist`**. Google Business Profile: a dental category, with the same name, address and phone as the site.

## Legal and regulatory (Portugal)
Applies to every page, social post and the Google Business Profile of the clinic. Sources and articles are in the last section.

**Mandatory on the site**
1. **Identification of the clinic** — name/firma, NIF *(can be omitted when the ERS registration number is shown)*, **ERS registration number** (or the establishment's registry number), **operating licence number** (if the clinic needs one), **address**. [ERS Reg. 1058/2016, art. 2.º]
2. **Each professional shown** — **cédula number** + issuing body, and professional qualifications. [Reg. 1058/2016, art. 2.º 3 d) and art. 3.º 2 b)]
3. **A contact for questions** (phone/email/website). [art. 3.º 3] The footer already has it.
4. Text legible (min. 9 pt on the internet), clear and precise. [art. 3.º and 4.º]
5. **Portuguese language.** Foreign languages only when the advertising targets foreigners exclusively or mainly. [art. 3.º 4–5] → **The English version is only allowed when the clinic really targets foreign patients.** Ask the client; otherwise make the site Portuguese-only (see "Making it Portuguese-only" in the website guide).
6. If insurance/agreements are mentioned: state restrictions/exceptions and where the contract terms can be consulted. [art. 3.º 2 c)]
7. Services that need a prior assessment/diagnosis must say so. [art. 3.º 2 g)] → Add "Sujeito a avaliação prévia" to treatment pages.
8. If a technical or scientific claim is made: cite the source. [art. 3.º 2 f)]
9. If prices are shown: what is included, total in euros with taxes, kept up to date; if a campaign has an end date, state it. [art. 3.º 2 d), h)]
10. Footer: privacy policy and Livro de Reclamações (already in the template).

**Forbidden or high risk**
| Practice | Why | Rule |
|---|---|---|
| Promise or guarantee of results/cures, "sem dor", "sem efeitos secundários" | False guarantees | ERS tríptico; RJPPS (DL 238/2015) |
| Inducing treatment without individual assessment, urgency/fear tactics | Induces unnecessary consumption | ERS tríptico; OMD Código Deontológico art. 41.º 4–5 |
| Misleading, "agressivo ou de auto-engrandecimento" copy, superlatives ("o melhor", "líder") | Prohibited content | OMD Código art. 43.º 3 b) ⚠️ treat superlatives as out |
| **Advertising a free service** ("primeira consulta grátis", "avaliação gratuita", "check-up grátis") or one "por tempo excessivamente limitado" | Prohibited content | OMD Código art. 43.º 3 c); ERS manual (free treatments with hidden costs are expressly prohibited) ⚠️ default: do not use |
| **Identifying patients or alluding to their characteristics** — patient testimonials, before/after photos, case studies | Prohibited content for dentists | OMD Código art. 43.º 3 a) ⚠️ default: do not use. The ERS allows genuine, consented testimonials in general, but the stricter OMD rule applies to dentists |
| "Especialista" without an OMD specialty | Misleading title | OMD Código art. 43.º 2: only Ortodontia, Cirurgia Oral, Odontopediatria, Periodontologia, Medicina Dentária Hospitalar, Endodontia, Prostodontia, Saúde Pública Oral; titles in Portuguese, no abbreviations (art. 43.º 1 b) |
| Using the OMD's name or logo | Exclusive right of the OMD | OMD Código art. 43.º 4 |
| Advertising a service the clinic doesn't provide, or agreements it doesn't hold | False | ERS manual |
| Raffles/prizes of health services | Prohibited | ERS tríptico |
| Testimonials given by an actor dressed as a health professional | Misleading | ERS manual (section on testimonials) |

**Health data and the GDPR.** The template has no forms on purpose: a contact form would collect health data. Messages sent by WhatsApp or phone can contain it, so the privacy policy must say how the clinic handles them. Any analytics, pixel or booking widget needs a project ADR first.

**Enforcement is real.** The ERS publishes closures and suspensions of dental establishments. Advertising breaches are sanctionable under art. 8.º DL 238/2015 (via art. 5.º Reg. 1058/2016); fine amounts were not checked.

## Data to collect from each clinic
The answers go in the project's `docs/brief.md` (the `/new-project` skill asks for them). Without the legal block the site cannot go live.

**Legal and identity (blockers)**
- [ ] Firma and commercial name, NIF
- [ ] ERS registration number and/or establishment registry number; operating licence number (ask for a copy of the ERS registration)
- [ ] Address as registered; opening hours; phone, WhatsApp, email; domain (existing?)
- [ ] Each professional: name, **OMD cédula number**, qualifications, OMD specialty (if any), role, photo + consent
- [ ] Insurance/agreements accepted, and their restrictions
- [ ] Who the audience is: only locals, or foreigners too? (decides the English version)

**Content**
- [ ] The treatments the clinic really provides (and which it refers out)
- [ ] What is truly different (years, equipment, technique, languages spoken, accessibility, parking, urgent care hours) — with proof where it is a claim
- [ ] Whether prices are to be shown (default: no; if yes, a price list with what's included)
- [ ] Real photos of the premises/team, logo, brand colors, fonts
- [ ] Social profiles, Google Business Profile link (or "doesn't exist yet")
- [ ] Questions patients ask most (for the FAQ)
- [ ] Tone: "você"/impersonal, formal or warm; what to call patients (the ERS says *utente*, clinics usually say *paciente*)

## Template gaps for this niche
The website template does not yet cover the legal block, so a clinic site needs these changes — to be made once in `templates/website/` (one PR), not per project:
1. `SiteConfig`: optional `health` block with ERS registration, establishment registry number, licence number; shown in the footer and contact page.
2. A **team** content list (name, cédula, qualifications, specialty, photo) and a Team page.
3. Testimonials section removable by config (default off for this niche), no `Review` structured data.
4. Services as one page per service, with the "sujeito a avaliação prévia" notice.
5. Convenções page.
6. Language switcher off when the site is Portuguese-only (works today by editing `SUPPORTED_LANGUAGES`).
7. `site-auditor` checks for this niche (cédula present for every professional, no "grátis/gratuito/melhor/garantido", no testimonials).

## Tone
Calm, clear and reassuring; short sentences; explain procedures without jargon. Avoid fear, urgency and hype ("não espere", "oferta", "melhor preço"). Choose "você" or impersonal wording and keep it consistent.

## What worked (learned from projects)
- _No projects yet._ Add what each project teaches: sections that got calls, questions patients asked, legal questions answered by the OMD/ERS.

## Not verified
- Full text of **Lei n.º 2/2013, art. 32.º** (cited by the OMD Estatuto, art. 107.º) and of **Decreto-Lei n.º 238/2015** itself — known through the ERS tríptico/manual and Reg. 1058/2016 only.
- **Portaria n.º 99/2024** (minimum requirements for dental clinics) and whether the **technical director** (diretor clínico) must be named on the site.
- Whether the **Código Deontológico** text read here (Regulamento n.º 515/2019, *Diário da República* 2.ª série, n.º 115, 18-06-2019) has been amended since.
- How the OMD/ERS treat **Google reviews** shown on the site, and whether a **free first assessment** is accepted in practice. Defaults above are the conservative reading of the text.
- Search volumes for the keywords.

## Sources
- ERS, *Regulamento n.º 1058/2016* (DR 2.ª série, n.º 226, 24-11-2016) — mandatory elements of health advertising. [PDF (copy on omd.pt)](https://www.omd.pt/content/uploads/2017/12/regulamento-ers-1058-2016.pdf)
- ERS, [*Práticas publicitárias em saúde* (tríptico)](https://ers.pt/media/x3enq5ls/triptico_praticas-publicitarias-em-saude_web.pdf) — applies to websites and social media; prohibited practices.
- ERS, [*Manual de boas práticas em publicidade em saúde*](https://www.ers.pt/media/e50by3ag/manual-boas-praticas-publicidade-saude.pdf) — prices, free services, testimonials, before/after.
- OMD, [*Código Deontológico*](https://www.omd.pt/content/uploads/2021/01/omd-codigo-deontologico.pdf) (Regulamento n.º 515/2019), arts. 41.º–45.º — advertising content, specialties, allowed media.
- OMD, [*Estatuto*](https://www.omd.pt/content/uploads/2025/01/estatuto-omd.pdf), art. 107.º — principles of advertising.
- Deco Proteste, [implants are expensive and not covered by the State](https://www.deco.proteste.pt/saude/higiene-oral/noticias/implantes-dentarios-caros-sem-comparticipacao-estado).
- ERS enforcement: [notice on the closure of a dental establishment](https://ers.pt/media/tyzdywow/ers-encerra-establecimento-de-medicina-dentaria_.pdf) — found in search results, **not read in full**; it only supports "the ERS closes dental establishments", not the reason.
