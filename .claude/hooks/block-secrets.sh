#!/usr/bin/env bash
# PreToolUse Edit|Write|MultiEdit hook.
# Scans the new file content for high-confidence secret patterns and blocks
# the write if anything matches. False positives can be resolved by adding
# the file to `secrets.allowedFiles` in project.config.json.

set -euo pipefail

CFG="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/project.config.json"

payload=$(cat)

# Need jq for everything below; if it's missing, fail open.
command -v jq >/dev/null 2>&1 || exit 0

file_path=$(printf '%s' "$payload" | jq -r '.tool_input.file_path // ""')
[[ -n "$file_path" ]] || exit 0

# Content can live under several keys depending on the tool.
content=$(printf '%s' "$payload" | jq -r '
  .tool_input.content //
  .tool_input.new_string //
  .tool_input.new_str //
  .tool_input.file_text //
  ""
')
[[ -n "$content" ]] || exit 0

# Allowed files (example configs, fixtures) — skip entirely.
if [[ -f "$CFG" ]]; then
  while IFS= read -r allowed; do
    [[ -z "$allowed" ]] && continue
    case "$file_path" in
      *"$allowed"*) exit 0 ;;
    esac
  done < <(jq -r '.secrets.allowedFiles // [] | .[]' "$CFG")
fi

found=""

check() {
  local label="$1" pattern="$2"
  if echo "$content" | grep -qE "$pattern"; then
    found="$found\n  - $label"
  fi
}

check "AWS access key"              '(AKIA|ASIA)[0-9A-Z]{16}'
check "GitHub token"                'gh[pousr]_[A-Za-z0-9]{20,}'
check "GitLab personal access token" 'glpat-[A-Za-z0-9_-]{20,}'
check "Stripe live key"             '(sk|rk)_live_[A-Za-z0-9]{20,}'
check "Slack token"                 'xox[baprs]-[A-Za-z0-9-]{10,}'
check "Google API key"              'AIza[0-9A-Za-z_-]{35}'
check "PEM private key"             '-----BEGIN ([A-Z]+ )?PRIVATE KEY-----'
check "Hardcoded password/secret/token in quotes" '(password|passwd|secret|api[_-]?key|access[_-]?token|auth[_-]?token)["'\'' ]*[:=][[:space:]]*["'\''][^"'\'' $][^"'\'' ]{8,}["'\'']'

# Project-specific extra patterns.
if [[ -f "$CFG" ]]; then
  while IFS= read -r p; do
    [[ -z "$p" ]] && continue
    check "custom pattern" "$p"
  done < <(jq -r '.secrets.extraPatterns // [] | .[]' "$CFG")
fi

if [[ -n "$found" ]]; then
  printf "BLOCKED: write to '%s' contains apparent secrets:%b\n\n" "$file_path" "$found" >&2
  cat >&2 <<'EOF'
Move secret values to environment variables and reference them by name.
If this is a legitimate fixture (example config, test stub), add the file
path to `secrets.allowedFiles` in .claude/project.config.json.
EOF
  exit 2
fi

exit 0
