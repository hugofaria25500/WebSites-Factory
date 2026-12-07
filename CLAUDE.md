# CLAUDE.md

**Website factory.** This repo builds websites (and sometimes web apps) for small businesses,
grouped by niche. It holds two **templates**, the **client projects** made from them, and the
rules, agents, skills and docs that make every project consistent.
Why it is organized this way: [ADR 0006](docs/adr/0006-website-factory-monorepo.md).

## Where things are
| Path | What |
|---|---|
| `templates/website/` | Frontend-only site: Vite + React SPA, SEO, contact by phone/WhatsApp/email, no backend ([ADR 0007](docs/adr/0007-website-template.md)) |
| `templates/webapp/` | Full-stack app: React + Java 25/Spring Boot 4 + PostgreSQL + Docker ([ADR 0001](docs/adr/0001-baseline-stack-and-conventions.md)) |
| `projects/<niche>/<company>/` | One client project — a copy of a template that runs on its own. Index: `projects/README.md` |
| `docs/guides/` | How-to guides (new project, workflow, website template, deploy, launch checklist, webapp tour) |
| `docs/niches/` | One playbook per niche: visitors, pages, keywords, Portuguese advertising rules |
| `docs/adr/` | Factory-wide decisions. One client's decisions live in its own `docs/adr/` |
| `scripts/` | `new-project.mjs` (create a project), `projects.mjs` (list projects / what changed, for CI) |
| `.claude/` | Rules (auto-loaded), agents, skills, hooks |

## Working in a project
- **Find the project first** (`node scripts/projects.mjs list`). Then read its `CLAUDE.md` and `docs/brief.md`, and the niche playbook `docs/niches/<niche>.md`.
- Paths in rules, agents and skills are **relative to the project folder**; `/docs/...` means the repo root.
- Run commands **from the project folder** — each project has its own `package.json` / `compose.yml` and its `CLAUDE.md` lists them.
- Look for the closest example: the template's reference code, then the same thing in another project of the niche.
- Projects never import from a template or another project. A template fix reaches existing projects only by copying it on purpose.

## Which skill for which job
| Job | Skill |
|---|---|
| Prepare a niche | `/new-niche <slug>` |
| New client | `/new-project <niche> <company> [website\|webapp]` |
| Page / section on a site | `/new-page`, `/new-component` |
| Copy and SEO text | `content-writer` agent |
| Show the client | `/preview <company>` (Cloudflare Pages, noindex) |
| Go live | `/launch <company>` (audit → Hostinger) |
| Webapp feature | `/new-feature` (spec → plan → **wait for human approval** → code → review) |
| Work on a branch is done | `/finish-branch` (**asks first** → merge into `main` → delete the branch) |
| Bug | `/fix-bug` (failing test first) |
| Technical decision | `/new-adr` (factory → `docs/adr/`; one client → its `docs/adr/`) |

## Factory commands (repo root)
| Task | Command |
|---|---|
| List projects | `node scripts/projects.mjs list` |
| Create a project | `node scripts/new-project.mjs --template website --niche <niche> --company <company>` |
| Factory tests (scripts + hooks) | `node --test scripts/*.test.mjs .claude/hooks/*.test.mjs` |

## Non-negotiables
- **One project per branch/PR.** Commit scope = company slug (`feat(sorriso-azul): ...`).
- **Never invent client facts** (testimonials, prices, numbers, certifications). Missing → `[PLACEHOLDER: ...]`; `/launch` blocks until none remain.
- Never commit secrets. Only `.env.example` is tracked. Never handle hosting or Cloudflare credentials — the user logs in.
- Never edit a committed Flyway migration or generated code (`**/src/api/generated/`, `**/docs/api/openapi.json`).
- Every feature ships tests; every bugfix ships a regression test.
- Code, comments, commits and docs in **English**. UI text only through i18n (`pt-PT` default, `en`). Niche/company folder slugs in Portuguese kebab-case.
- Don't add a dependency without saying why; a new *kind* of dependency needs an ADR.
- Before saying "done": run the checks of the project you changed and report the real result.
- When unsure about a requirement, ask instead of guessing.
