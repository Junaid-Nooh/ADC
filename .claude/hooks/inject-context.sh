#!/usr/bin/env bash
# SessionStart + PreCompact hook.
# Reads .claude/project.config.json and prints a compact briefing for Claude:
#   - project name, base branch, current branch
#   - stack, package manager, quality tools detected
#   - feature flags and which rules + skills are active
#   - lifecycle docs present and missing
#   - issue tracker awareness (if configured)
#
# The output goes to stdout (Claude treats it as additional context for the session).

set -euo pipefail

CFG="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/project.config.json"

if [[ ! -f "$CFG" ]]; then
  exit 0
fi

# Bail quietly if jq is missing rather than blocking the session.
if ! command -v jq >/dev/null 2>&1; then
  echo "Project config present but jq is not installed; skipping context injection." >&2
  exit 0
fi

NAME=$(jq -r '.name // "unnamed"' "$CFG")
DESC=$(jq -r '.description // ""' "$CFG")
BASE=$(jq -r '.git.baseBranch // "main"' "$CFG")
ISSUE_PAT=$(jq -r '.git.issueKeyPattern // ""' "$CFG")
ISSUE_TRACKER=$(jq -r '.pr.issueTracker // ""' "$CFG")
LANGS=$(jq -r '.stack.languages // [] | join(", ")' "$CFG")
FRAMEWORKS=$(jq -r '.stack.frameworks // [] | join(", ")' "$CFG")
PM=$(jq -r '.stack.packageManagers // [] | join(", ")' "$CFG")
QTOOLS=$(jq -r '.qualityTools // [] | join(", ")' "$CFG")

CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "(not a git repo)")

I18N_ON=$(jq -r '.features.i18n.enabled // false' "$CFG")
RTL_ON=$(jq -r '.features.rtl // false' "$CFG")
DS_ON=$(jq -r '.features.designSystem.enabled // false' "$CFG")
EC_ON=$(jq -r '.features.structuredErrorCodes.enabled // false' "$CFG")
MIG_ON=$(jq -r '.features.migrations.enabled // false' "$CFG")
MIG_TOOL=$(jq -r '.features.migrations.tool // ""' "$CFG")
HT_ON=$(jq -r '.features.humanTasks.enabled // true' "$CFG")
LC_ON=$(jq -r '.features.lifecycleDocs.enabled // true' "$CFG")
DOCS_DIR=$(jq -r '.paths.docs // "docs"' "$CFG")

cat <<EOF_HEADER
[claude-kit context]
project: $NAME${DESC:+ — $DESC}
git: on '$CURRENT_BRANCH' (base: $BASE)
stack: ${LANGS:-unspecified}${FRAMEWORKS:+ / $FRAMEWORKS}${PM:+ / $PM}
quality tools: ${QTOOLS:-none configured}${ISSUE_TRACKER:+
issue tracker: $ISSUE_TRACKER (key pattern: $ISSUE_PAT)}

feature flags:
  i18n=$I18N_ON  rtl=$RTL_ON  design-system=$DS_ON  error-codes=$EC_ON  migrations=$MIG_ON${MIG_TOOL:+ ($MIG_TOOL)}  human-tasks=$HT_ON  lifecycle-docs=$LC_ON

always-on rules:
  - .claude/rules/architecture.md      (layered design, DTOs, DI)
  - .claude/rules/code-quality.md      (complexity thresholds + tool-specific rule IDs)
  - .claude/rules/error-handling.md    (structured errors, logging discipline)
EOF_HEADER

[[ "$DS_ON" == "true" ]]  && echo "  - .claude/rules/design-system.md     (tokens, no raw values)"
[[ "$I18N_ON" == "true" ]] && echo "  - .claude/rules/i18n.md              (t() everywhere, key parity)"
[[ "$MIG_ON" == "true" ]] && echo "  - .claude/rules/migration-safety.md  (append-only, true inverse Down())"

cat <<'EOF_SKILLS'

always-available skills:
  /pr-gate, /pr-review, /layer-audit, /code-review, /refactor,
  /secret-scan, /test-gap, /reflect, /init-claude, /phase-check,
  /git-sync, /git-pull, /git-cleanup, /feature-update
EOF_SKILLS

# Skills gated on feature flags
[[ "$DS_ON" == "true" ]] && echo "  /ds-check"
[[ "$I18N_ON" == "true" ]] && echo "  /i18n-check"
[[ "$RTL_ON" == "true" ]] && echo "  /rtl-check"
[[ "$EC_ON" == "true" ]] && echo "  /error-codes-check"
[[ "$MIG_ON" == "true" ]] && echo "  /migration-check"
[[ "$HT_ON" == "true" ]] && echo "  /human-tasks"

# Lifecycle docs status
if [[ "$LC_ON" == "true" ]]; then
  echo
  echo "lifecycle docs in $DOCS_DIR/:"
  EXPECTED=$(jq -r '.features.lifecycleDocs.expected[]?' "$CFG")
  PRESENT_COUNT=0
  MISSING_COUNT=0
  for doc in $EXPECTED; do
    if [[ -f "$DOCS_DIR/$doc" ]]; then
      PRESENT_COUNT=$((PRESENT_COUNT + 1))
    else
      MISSING_COUNT=$((MISSING_COUNT + 1))
    fi
  done
  echo "  present: $PRESENT_COUNT, missing: $MISSING_COUNT — run /phase-check for detail"
fi

# Human tasks status
if [[ "$HT_ON" == "true" ]]; then
  HT_FILE=$(jq -r '.features.humanTasks.file // "HUMAN-TASKS.md"' "$CFG")
  if [[ -f "$HT_FILE" ]]; then
    PENDING=$(sed -n '/## Pending/,/## Completed/p' "$HT_FILE" 2>/dev/null | grep -cE '^- \[ \]' || true)
    [[ "$PENDING" -gt 0 ]] && echo
    [[ "$PENDING" -gt 0 ]] && echo "human tasks: $PENDING pending in $HT_FILE — run /human-tasks list"
  fi
fi

exit 0
