# ADR 0008 — Hosting: Cloudflare Pages for client previews, Hostinger for production

- **Status:** Accepted
- **Date:** 2026-12-06

## Context
Clients need to see their site before it goes live, and the live site must be on hosting the
owner already uses and can bill for. Previews must never compete with the live site in Google.

## Options considered
### Option A — Hostinger for everything (previews in a subfolder or temporary domain)
- ✅ One provider.
- ❌ Previews take hosting slots, are slower to publish, and are easy to leave indexable.

### Option B — Cloudflare Pages for previews, Hostinger for production
- ✅ Previews in one command (`pnpm deploy:preview`), free, on a CDN, a stable URL per client.
- ✅ Production stays on the owner's Hostinger plans.
- ❌ Two providers, two sets of header files.

## Decision
We choose **Option B**.

| | Preview | Production |
|---|---|---|
| Where | Cloudflare Pages, `https://<niche>-<company>.pages.dev` | Hostinger shared hosting (websites) / Hostinger VPS with Docker (webapps) |
| How | `pnpm deploy:preview` (wrangler, `wrangler.toml`) — `/preview` skill | Upload `dist/` contents to `public_html/` — `/launch` skill |
| Headers | `public/_headers` (read only by Cloudflare) — includes **`X-Robots-Tag: noindex`** | `public/.htaccess` (Apache/LiteSpeed): HTTPS redirect, SPA fallback, security headers, caching |
| Indexed by Google | Never | Yes |

- Webapps can't be previewed on Pages (they need the backend): show them locally or on the VPS.
- Uploads are done by the owner in hPanel; Claude never handles hosting credentials.

## Consequences
- The noindex rule lives in a file only Cloudflare reads, so production can't inherit it by mistake.
- Security headers exist in two files (`_headers`, `.htaccess`) and must change together (rule in `website.md`).
- Automating the Hostinger upload (FTP/SSH from CI) is possible later with a new ADR and GitHub secrets.
