---
name: error-codes-check
description: Verify structured error code discipline — no raw strings, backend↔frontend symmetry, correct HTTP status mapping, typed ApiError.code. Use when the user asks to "check error codes", "/error-codes-check", "audit error handling", or whenever a change touched error throwing/handling. Only meaningful when features.structuredErrorCodes.enabled is true.
---

# /error-codes-check — Structured Error Code Audit

Verifies every error in the codebase follows the rules in `.claude/rules/error-handling.md`.

## Read first

- `.claude/project.config.json` for `features.structuredErrorCodes.domains`, `paths.backend`, `paths.frontend`, `features.i18n.languages`.
- `.claude/rules/error-handling.md`

## Checks

### A. No raw error strings

```bash
PREFIXES=$(jq -r '.features.structuredErrorCodes.domains | join("|")' .claude/project.config.json)
grep -rnE "[\"']($PREFIXES)-[0-9]{3}[\"']" "$BACKEND_PATH" | grep -v "$CONSTANTS_FILE"
```

### B. Response shape — verify middleware produces `{ "error": { "code", "message", "correlationId", "fields" } }`

### C. HTTP status mapping — cross-reference codes against expected status table from `error-handling.md`

### D. Frontend mapping completeness — every backend code has a frontend mapping entry

### E. Typed `ApiError.code` — must be typed as enum/union, not `string`

### F. i18n coverage — every error code maps to an i18n key in every supported language (EN + AR)

### G. New domain prefixes — flag any prefix not registered in `project.config.json`

## Output

```
### A. Raw error strings (n)
### B. Response shape violations (n)
### C. Possible HTTP status mismatches (n)
### D. Backend ↔ frontend drift (n)
### E. Untyped ApiError.code (n)
### F. i18n coverage gaps (n)
### G. Unregistered prefixes (n)
```

End with `Error codes check: N violations across M categories — PASS/FAIL`.
