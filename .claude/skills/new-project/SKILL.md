---
name: new-project
description: Create a new client project (website or web app) inside a niche — copies the right template to projects/<niche>/<company>, fills the brief, applies the brand and first content, and verifies it builds. Run once per client.
argument-hint: <niche> <company> [website|webapp] — e.g. "clinicas-dentarias sorriso-azul website"
disable-model-invocation: true
---

# New client project

Arguments: **$ARGUMENTS**

## 1. Collect (ask for anything missing — don't guess)
| | |
|---|---|
| Niche slug | kebab-case, Portuguese like the existing ones (`ls projects/` and `ls docs/niches/`), e.g. `clinicas-dentarias` |
| Company slug | kebab-case, e.g. `sorriso-azul` |
| Template | `website` (marketing site, no backend — the default) or `webapp` (accounts, data, admin area). Explain the difference if the user is unsure; [ADR 0006](../../../docs/adr/0006-website-factory-monorepo.md) |
| Java package | webapp only, e.g. `pt.sorrisoazul.app` |
| What the client gave you | Any notes, texts, logo, colors, contacts — paste them in |

## 2. Prepare
- Clean git tree; `git switch main && git pull`; `git switch -c feat/<company>-initial-site`.
- If `docs/niches/<niche>.md` doesn't exist, run the **/new-niche** steps first (or ask the user whether to).

## 3. Create (mechanical part — a script, not by hand)
```bash
node scripts/new-project.mjs --template <website|webapp> --niche <niche> --company <company> [--package <java.package>]
```
It copies the template (without `node_modules`, builds...), sets package/Docker/Cloudflare/Java names and fills the `{{PLACEHOLDERS}}` of `CLAUDE.md`, `README.md` and `docs/brief.md`.

## 4. Brief
Fill `projects/<niche>/<company>/docs/brief.md` with what the user gave you. Every unknown stays `[PLACEHOLDER: ...]` and goes to "Open questions". Show the open questions to the user.

## 5. Make it theirs (website)
1. `src/config/site.ts` — real business data from the brief (name, legal name, NIF, URL, contacts, address, hours, social, `businessType` from schema.org, e.g. `Dentist`, `HealthClub`).
2. `src/config/pages.ts` + router + i18n — the pages the niche playbook recommends (use `/new-page` for each new one; remove template pages that don't apply).
3. Brand: `src/styles/globals.css` tokens (`--primary`, `--primary-foreground`, `--ring`, `--accent`; contrast ≥ 4.5:1), favicon, logo. Delegate to `ui-designer`.
4. Copy: delegate to `content-writer` (brief + niche playbook → i18n JSON, pt-PT and en). No invented facts.
5. Portuguese-only client? Follow the comment in `src/i18n/resources.ts`.

For a **webapp**: the brand and copy steps apply to `frontend/`; then plan features with `/new-feature`. Ask whether to keep the `project` reference feature (keep it until the first real feature is done).

## 6. Register
Add a row to `projects/README.md` (niche, company, template, status `Draft`, URLs).

## 7. Verify (from the project folder)
- Website: `pnpm install && pnpm lint && pnpm typecheck && pnpm test && pnpm build && pnpm e2e` → open `pnpm dev` and look at it on desktop and a phone-sized window.
- Webapp: `cd backend && ./mvnw verify`, `cd frontend && pnpm install && pnpm lint && pnpm typecheck && pnpm test`, `docker compose up -d --build --wait`, `cd frontend && pnpm e2e`.
Report the real results.

## 8. Commit and hand over
`feat(<company>): create project from <template> template`. Summarize: what's done, the open questions for the client, and the next step (`/preview` to show it to the client).
