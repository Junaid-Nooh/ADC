---
name: ship
description: End-to-end PR pipeline — commit+push, pr-gate (with git-sync if stale), open PR, pr-review fix-loop until clean, merge to main, git-cleanup. Use when you're done making changes and want the branch shipped. Fires autonomously for straightforward fixes; pauses and confers for anything requiring a decision.
---

# /ship — End-to-End PR Pipeline

One command to take the current branch from "done coding" to merged and cleaned up.

## When to invoke

- "ship this"
- "ship the PR"
- "/ship"
- "I'm done, ship it"

## Read first

- `.claude/project.config.json` — base branch, platform, org, repo
- Current `git status` — understand what's staged/unstaged before touching anything

---

## Phase 1 — Commit & push everything

```bash
git status --short
git diff --stat
```

If there are uncommitted changes:
1. Inspect staged and unstaged files — check for secrets, build artifacts, or unintended files before staging
2. Stage specific files (never `git add -A` blindly)
3. Craft a commit message that accurately summarises the changes (follow the existing commit style: `type(scope): message`)
4. Commit and push:
   ```bash
   git push origin <branch>
   ```

If the working tree is already clean and the branch is already pushed to remote: note it and skip to Phase 2.

---

## Phase 2 — Branch freshness check + pr-gate

### Freshness check

```bash
git fetch origin
git rev-list --count HEAD..origin/main
```

If the branch is behind `main` by any commits: run `/git-sync` before continuing.

- If the rebase **succeeds**: continue.
- If the rebase **fails with conflicts**: **pause and confer** — do not auto-resolve.

### Run pr-gate

Run `/pr-gate`. For each failure, apply the autonomous-vs-pause rule below.

After fixing, re-run the specific failing check. Repeat until `/pr-gate` passes fully.

---

## Autonomous-vs-pause rule (applies in Phase 2 and Phase 5)

### Fix autonomously — no pause needed

- Missing i18n key → add to both `en.json` and `ar.json` (AR value prefixed `[TRANSLATE]`)
- Hardcoded string in JSX/prop → extract to i18n key
- Physical direction class (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`) → swap to logical equivalent
- Hardcoded color / off-token value → swap to correct design-system token
- Off-grid spacing → move to nearest on-grid value
- `SectionHeader` missing `mb-12` → add it
- `StatsBar` missing `ariaLabel` → add it
- Button label string containing `→` / `←` / `↗` → strip the arrow
- TypeScript error with a clear fix (wrong annotation, missing import, typo)
- Lint auto-fixable violation
- Any pattern violation explicitly documented in `.claude/rules/` with a clear correct form
- PR review nitpick or minor finding where the fix is a one-liner and doesn't touch unrelated code — **fix it here, not in a follow-up PR**

### Pause and confer — stop and ask

- Fix requires a product or UX decision (e.g. what should this Arabic string say?)
- Architectural violation where the correct fix isn't obvious from the rules
- Rebase conflict during `/git-sync`
- Secret-scan flags something that could be intentional
- The fix would touch > 3 files in a way that feels like a separate concern
- Ambiguous finding where two valid interpretations exist

**Pause format:**
```
/ship paused — decision needed

Finding: <what the issue is>
Context: <why this needs a human call>
Options:
  A. <first option and trade-off>
  B. <second option and trade-off>

Reply with your choice or instructions, then I'll continue.
```

Do not proceed until the user replies.

---

## Phase 3 — Commit & push gate fixes

If Phase 2 produced any file changes:

```bash
git add <specific changed files>
git commit -m "fix(gate): address pr-gate findings"
git push origin <branch>
```

---

## Phase 4 — Open PR (if not already open)

```bash
gh pr view --json number,state 2>/dev/null
```

If an open PR already exists: capture its number and skip creation.

If no open PR exists, create one:

```bash
gh pr create \
  --title "<descriptive title derived from branch name and commits>" \
  --body "$(cat <<'EOF'
## Summary
<3–5 bullet points covering what this PR does>

## Test plan
- [ ] `/pr-gate` passed
- [ ] `/pr-review` clean — no blocking findings

🤖 Generated with [Claude Code](https://claude.com/claude-code)
EOF
)"
```

Capture the PR number. Confirm the PR URL in output.

---

## Phase 5–6 — pr-review fix loop

Run `/pr-review <PR number>`.

For each finding, apply the autonomous-vs-pause rule above.

**No "save it for later"** — if a finding is related to this PR's changes and the fix is clear, fix it now. Nitpicks included.

After fixing all addressable findings:

```bash
git add <specific changed files>
git commit -m "fix(review): address pr-review findings"
git push origin <branch>
```

Re-run `/pr-review <PR number>`.

**Repeat until:** the review returns no findings at severity HIGH or above. Advisory/informational findings that genuinely cannot be resolved in this PR are noted in a comment but do not block.

---

## Phase 7 — Final commit + push + merge

If anything remains uncommitted:

```bash
git add <specific files>
git commit -m "fix(review): final cleanup"
git push origin <branch>
```

Merge to main using squash:

```bash
gh pr merge <PR number> --squash --delete-branch
```

Wait for merge confirmation. Do not proceed to cleanup until `gh pr view <PR number> --json state` returns `MERGED`.

---

## Phase 8 — git-cleanup

Run `/git-cleanup`.

This switches to `main`, pulls latest, deletes the local branch (already deleted remotely by `--delete-branch`), and prunes stale tracking refs.

---

## Final report

```
### /ship complete

PR #<N>: <title>
Merged to: main
Phases completed: 1–8
Autonomous fixes applied: <N>
Paused for decisions: <N> (list any that happened)
Branch cleaned up: yes
```
