# Launch checklist (websites)

Used by the `site-auditor` agent and the `/launch` skill. Everything in **Blocker** must be done
before a site goes to production.

## Blocker
**Content**
- [ ] No `[PLACEHOLDER` left: `git grep -n "PLACEHOLDER" -- src public` is empty
- [ ] No template leftovers: `git grep -nE "Empresa Exemplo|example\.pt|500000000|351910000000" -- src public` is empty
- [ ] Every fact (prices, years, numbers, certifications, testimonials) is in `docs/brief.md`; testimonials have the client's permission
- [ ] pt-PT spelling and vocabulary; both languages complete (`pnpm test` checks the keys)

**Business data** (`src/config/site.ts`)
- [ ] Name, legal name, NIF, phone, WhatsApp, email, address, hours match the brief and the Google Business Profile
- [ ] `url` is the real production domain, `https://`, no trailing slash
- [ ] Every contact button works on a phone: Call, WhatsApp, Email, Directions

**SEO**
- [ ] Each page: title ≤ 60 chars, description 50–160 chars, one `<h1>`
- [ ] `ogImage` set (1200×630 in `public/`), favicon is the client's
- [ ] `businessType` is the most specific schema.org type

**Legal (Portugal / EU)**
- [ ] Privacy policy reviewed with the client, "last updated" date filled, matches what the site does
- [ ] Livro de Reclamações link in the footer; legal name + NIF visible
- [ ] Niche notices from the playbook (e.g. health regulator registration number)
- [ ] Health sites: `site.health` filled, licence number for every professional shown, no forbidden wording (free, best, guaranteed), no patient testimonials
- [ ] Any third-party script/embed added → policy, CSP (`.htaccess` + `_headers`) and consent updated

**Quality**
- [ ] `pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm e2e` all green
- [ ] Looked at on a real phone

**Deploy**
- [ ] `.htaccess` www / non-www rule uncommented to match `site.url`
- [ ] Client approved the preview (date in the brief's Log)

## After upload
```bash
curl -sI http://<domain>/ | head -3                     # 301 → https
curl -sI https://<domain>/ | grep -iE "strict-transport|content-security"   # present
curl -sI https://<domain>/ | grep -i x-robots           # must be EMPTY in production
curl -s  https://<domain>/sitemap.xml | head -5         # real domain
curl -sI https://<domain>/contactos | head -1           # 200
```
- [ ] Google Search Console: domain verified, sitemap submitted
- [ ] Google Business Profile links to the site
- [ ] `docs/brief.md` and `projects/README.md` updated (status `Live`, URL)

## Should fix / nice to have
- Images: `.webp`/`.avif`, under ~300 KB, `width`/`height`, `loading="lazy"` below the fold
- PageSpeed Insights (mobile) ≥ 90 for performance, accessibility, SEO
- Cookieless analytics (e.g. Cloudflare Web Analytics, Plausible) if the client wants numbers — update the policy and CSP
