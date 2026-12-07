---
name: finish-branch
description: Close a finished branch — ask the user, then commit, push, open the pull request, wait for CI, squash-merge into main and delete the branch. Use whenever work on a branch looks done, when the user says it is ok / already sent to the client, or asks to commit, merge or delete a branch.
argument-hint: "[branch — default: the current one]"
---

# Finish a branch

Branch: **$ARGUMENTS** (empty → the current branch). Never run on `main`.

## 1. Look before asking
- `git status`, `git log --oneline main..HEAD`, `git diff --stat main...HEAD`.
- Run the checks of each project that changed (its `CLAUDE.md` lists them). Red → report and stop.
- One branch touches one project, template or the factory (`/.claude/rules/git.md`). Files that belong elsewhere stay out of the commit: say which.

## 2. Ask once
Use `AskUserQuestion`. The question names the branch and says in one line what will be merged and
whether the checks passed. The user may not see earlier messages, so make it stand on its own.

| Option | Does |
|---|---|
| Yes, merge and delete the branch (Recommended) | Steps 3 to 5 |
| Merge, keep the branch | Steps 3 and 4 |
| Only commit and push | Step 3, without the pull request |
| Not yet | Nothing |

Ask again for every branch: one "yes" never covers the next one. No answer means no.

## 3. Commit and push
Conventional Commit with the right scope, then `git push -u origin <branch>`.

## 4. Pull request and merge
1. If `main` moved: `git merge origin/main`, resolve conflicts (in `projects/README.md` keep every row). Never force-push.
2. `gh pr create --base main` using `.github/pull_request_template.md` (skip if a PR exists).
3. Wait for CI: `gh run watch <id> --exit-status`. A run can take minutes to appear.
4. Merge **only if CI passed**: `gh pr merge <branch> --squash`. CI failed or never started → stop, report, and ask.
5. `git switch main && git pull --ff-only`.

## 5. Delete the branch
Only after confirming it is in `main`: the merged PR's `headRefOid` equals `git rev-parse <branch>`.
Then `git push origin --delete <branch>` and `git branch -D <branch>`. If they differ, keep it and say why.

## 6. Report
The PR link, the CI result, what was deleted, and which branch the user is on now.
