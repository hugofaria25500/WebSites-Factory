# Starting a client project

From "new client" to "site live". With Claude, each step is one skill.

```
 /new-niche <niche>         once per niche: research → docs/niches/<niche>.md
 /new-project <niche> <co>  copy template → brief → brand → content → checks
 /new-page, /new-component  build what the client needs
 /preview <co>              Cloudflare Pages URL for the client (noindex)
 /launch <co>               audit → build → upload to Hostinger → live checks
```

## 1. Pick the template

| The client needs… | Template |
|---|---|
| A site that presents the business and gets calls/WhatsApp messages | **`website`** — the default |
| User accounts, data stored per user, an admin area, online booking with logins | **`webapp`** |

Not sure? Start with `website`. Moving to `webapp` later is a new project folder.
Why two templates: [ADR 0006](../adr/0006-website-factory-monorepo.md), [ADR 0007](../adr/0007-website-template.md).

## 2. Niche playbook
Check [`docs/niches/`](../niches/README.md). If the niche is new, run `/new-niche <slug>` first:
it researches the niche (pages that work, keywords, Portuguese advertising rules) once, for every
future client in it.

## 3. Create the project

```
> /new-project clinicas-dentarias sorriso-azul website
```

The skill asks for what's missing, then runs the script and does the content work. The script alone:

```bash
node scripts/new-project.mjs --template website --niche clinicas-dentarias --company sorriso-azul
node scripts/new-project.mjs --template webapp  --niche ginasios --company fit-lab --package pt.fitlab.app
```

It copies the template to `projects/<niche>/<company>/` and renames what must be unique per
project: npm package, Cloudflare project (`<niche>-<company>`), Docker Compose project, Java package.

## 4. Fill it

| What | Where | Who |
|---|---|---|
| Client facts, tone, open questions | `docs/brief.md` | You + Claude, from the client's material |
| Business data | `src/config/site.ts` | Claude, from the brief |
| Pages | `src/config/pages.ts` | `/new-page` |
| Copy (pt-PT + en) | `src/i18n/locales/` | `content-writer` agent |
| Brand (colors, font, logo) | `src/styles/globals.css`, `public/` | `ui-designer` agent |

Gaps stay as `[PLACEHOLDER: ...]` — never invented. They show up in previews and block the launch.

## 5. Preview, then launch
- `/preview <company>` → send the `*.pages.dev` link to the client.
- Client approves → `/launch <company>`. Full list: [launch checklist](launch-checklist.md); how: [deploy guide](deploy.md).

## 6. Keep the factory improving
| You learned… | Put it in |
|---|---|
| Something about the niche (a section that converts, a legal detail) | `docs/niches/<niche>.md` |
| A fix every site needs | `templates/website/` (and tell Claude which existing projects to update) |
| The same correction to Claude twice | `.claude/rules/` |

## GitHub settings (once for this repository)
Replace `OWNER/REPO`:

```bash
# Alerts when a dependency of ANY project gets a known vulnerability
gh api -X PUT repos/OWNER/REPO/vulnerability-alerts

# Squash-merge only, delete branches after merge (matches .claude/rules/git.md)
gh repo edit OWNER/REPO --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false --delete-branch-on-merge
```

Branch protection that requires green CI needs a paid plan on private repositories. The required
check names are `detect` and `security` (the per-project jobs only exist when a project changed).
