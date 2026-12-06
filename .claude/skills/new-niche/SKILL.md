---
name: new-niche
description: Research and write the playbook for a new business niche (e.g. dental clinics, gyms, restaurants) — what visitors look for, recommended pages and sections, keywords, trust signals, legal rules in Portugal. Use before the first project of a niche, or when the user asks to prepare/improve a niche.
argument-hint: <niche slug, e.g. "ginasios">
---

# New niche playbook

Niche: **$ARGUMENTS**

A playbook makes every future project in the niche faster and better. It is shared knowledge, not client data.

1. Slug: kebab-case, Portuguese (`clinicas-dentarias`, `ginasios`, `restaurantes`). Check `docs/niches/` for an existing or overlapping one.
2. Research (WebSearch): what clients in Portugal search for, what the best sites in the niche show, common questions, trust signals, and **the legal/regulatory rules for advertising** (e.g. ERS and the Ordem dos Médicos Dentistas for health, ASAE for restaurants). Prefer official sources; cite them in the playbook.
3. Copy `docs/niches/_template.md` to `docs/niches/<slug>.md` and fill every section. Mark anything uncertain as such — never present a guess as a rule.
4. Recommend the template (`website` vs `webapp`) and when a client in this niche would need the other one.
5. Add the niche to the table in `docs/niches/README.md`.
6. Commit: `docs(niches): add <slug> playbook`.

When a project teaches something useful about the niche (a section that converts, a client question, a legal detail), update the playbook in the same PR.
