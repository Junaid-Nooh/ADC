#!/usr/bin/env bash
# PreToolUse Edit|Write|MultiEdit hook.
# Refuses to let Claude edit files while the working tree is on a protected
# branch listed in .claude/project.config.json. Forces feature-branch hygiene.

set -euo pipefail

CFG="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/project.config.json"

# No config, no enforcement.
[[ -f "$CFG" ]] || exit 0
command -v jq >/dev/null 2>&1 || exit 0

# Get current branch. If we're not in a git repo, skip silently.
BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "")
[[ -n "$BRANCH" ]] || exit 0

# Read protected-branch list.
PROTECTED=$(jq -r '.git.protectedBranches // [] | .[]' "$CFG")
[[ -n "$PROTECTED" ]] || exit 0

while IFS= read -r p; do
  if [[ "$BRANCH" == "$p" ]]; then
    cat >&2 <<EOF
BLOCKED: refusing to edit files while on protected branch '$BRANCH'.

Protected branches are listed in .claude/project.config.json
(git.protectedBranches). To make changes:

  git checkout -b feat/<short-description>

If this branch is supposed to be unprotected, remove it from the list.
EOF
    exit 2
  fi
done <<< "$PROTECTED"

exit 0
