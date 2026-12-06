# Development workflow

How a change goes from idea to `main`. The same process applies whether you code by hand or with Claude.

## Always: one project at a time
Every change belongs to one place — a client project (`projects/<niche>/<company>/`), a template
(`templates/<type>/`) or the factory itself (`.claude/`, `docs/`, `scripts/`). One branch and one
PR per place: CI checks only what changed, and a client's history stays readable.

| Work on | Branch | Commit scope |
|---|---|---|
| Client project | `feat/sorriso-azul-implants-page` | `feat(sorriso-azul): ...` |
| Template | `fix/website-template-mobile-menu` | `fix(website-template): ...` |
| Factory | `docs/gyms-playbook`, `chore/ci-cache` | `docs(niches): ...`, `ci: ...` |

Commands run **from the project folder** (see its `CLAUDE.md` → Commands).

## Website work

```
 1. Brief       docs/brief.md has the facts (or [PLACEHOLDER]s)
 2. Build       /new-page, /new-component, content-writer, ui-designer
 3. Verify      pnpm lint && pnpm typecheck && pnpm test && pnpm build (+ pnpm e2e)
 4. Look        pnpm dev — desktop and phone width
 5. PR          CI green → squash-merge
 6. Show        /preview  →  client approves  →  /launch
```

## Webapp feature

```
 1. Spec        docs/features/<feature>.md   (what & why)
 2. Plan        list of files per layer       (how)
 3. ⛔ Approval  you say "go"
 4. Code        DB → backend → API client → frontend, with tests
 5. Verify      tests + lint + run the app
 6. Review      code-reviewer (+ security-reviewer if sensitive)
 7. PR          CI green → squash-merge
```

With Claude: `/new-feature <description>` runs this flow and stops at step 3 for your approval.
Order inside a webapp: migration → entity → repository → DTOs → mapper → service → controller
(+ tests) → `pnpm api:generate` → Zod schema → hooks → components → pages → routes → translations
(+ tests) → E2E for critical journeys. Copy the `project` reference feature.

## Fixing a bug

```
1. Reproduce          exact steps, expected vs actual
2. Failing test       proves the bug exists
3. Root cause         why it happens (not just where)
4. Minimal fix        only what's needed
5. Verify             new test passes, suite passes
```

With Claude: `/fix-bug <description>`. A bug in template code: fix the template, and list the
client projects created from it that may have the same bug.

## Making a technical decision
New library, new pattern, changing a rule → write an ADR first (`/new-adr`): at the repo root for
the factory or a template, in the project's `docs/adr/` for one client only.

## Git in practice

```bash
git switch main && git pull
git switch -c feat/sorriso-azul-implants-page
# ... work, commit in small steps
git commit -m "feat(sorriso-azul): add implants page"
git push -u origin feat/sorriso-azul-implants-page   # then open the PR
```

Rules: [.claude/rules/git.md](../../.claude/rules/git.md). The PR template has the checklist.

## Definition of done
- [ ] Behaves as the brief / spec says
- [ ] Tests pass; lint, format and types pass (real output, not assumed)
- [ ] Translations in `pt-PT` and `en`
- [ ] No invented content; remaining `[PLACEHOLDER]`s listed in the brief's open questions
- [ ] Docs updated (brief, spec, ADR, niche playbook) if something changed
- [ ] Reviewed (`code-reviewer`; `site-auditor` before a launch)
