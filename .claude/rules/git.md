# Git & pull request rules

## Branches (trunk-based)
- `main` is always deployable. Never commit directly to it.
- Short-lived branches (ideally < 2 days), named `<type>/<short-description>`:
  - `feat/project-archiving`, `fix/login-redirect-loop`, `chore/bump-spring-boot`, `docs/setup-guide`, `refactor/extract-pagination`
  - Client work names the company: `feat/sorriso-azul-services-page`, `fix/fit-lab-mobile-menu`.
- One branch / PR touches **one project** (or one template, or the factory itself). CI then checks only what changed.
- Rebase on `main` before opening/merging a PR. Squash-merge into `main`.

## Commits — Conventional Commits
Format: `<type>(<scope>): <summary>`

| Type | Use for |
|---|---|
| `feat` | New user-visible functionality |
| `fix` | Bug fix |
| `refactor` | Code change with no behavior change |
| `test` | Adding/fixing tests only |
| `docs` | Documentation only |
| `chore` | Tooling, deps, config |
| `ci` | CI pipelines |
| `perf` | Performance improvement |
| `build` | Build system, Docker |

- **Scope** = what changed:
  - a client project → the company slug: `feat(sorriso-azul): add implants page`
  - a template → `website-template`, `webapp-template` (add the area if useful: `fix(webapp-template): ...`)
  - the factory itself → `factory`, `scripts`, `ci`, `claude` (rules/agents/skills), `docs`
  - inside a webapp, the area or feature is fine too: `backend`, `frontend`, `auth`, `infra`.
- **Summary:** imperative, lowercase, no period, ≤ 72 chars. `feat(project): add archive endpoint`.
- Breaking change: add `!` (`feat(api)!: ...`) and a `BREAKING CHANGE:` footer.
- One logical change per commit. Don't mix formatting with behavior changes.

## Pull requests
- Title follows the commit convention (it becomes the squash commit).
- Description uses the PR template: **what**, **why**, **how to test**, linked spec/issue, screenshots for UI.
- Must pass CI (lint, tests, build, security scans) before merge.
- Keep PRs small (< ~400 changed lines excluding generated code/lockfiles). Split otherwise.
- At least one review (human or the `code-reviewer` agent for solo work).
- When work on a branch is done, offer to close it with `/finish-branch`. It asks before merging or deleting anything.

## Never
- `git push --force` to `main`. On your own branch use `--force-with-lease` only.
- Commit secrets, `.env`, build output or `node_modules`.
- Rewrite history that others already pulled.
