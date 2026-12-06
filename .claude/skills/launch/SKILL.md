---
name: launch
description: Take a website project live on Hostinger — pre-launch audit, production build, upload package, post-launch checks and records. Use when a client approved the site and it should go to production.
argument-hint: <company or project path>
disable-model-invocation: true
---

# Launch to production (Hostinger)

Project: **$ARGUMENTS** — a website in `projects/<niche>/<company>/`. Commands run from that folder.
Full checklist: `/docs/guides/launch-checklist.md`. Deploy details: `/docs/guides/deploy.md`.
(A **webapp** goes to a Hostinger VPS with Docker instead: follow `/docs/guides/deploy.md#web-apps`.)

## 1. Audit — must pass before anything else
- Run the `site-auditor` agent on the project. Every **Blocker** is fixed first (fixes go through a normal PR).
- No `[PLACEHOLDER` left: `git grep -n "PLACEHOLDER" -- src public` returns nothing.
- `src/config/site.ts` → `url` is the real production domain (canonical URLs, sitemap and Open Graph depend on it).
- `public/.htaccess`: uncomment the www / non-www rule that matches `site.url`.
- The client approved the preview (ask the user; note it in the brief's Log).

## 2. Build the release
```bash
pnpm install --frozen-lockfile && pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm e2e
```
Then package `dist/` **contents** (including the dotfile `.htaccess`) into `release/<company>-<yyyy-mm-dd>.zip`
(`release/` is git-ignored). Check the zip lists `.htaccess`, `assets/.htaccess`, `index.html`, `sitemap.xml`, `robots.txt`.

## 3. Upload — the user does this in Hostinger (Claude never handles hosting passwords)
Tell the user, step by step:
1. hPanel → Websites → the domain → **File Manager** → `public_html/`.
2. Delete the old site files (keep anything the client hosts there on purpose — ask).
3. Upload the zip, **Extract** it into `public_html/`, delete the zip.
4. hPanel → Security → SSL: certificate active for the domain (and www).

## 4. Check the live site (after the user confirms the upload)
```bash
curl -sI http://<domain>/ | head -3                         # 301 to https
curl -sI https://<domain>/ | grep -iE "strict-transport|content-security|x-robots"   # HSTS + CSP, NO x-robots noindex
curl -s  https://<domain>/sitemap.xml | head -5             # real domain in <loc>
curl -sI https://<domain>/contactos | head -1               # 200 (SPA fallback works)
```
Open the site on a phone; tap Call, WhatsApp, Email, Directions.

## 5. After launch (tell the user)
- Google Search Console: add the domain, submit `https://<domain>/sitemap.xml`.
- Google Business Profile: website link = the domain; same name/address/phone as the site (NAP consistency).

## 6. Record
`docs/brief.md`: Status `Live`, Production URL, Log line. `projects/README.md`: status and URL.
Commit: `docs(<company>): record production launch`.
