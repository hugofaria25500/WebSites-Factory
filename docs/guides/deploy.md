# Deploying: previews and production

Previews for the client on **Cloudflare Pages**, production on **Hostinger**
([ADR 0008](../adr/0008-hosting-cloudflare-previews-hostinger-production.md)).
With Claude: `/preview <company>` and `/launch <company>`.

| | Preview | Production |
|---|---|---|
| Website | Cloudflare Pages → `https://<niche>-<company>.pages.dev` (noindex) | Hostinger shared hosting, `public_html/` |
| Web app | Locally (`docker compose up`) or a staging copy on the VPS | Hostinger VPS with Docker |

## Websites

### Preview (Cloudflare Pages)
One-time setup per machine: a free Cloudflare account, then

```bash
pnpm dlx wrangler@4 login        # opens the browser
```

First preview of a project (the name is in its `wrangler.toml`, set by `new-project`):

```bash
cd projects/<niche>/<company>
pnpm dlx wrangler@4 pages project create <niche>-<company> --production-branch main
```

Every preview after that:

```bash
pnpm deploy:preview              # build + upload dist/ → prints the URL
```

Previews are never indexed: `public/_headers` (read only by Cloudflare) sends
`X-Robots-Tag: noindex`. Check: `curl -sI https://<name>.pages.dev | grep -i x-robots`.

### Production (Hostinger shared hosting)
Hostinger serves the static files of `dist/` with Apache/LiteSpeed. `public/.htaccess` (copied
into `dist/`) handles:

| Rule | Why |
|---|---|
| HTTP → HTTPS redirect | Security and SEO |
| www / non-www redirect (commented) | One canonical host — uncomment the one matching `site.url` at launch |
| Unknown paths → `index.html` | The SPA's router serves `/contactos` etc. on a direct visit or refresh |
| Security headers (HSTS, CSP, nosniff, frame, referrer) | Same baseline as the webapp; CSP must list any third-party domain you add |
| `index.html` not cached; `assets/` cached for a year | Visitors get new deploys immediately; hashed files load from cache |

Steps (the `/launch` skill runs the checks around them):

1. `pnpm build` and check it (lint, tests, e2e).
2. Zip the **contents** of `dist/` (include `.htaccess` and `assets/.htaccess`).
3. hPanel → Websites → *domain* → **File Manager** → `public_html/` → upload the zip → **Extract** → delete the zip.
4. hPanel → Security → **SSL**: active for the domain and `www`.
5. Verify (HTTPS redirect, headers, sitemap, a deep link) — commands in the [launch checklist](launch-checklist.md).

To update a live site: same steps; replace the old files.

## Web apps

A webapp needs Java + PostgreSQL, so it runs on a **Hostinger VPS** with Docker, from the production
images in `infra/` ([Docker guide](webapp/docker.md#production)). The first webapp deploy is a
decision to record in that project's `docs/adr/` (`/new-adr`): VPS size, reverse proxy and HTTPS
(e.g. Traefik or Caddy), database backups, how secrets reach the containers.
