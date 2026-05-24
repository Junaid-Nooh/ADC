---
name: git-cleanup
description: Cleans up after a PR has merged. Use when the user says "cleanup", "delete this branch", "I'm done with this PR", or after a successful merge. Switches to the base branch, pulls latest, deletes the merged branch both locally and on the remote, and prunes stale tracking refs. Refuses to delete the base branch or any protected branch. Will not force-delete an unmerged branch without explicit confirmation.
---

# git-cleanup

Cleanup after merge. Runs the four small steps everyone forgets.

## When to invoke

- "cleanup"
- "delete this branch"
- "done with this PR"
- "remove the feature branch"

## Process

### 1. Read config

```bash
BASE=$(jq -r '.git.baseBranch // "main"' .claude/project.config.json 2>/dev/null || echo "main")
PROTECTED=$(jq -r '.git.protectedBranches // [] | .[]' .claude/project.config.json 2>/dev/null)
```

### 2. Resolve target branch

Current branch if no argument; named branch if one is given.

### 3. Refuse protected branches

If `TARGET == BASE` or in the protected list, stop with a clear message.

### 4. Check that the branch is merged

```bash
git fetch origin "$BASE"
UNMERGED=$(git cherry "origin/$BASE" "$TARGET" | grep -c "^+")
```

If unmerged commits exist, ask: force-delete or cancel? Default is cancel.

### 5. Switch to base, pull, delete, prune

```bash
git checkout "$BASE"
git pull --ff-only origin "$BASE"
git branch -d "$TARGET"
git push origin --delete "$TARGET"  # skip if already deleted remotely
git remote prune origin
```

### 6. Report

```
### Cleanup complete
Deleted branch: <target> (local: yes, remote: yes)
Currently on: <base> (up to date)
Pruned <N> stale remote-tracking refs.
```
