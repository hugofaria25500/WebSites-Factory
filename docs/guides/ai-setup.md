# How the AI setup works

The factory is configured so that Claude Code works like a disciplined web agency team: it knows
the templates, the niche, the client and the rules. Everything is plain Markdown/JSON you can read
and change.

## The big picture

```
CLAUDE.md                        ← 1. The factory briefing (always loaded)
projects/<niche>/<company>/
├── CLAUDE.md                    ← 1b. The project briefing (loaded when Claude works in that folder)
└── docs/brief.md                ←     The client: facts, tone, open questions
docs/niches/<niche>.md           ← 1c. Niche knowledge, shared by all its projects
.claude/
├── rules/                       ← 2. Coding rules (loaded automatically)
├── agents/                      ← 3. Specialists Claude can delegate to
├── skills/                      ← 4. Step-by-step recipes you trigger with /name
├── hooks/                       ← 5. Scripts that enforce safety automatically
└── settings.json                ←    wires the hooks + permissions
```

Agents, skills, rules and hooks **must** live in `.claude/` at the repo root: that's where Claude
Code loads them from. Everything meant for reading (guides, decisions, playbooks) lives in `docs/`.

**Path convention:** rules, agents and skills write paths relative to the **project folder**
(`src/config/site.ts` means `projects/<niche>/<company>/src/config/site.ts`). Paths starting with
`/` (`/docs/adr/`) are from the repo root.

## 1. `CLAUDE.md` files — the briefings
| File | Loaded | Says |
|---|---|---|
| `/CLAUDE.md` | Every session | What the factory is, where things are, which skill for which job, non-negotiables |
| `<project>/CLAUDE.md` | When Claude reads files in that project | The client, the template, the project's files and commands |

Personal preferences go in `CLAUDE.local.md` (git-ignored) or `~/.claude/CLAUDE.md`.

## 2. Rules — `.claude/rules/*.md`
Files **without** `paths:` are always loaded; files **with** it load only when Claude touches matching files.

| File | Loaded for | Covers |
|---|---|---|
| `general.md` | always | Principles, naming, comments, dependencies, definition of done |
| `git.md` | always | Branches, Conventional Commits (scope = company), one project per PR |
| `security.md` | always | Secrets, auth, validation, headers, logging |
| `testing.md` | always | Test layers for both templates and the factory, coverage |
| `documentation.md` | always | Briefs, niche playbooks, specs, ADRs (factory vs project) |
| `website.md` | website projects (`src/`, `public/`...) | Structure, single sources of truth, content, SEO, contacts, legal |
| `frontend-styling.md` | any frontend | Tokens, typography (app vs site scale), spacing, a11y, i18n |
| `frontend-react.md` | `**/frontend/**` | Webapp frontend: structure, state, data fetching, forms |
| `backend-java.md`, `backend-api.md`, `database.md` | `**/backend/**` | Webapp backend |
| `docker-ci.md` | Docker / CI files | Images, compose, monorepo CI |

**To change a rule:** edit the file. If it is a real decision, write an ADR too (`/new-adr`).

## 3. Agents — `.claude/agents/*.md`
Claude delegates to them when the task matches, or you ask: *"use the site-auditor on sorriso-azul"*.

| Agent | Role | Edits? |
|---|---|---|
| `content-writer` | pt-PT/en copy and SEO text from the brief + niche playbook; never invents facts | Text only |
| `ui-designer` | Brand, design system, layout, accessibility | Yes |
| `frontend-dev` | React for websites and webapp frontends | Yes |
| `site-auditor` | Pre-launch audit: placeholders, claims, SEO, a11y, legal, deploy files | **No** |
| `architect` | Plans, specs, ADRs | Docs only |
| `backend-dev`, `db-migration` | Webapp backend and schema | Yes |
| `test-writer`, `debugger` | Tests; root cause + fix | Yes |
| `devops` | Docker, CI, deploy files | Yes |
| `docs-writer` | Guides, briefs, playbooks | Docs only |
| `code-reviewer`, `security-reviewer` | Review diffs | **No** |

Reviewers and auditors are read-only on purpose: they report, a developer agent fixes.

## 4. Skills — `.claude/skills/<name>/SKILL.md`

| Skill | Example | What it does |
|---|---|---|
| `/new-niche` | `/new-niche ginasios` | Researches a niche and writes its playbook |
| `/new-project` | `/new-project ginasios fit-lab website` | Creates a client project from a template, fills brief, brand, content; verifies |
| `/new-page` | `/new-page team page for fit-lab` | Page + route + nav + i18n + SEO + tests |
| `/new-component` | `/new-component PricingSection` | Section/component with tokens, i18n, a11y and a test |
| `/preview` | `/preview fit-lab` | Publishes a client preview on Cloudflare Pages |
| `/launch` | `/launch fit-lab` | Audit → build → Hostinger upload steps → live checks |
| `/new-feature` | `/new-feature class booking` | Webapp: spec → plan → **your approval** → code → review |
| `/fix-bug` | `/fix-bug mobile menu doesn't close` | Reproduce → failing test → fix → verify |
| `/new-migration`, `/sync-api` | | Webapp database and API client |
| `/new-adr` | `/new-adr add a booking widget` | Decision record (factory or project) |

`/new-project`, `/preview` and `/launch` only run when **you** type them: they create projects or publish.

## 5. Hooks — `.claude/hooks/`

| Hook | When | What it does |
|---|---|---|
| `protect-files.mjs` | Before editing a file | **Blocks** edits to `.env`, keys, lockfiles, any project's generated API client / `openapi.json`, and committed migrations |
| `guard-commands.mjs` | Before a shell command | **Blocks** `rm -rf /`, force push, `--no-verify`, `DROP TABLE`... **Asks** before `git reset --hard`, `docker compose down -v`, `git push`... |
| `format-file.mjs` | After editing a file | Runs Prettier from the nearest project with Prettier installed |

Test them: `node --test .claude/hooks/*.test.mjs` (CI runs them with the `scripts/` tests).

## 6. `settings.json`
- **permissions.allow:** commands Claude can run without asking (tests, builds, read-only git).
- **permissions.deny:** files Claude can never read (`.env`, keys).
- **hooks:** connects the scripts above to the right moments.

Personal overrides go in `.claude/settings.local.json` (git-ignored).
