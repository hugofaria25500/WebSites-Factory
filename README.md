# Websites Factory

Websites for small businesses, built fast and consistently with [Claude Code](https://docs.claude.com/en/docs/claude-code).

One repository holds two **templates**, every **client project** (grouped by niche), and the
rules, agents, skills and playbooks that make Claude work like a disciplined web agency.

```
templates/
├── website/          Site without backend: React SPA, SEO, phone/WhatsApp/email, ready for Cloudflare + Hostinger
└── webapp/           Full-stack app: React + Spring Boot + PostgreSQL + Docker
projects/
├── clinicas-dentarias/
│   ├── sorriso-azul/     ← a complete project, runs on its own
│   └── ...
└── ginasios/
    └── ...
docs/                 Guides, decisions (ADRs), niche playbooks
.claude/              Rules, agents, skills, hooks for Claude Code
scripts/              Create a project; detect changed projects for CI
```

## Quick start

| Tool | Needed for |
|---|---|
| Node.js 24 + pnpm | Websites, webapp frontends, factory scripts |
| Docker Desktop, Java 25 | Webapps only |
| A Cloudflare account | Client previews |

```bash
# Create a site for a new client
node scripts/new-project.mjs --template website --niche clinicas-dentarias --company sorriso-azul
cd projects/clinicas-dentarias/sorriso-azul
pnpm install
pnpm dev                 # http://localhost:5173
```

With Claude Code, the whole flow is a few skills:

```
> /new-niche clinicas-dentarias                       research the niche once
> /new-project clinicas-dentarias sorriso-azul website  create, brief, brand, content, checks
> /new-page página de implantes                       build what the client needs
> /preview sorriso-azul                               https://clinicas-dentarias-sorriso-azul.pages.dev
> /launch sorriso-azul                                audit → Hostinger → live checks
```

## Templates

| | `website` | `webapp` |
|---|---|---|
| For | Presenting a business, getting contacts | Accounts, stored data, admin areas |
| Stack | React 19, TypeScript, Vite, Tailwind 4, shadcn/ui, i18next | Same frontend + TanStack Query, RHF + Zod; Java 25, Spring Boot 4, PostgreSQL 18, Flyway |
| SEO | Head tags + `LocalBusiness` JSON-LD at build time, per-page tags, sitemap, robots | — |
| Contact | Phone, WhatsApp, email (no forms) | Full API with JWT auth |
| Tests | Vitest + Playwright smoke (desktop + mobile) | JUnit, Testcontainers, Vitest + MSW, Playwright |
| Preview → production | Cloudflare Pages → Hostinger | Local / VPS → Hostinger VPS (Docker) |

How each works: [website template guide](docs/guides/website-template.md) · [webapp guided tour](docs/guides/webapp/how-it-works.md).

## Continuous integration
Each PR checks only what changed: `scripts/projects.mjs` finds the touched projects and each runs
its own lint, type check, tests, build and E2E. Secrets (gitleaks) and dependency vulnerabilities
(Trivy) are scanned on every PR.

## Documentation
| | |
|---|---|
| [Starting a client project](docs/guides/new-project.md) | **Start here** |
| [Development workflow](docs/guides/development-workflow.md) | Branches, commits, how work is done |
| [Deploy](docs/guides/deploy.md) · [Launch checklist](docs/guides/launch-checklist.md) | Previews and production |
| [AI setup](docs/guides/ai-setup.md) | Rules, agents, skills and hooks |
| [All docs](docs/README.md) · [Decisions](docs/adr/README.md) · [Niches](docs/niches/README.md) | |
