---
name: preview
description: Publish a website project to Cloudflare Pages as a client preview (noindex) and return the URL. Use when the user wants to show a site to a client before it goes live.
argument-hint: <company or project path>
disable-model-invocation: true
---

# Client preview (Cloudflare Pages)

Project: **$ARGUMENTS** — a website in `projects/<niche>/<company>/`. Commands run from that folder.
How it works and why: `/docs/guides/deploy.md`.

1. **Confirm** with the user: this publishes the site at a public `*.pages.dev` URL (kept out of Google by `X-Robots-Tag: noindex` in `public/_headers`). Content still marked `[PLACEHOLDER: ...]` will be visible — list it (`git grep -n PLACEHOLDER -- src`) and ask whether that's fine for this preview.
2. **Checks:** `pnpm lint && pnpm typecheck && pnpm test`. Don't publish a red build.
3. **Cloudflare login (once per machine):** `pnpm dlx wrangler@4 whoami`. If not logged in, ask the user to run `pnpm dlx wrangler@4 login` themselves (it opens the browser) — never handle their credentials.
4. **First preview of this project only:** create the Pages project (name from `wrangler.toml`):
   `pnpm dlx wrangler@4 pages project create <name> --production-branch main`
5. **Publish:** `pnpm deploy:preview` (builds, then uploads `dist/`). The output shows the URL: `https://<name>.pages.dev`.
6. **Check it:** open the URL; `curl -sI https://<name>.pages.dev | grep -i x-robots-tag` must show `noindex`.
7. **Record:** in `docs/brief.md` set Status `In preview`, the Preview URL, and a Log line; update the row in `projects/README.md`. Commit: `docs(<company>): record preview url`.
8. Give the user the URL and the open questions for the client (from the brief).
