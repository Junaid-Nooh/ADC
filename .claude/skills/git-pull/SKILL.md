---
name: git-pull
description: Pulls the latest changes from the remote. Use when the user says "pull", "get latest", or "fetch and update". Works on any branch — fast-forwards the base branch, reports how far behind feature branches are from the base, and pulls the feature branch's own tracking remote if it has one. Does NOT rebase — for that use git-sync.
---

# git-pull

Pull latest changes. Lighter than `git-sync` — no rebase, no stash.

## When to invoke

- "pull"
- "get latest"
- "fetch"
- "what's new on <base>"

## Process

### 1. Read config

```bash
BASE=$(jq -r '.git.baseBranch // "main"' .claude/project.config.json 2>/dev/null || echo "main")
CURRENT=$(git rev-parse --abbrev-ref HEAD)
```

### 2. Fetch

```bash
git fetch origin --prune
```

### 3. Branch logic

**On base branch:** `git pull --ff-only origin "$BASE"`

**On feature branch:** report how far behind base, then pull branch's own tracking remote if any.

### 4. Report

```
### Pull complete
Branch: <current>
Base: <base>

<If on base:>
Updated <base> by N commits.

<If on feature:>
Versus base: Ahead <N> / Behind <M>
<If behind: suggest git-sync>
```
