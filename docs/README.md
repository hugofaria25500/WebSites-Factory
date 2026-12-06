# Documentation

Start here. Everything is short and linked — read only what you need.

## Guides (how to)
| Guide | Read it when |
|---|---|
| [Starting a client project](guides/new-project.md) | A new client arrives (**start here**) |
| [Development workflow](guides/development-workflow.md) | You're about to build something or fix a bug |
| [Website template](guides/website-template.md) | You work on a site: config, pages, SEO, contacts |
| [Deploy](guides/deploy.md) | Preview on Cloudflare Pages, production on Hostinger |
| [Launch checklist](guides/launch-checklist.md) | A site is about to go live |
| [AI setup](guides/ai-setup.md) | You want to understand or change how Claude is configured |
| [Webapp: how it all works](guides/webapp/how-it-works.md) | You work on a webapp and want the guided tour of its stack |
| [Webapp: Docker](guides/webapp/docker.md) | You run a webapp, a part of it, or its production images |

## Niches (what we know about each market)
| | |
|---|---|
| [Niche playbooks](niches/README.md) | Visitors, pages that work, keywords, Portuguese advertising rules |

## Decisions (why)
| | |
|---|---|
| [ADR index](adr/README.md) | Every factory-wide decision |
| [ADR 0006 — The factory](adr/0006-website-factory-monorepo.md) | Why templates + projects in one repo |
| [ADR 0007 — Website template](adr/0007-website-template.md) | Why the site stack is what it is |
| [ADR 0001 — Webapp stack](adr/0001-baseline-stack-and-conventions.md) | The full webapp stack in one page |

## Code
| | |
|---|---|
| [`templates/website/`](../templates/website/) | Frontend-only site template |
| [`templates/webapp/`](../templates/webapp/) | Full-stack app template ([backend](../templates/webapp/backend/README.md) · [frontend](../templates/webapp/frontend/README.md)) |
| [`projects/`](../projects/README.md) | Client projects, by niche |
| [`scripts/`](../scripts/) | `new-project.mjs` (create a project), `projects.mjs` (list / changed projects) |

## Rules (the standards)
The coding rules live in [`.claude/rules/`](../.claude/rules/) and are the single source of truth for humans **and** AI:

| Topic | File |
|---|---|
| General principles, naming, definition of done | [general.md](../.claude/rules/general.md) |
| Git & PRs | [git.md](../.claude/rules/git.md) |
| Security | [security.md](../.claude/rules/security.md) |
| Testing | [testing.md](../.claude/rules/testing.md) |
| Documentation | [documentation.md](../.claude/rules/documentation.md) |
| Websites | [website.md](../.claude/rules/website.md) |
| Styling & design system | [frontend-styling.md](../.claude/rules/frontend-styling.md) |
| Webapp frontend (React/TS) | [frontend-react.md](../.claude/rules/frontend-react.md) |
| Webapp backend (Java/Spring) | [backend-java.md](../.claude/rules/backend-java.md) |
| REST API | [backend-api.md](../.claude/rules/backend-api.md) |
| Database | [database.md](../.claude/rules/database.md) |
| Docker & CI | [docker-ci.md](../.claude/rules/docker-ci.md) |
