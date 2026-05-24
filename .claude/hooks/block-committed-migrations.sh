#!/usr/bin/env bash
# PreToolUse Edit|Write|MultiEdit hook.
# Treats every file under the configured migrations directory as immutable
# once it's committed to git. Migrations are an append-only ledger; rewriting
# history breaks every downstream environment that already applied them.
#
# Allows:
#   - Writing a NEW migration file (not yet tracked by git)
#   - Editing a "snapshot" or "model snapshot" file (regenerated each migration)
#   - Working on a never-applied migration if the user opts in via
#     ALLOW_MIGRATION_EDIT=1 in their shell env
#
# Reads .claude/project.config.json:
#   features.migrations.enabled  → if false, hook is a no-op
#   paths.migrations             → directory to guard (e.g. "services/api/Migrations")
#   features.migrations.tool     → ef-core | prisma | django | rails | flyway | alembic
#                                   (used to detect snapshot/lock file names)
#
# Exit codes:
#   0 = allow
#   2 = block

set -euo pipefail

CFG="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/project.config.json"
[[ -f "$CFG" ]] || exit 0
command -v jq >/dev/null 2>&1 || exit 0

ENABLED=$(jq -r '.features.migrations.enabled // false' "$CFG")
[[ "$ENABLED" == "true" ]] || exit 0

MIG_DIR=$(jq -r '.paths.migrations // ""' "$CFG")
TOOL=$(jq -r '.features.migrations.tool // ""' "$CFG")
[[ -n "$MIG_DIR" ]] || exit 0

payload=$(cat)
file_path=$(printf '%s' "$payload" | jq -r '.tool_input.file_path // ""')
[[ -n "$file_path" ]] || exit 0

# Only inspect files inside the migrations directory.
case "$file_path" in
  *"/$MIG_DIR/"*|"$MIG_DIR/"*) ;;
  *) exit 0 ;;
esac

# Allow snapshot/lock files — they are regenerated with every new migration.
basename=$(basename "$file_path")
case "$TOOL" in
  ef-core)
    [[ "$basename" == *"ModelSnapshot.cs" || "$basename" == *Snapshot.cs ]] && exit 0
    ;;
  prisma)
    [[ "$basename" == "migration_lock.toml" ]] && exit 0
    ;;
  django|alembic)
    # No snapshot file; everything in the dir is a migration.
    :
    ;;
  flyway|liquibase)
    # Versioned filename system; everything is a migration.
    :
    ;;
esac

# Resolve repo root so we can use a relative path for git ls-files.
repo_root=$(git -C "$(dirname "$file_path")" rev-parse --show-toplevel 2>/dev/null || true)
[[ -n "$repo_root" ]] || exit 0
rel_path="${file_path#"$repo_root"/}"

# If the file isn't tracked, it's a new migration being written — allow.
if ! git -C "$repo_root" ls-files --error-unmatch -- "$rel_path" >/dev/null 2>&1; then
  exit 0
fi

# Escape hatch for the rare legitimate edit (a never-applied migration being
# cleaned up before commit). Set ALLOW_MIGRATION_EDIT=1 to bypass.
[[ "${ALLOW_MIGRATION_EDIT:-0}" == "1" ]] && exit 0

cat >&2 <<EOF
BLOCKED: '$rel_path' is a committed migration.

Migrations are append-only — once committed, never edited. Create a new
migration instead. See .claude/rules/migration-safety.md for the rationale
and .claude/skills/migration-check/ for the audit.

If you are absolutely certain this migration has never been applied in any
environment (including teammates' machines), bypass with:

  ALLOW_MIGRATION_EDIT=1 <your command>
EOF
exit 2
