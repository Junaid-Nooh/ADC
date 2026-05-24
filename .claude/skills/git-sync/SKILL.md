---
name: git-sync
description: Syncs the current branch with the base branch by rebasing. Use when the user says "sync with main", "rebase on develop", "pull in latest base", or before creating a PR to make sure the branch is fresh. Handles uncommitted changes via stash. Reads the base branch from project.config.json. Refuses to rebase the base branch onto itself.
---

# git-sync

Bring the current branch up to date with the base branch by rebasing. Keeps history linear, avoids merge commits.

## When to invoke

- "sync"
- "rebase on <base>"
- "pull in latest <base>"
- "update my branch"
- As a step in `pr-gate` if the branch is behind base

## Process

### 1. Read config

```bash
BASE=$(jq -r '.git.baseBranch // "main"' .claude/project.config.json 2>/dev/null || echo "main")
CURRENT=$(git rev-parse --abbrev-ref HEAD)
```

If `CURRENT == BASE`, simple pull — skip to step 4.

### 2. Handle uncommitted changes

```bash
DIRTY=$(git status --porcelain)
# If dirty: git stash push -m "git-sync auto-stash <timestamp>"
```

### 3. Fetch and rebase

```bash
git fetch origin "$BASE"
git rebase "origin/$BASE"
```

If the rebase fails (conflicts), stop and report. Do NOT auto-resolve. Restore stash after successful rebase.

### 4. Simple base-branch pull

```bash
git pull --ff-only origin "$BASE"
```

### 5. Report

```
### Sync complete
Branch: <current> | Base: <base>
Behind by before sync: <N> | Status: <N commits ahead of base>
```

## Notes

Never `--force-push` from this skill. That's the user's call.
