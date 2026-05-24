#!/usr/bin/env bash
# PostToolUse Edit|Write|MultiEdit hook.
# Auto-formats the file Claude just touched, if a formatter is available.
# Runs in async mode so it never blocks Claude.

set -euo pipefail

payload=$(cat 2>/dev/null || echo "")
command -v jq >/dev/null 2>&1 || exit 0

file_path=$(printf '%s' "$payload" | jq -r '.tool_input.file_path // ""')
[[ -n "$file_path" && -f "$file_path" ]] || exit 0

CFG="${CLAUDE_PROJECT_DIR:-$(pwd)}/.claude/project.config.json"

# Project-wide format command overrides everything.
if [[ -f "$CFG" ]]; then
  PROJECT_FMT=$(jq -r '.commands.format // ""' "$CFG")
  if [[ -n "$PROJECT_FMT" && "$PROJECT_FMT" != "null" ]]; then
    if [[ "$PROJECT_FMT" == *"{file}"* ]]; then
      cmd="${PROJECT_FMT/\{file\}/$file_path}"
    else
      cmd="$PROJECT_FMT $file_path"
    fi
    eval "$cmd" >/dev/null 2>&1 || true
    exit 0
  fi
fi

ext="${file_path##*.}"
fmt_with() {
  command -v "$1" >/dev/null 2>&1 || return 1
  "$@" >/dev/null 2>&1 || true
  return 0
}

case "$ext" in
  ts|tsx|js|jsx|mjs|cjs|json|md|mdx|css|scss|html|yaml|yml)
    if command -v prettier >/dev/null 2>&1; then
      prettier --write "$file_path" >/dev/null 2>&1 || true
    elif command -v npx >/dev/null 2>&1; then
      npx --no-install prettier --write "$file_path" >/dev/null 2>&1 || true
    fi
    ;;
  py)
    if command -v ruff >/dev/null 2>&1; then
      ruff format "$file_path" >/dev/null 2>&1 || true
    elif command -v black >/dev/null 2>&1; then
      black -q "$file_path" >/dev/null 2>&1 || true
    fi
    ;;
  sh|bash)
    fmt_with shfmt -w "$file_path"
    ;;
esac

exit 0
