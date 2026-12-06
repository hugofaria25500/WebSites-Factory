---
name: fix-bug
description: Workflow to fix a bug — reproduce, write a failing regression test, find the root cause, fix minimally, verify. Use when the user reports a bug, an error, a failing test or unexpected behavior.
argument-hint: <bug description or issue link>
---

# Bugfix workflow

> **Project:** the client project or template where the bug happens. Find it from the user's request or ask; paths below are relative to that project folder. Read its `CLAUDE.md` first.

If the bug is in template code, fix it in `templates/<type>/` too (or first), and tell the user which client projects were created from that template and may have it.

Bug: **$ARGUMENTS**

## 1. Reproduce
- Get the exact steps, expected vs actual behavior, environment, error message / correlationId.
- Reproduce it (test, curl, browser, logs). If you can't, ask for more information — don't guess-fix.

## 2. Branch
`git switch -c fix/<company>-<short-description>` (or `fix/<template>-template-...`)

## 3. Failing test first
- Write a test at the lowest layer that shows the bug (unit > integration > E2E).
- Run it and **confirm it fails for the right reason**. Show the failure output.

## 4. Root cause
- Trace the code path; form and verify one hypothesis at a time. Delegate to the `debugger` agent for hard cases.
- Write down the root cause in one or two sentences.

## 5. Minimal fix
- Fix the cause, not the symptom. No unrelated refactors in the same change.

## 6. Verify
- The new test passes.
- The full suite of the affected project passes (see its `CLAUDE.md` → Commands), plus lint/typecheck.
- Check whether the same pattern exists elsewhere and report it.

## 7. Commit & hand over
- `fix(<scope>): <summary>` — mention the root cause in the commit body.
- Summarize: root cause, fix, regression test, results.
