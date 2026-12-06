# Documentation rules

Docs are part of the change, not an afterthought. Keep them **short, simple and current**.

## What to write, when
| Situation | Document | Where |
|---|---|---|
| New client project | Client brief | `<project>/docs/brief.md` (created by `/new-project`) |
| New niche | Niche playbook | `docs/niches/<niche>.md` (from `_template.md`, `/new-niche`) |
| New webapp feature | Feature spec (before coding) | `<project>/docs/features/<feature>.md` (from `_template.md`) |
| Decision for the whole factory or a template | ADR | `docs/adr/NNNN-title.md` (repo root) |
| Decision for one client project only | Project ADR | `<project>/docs/adr/NNNN-title.md` (numbered from 0001) |
| Something learned on a project that helps the whole niche | Update the playbook | `docs/niches/<niche>.md` |
| Setup or command changed | Update guide | `README.md` / `docs/guides/` / the project's `CLAUDE.md` |
| New rule or convention | Update the rule | `.claude/rules/*.md` |
| Public API changed | OpenAPI annotations | Controller code (spec is generated) |
| Non-obvious code | A "why" comment | In the code |

## ADRs
- Numbered sequentially (`0002-...`), never renumbered or deleted.
- An accepted ADR is not edited for new decisions: write a new ADR that **supersedes** it and set the old status to `Superseded by NNNN`.

## Feature specs
- Written before implementation and approved by a human.
- Updated if the implementation changes the agreed behavior.
- Mark status: `Draft` → `Approved` → `Implemented`.

## Style
- Plain English, short sentences, active voice. Write for someone new to the project.
- Lead with what the reader needs to do; explain the why briefly.
- Prefer tables, lists and short code examples over long paragraphs.
- Use relative links between docs. No duplicated content — link to the source of truth instead.
- Commands must be copy-pasteable and tested.
