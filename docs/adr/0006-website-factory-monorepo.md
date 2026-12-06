# ADR 0006 — Website factory: one monorepo with templates and client projects

- **Status:** Accepted
- **Date:** 2026-12-06
- **Amends:** [ADR 0001](0001-baseline-stack-and-conventions.md) (repository layout, `init-project`), [ADR 0005](0005-simplify-boilerplate-tooling.md) (CI and Dependabot scope)

## Context
The repository was a single full-stack boilerplate, cloned once per project. The real work is now
many small client projects — mostly marketing sites for local businesses, grouped by niche (dental
clinics, gyms...), and sometimes a web app with a backend. Cloning the full stack for a site with
five pages is far too much, and knowledge learned in one project of a niche was lost for the next.

## Options considered
### Option A — Keep one boilerplate, one repository per client
- ✅ Each client is fully isolated; easy to hand a repository over.
- ❌ Rules, agents and fixes drift between copies; no shared niche knowledge; Claude never sees other projects of the niche.
- ❌ The full stack is overkill for most sites.

### Option B — Factory repository + one generated repository per client
- ✅ Shared templates, isolated clients.
- ❌ Two places to keep in sync; Claude loses the cross-project context; more GitHub admin per client.

### Option C — One monorepo: templates + projects by niche
- ✅ One place for rules, agents, skills, niche playbooks and every client project; Claude can copy what worked in another project of the same niche.
- ✅ Each project folder still runs on its own (own `package.json`, lockfile, `compose.yml`).
- ❌ CI must detect which projects changed; the repository grows with every client.

## Decision
We choose **Option C**.

| Folder | What |
|---|---|
| `templates/website/` | Frontend-only site ([ADR 0007](0007-website-template.md)) |
| `templates/webapp/` | The former boilerplate: React + Spring Boot + PostgreSQL + Docker (ADRs 0001–0005 still apply to it) |
| `projects/<niche>/<company>/` | One client project, created by copying a template (`scripts/new-project.mjs`) |
| `docs/` | Factory docs: guides, ADRs, niche playbooks |
| `.claude/` | Rules, agents, skills, hooks — must stay here: Claude Code only loads them from `.claude/` |
| `scripts/` | Project creation and project detection for CI |

- **Projects are copies, not dependencies.** A project never imports from a template or from another project. A template fix is copied into existing projects on purpose, when there is work on them.
- **Niche and company folders** use kebab-case Portuguese slugs (`clinicas-dentarias/sorriso-azul`). Code and docs stay in English; UI text goes through i18n.
- **CI** runs `scripts/projects.mjs changed <base>` and checks only the projects (and templates) a change touched, one matrix job per project. Changes to the workflow or `scripts/` re-check everything.
- **Dependabot** opens version updates for the templates only; client projects are updated when there is work on them. Dependabot security alerts still cover every lockfile.
- **One project per PR**, branch and commit scope named after the company.
- The `init-project` skill is replaced by `/new-project` (copy + rename via script, then brief, brand and content).

## Consequences
- Starting a client is one command plus content work; niche knowledge accumulates in `docs/niches/`.
- A bug fixed in a template does not reach existing projects automatically: the `/fix-bug` skill lists the affected projects.
- Handing a project to a client means exporting its folder (it is self-contained).
- The repository grows; if it becomes slow, archive delivered projects (a new ADR).
