---
name: new-component
description: Create a new React UI component (shared or feature-level) using shadcn/ui, design tokens, i18n, accessibility and a test. Use when the user asks for a new component or reusable UI piece.
argument-hint: <ComponentName> [feature]
---

# New React component or section

> **Project:** a website or a webapp. Find it from the user's request or ask; paths below are relative to that project folder. Read its `CLAUDE.md` first.

Component: **$ARGUMENTS**

1. Decide the location:
   - **Website** page section (hero, pricing, team, gallery...) → `src/sections/<Name>Section.tsx`; list structure in `src/content/`, text in the page's i18n JSON
   - **Website** shared piece → `src/components/`
   - **Webapp**, used by one feature → `frontend/src/features/<feature>/components/`
   - **Webapp**, shared across features → `frontend/src/components/`
   - Primitive (button, input, dialog...) → install from shadcn: `pnpm dlx shadcn@latest add <name>` into `components/ui/`.
2. Check whether something similar already exists (`components/`, `components/ui/`, `sections/`, or the same section in another project of the niche). Extend or copy instead of reinventing.
3. Write `<ComponentName>.tsx`:
   - Typed props (`type <ComponentName>Props`), named export, function component.
   - Tailwind with **semantic tokens only** (`bg-card`, `text-muted-foreground`), `cn()` for conditional classes, variants via `cva` if it has variants.
   - Text via `useTranslation()`; add keys to `pt-PT` and `en`.
   - Accessible: semantic elements, labels, `aria-*` for icon-only buttons, keyboard support, visible focus.
   - Mobile-first; light and dark mode in webapps (websites are light-only).
   - Website: business data from `@/config/site`, links from `pathOf()`, contact links from `@/lib/contact-links`.
4. Write `<ComponentName>.test.tsx` (Testing Library, query by role/label): renders, main interaction, edge state.
5. Run `pnpm lint && pnpm typecheck && pnpm test`.
