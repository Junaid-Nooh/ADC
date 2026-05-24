---
name: pr-gate
description: Run the full mandatory quality gate before opening a pull request. Use whenever the user says "run the pre-PR checks", "I'm about to open a PR", "/pr-gate", "ready for PR", or asks to verify a branch is clean before pushing. Chains typecheck, lint, build, and all applicable check skills (ds-check, i18n-check, rtl-check, layer-audit, migration-check, error-codes-check, secret-scan) based on what the diff touched.
---

# /pr-gate — Pre-PR Quality Gate

Final stop before creating a PR. Runs every applicable check in order, stops at the first hard failure.

## Read first

- `.claude/project.config.json` (paths, commands, feature flags)
- `.claude/rules/code-quality.md` (thresholds)

## Process

### 1. Capture diff scope

```bash
git fetch origin
git diff --name-only origin/$BASE...HEAD
```

Classify: frontend, backend, UI, migrations, i18n files, tests, docs. Skip sections where nothing changed.

### 2. Gates in order (stop at first hard failure)

1. **Branch freshness** — base hasn't moved ahead of this branch
2. **Build** — run `commands.build` if set
3. **Typecheck** — run `commands.typecheck` if set
4. **Lint** — run `commands.lint` if set
5. **`/secret-scan`** — on staged + unstaged changes
6. **`/ds-check`** — if UI changed AND `features.designSystem.enabled` is true
7. **`/i18n-check`** — if TSX/JSX changed AND `features.i18n.enabled` is true (**ON for ADC**)
8. **`/rtl-check`** — if UI changed AND `features.rtl` is true (**ON for ADC**)
9. **`/layer-audit`** — if anything spanning DB/API/UI changed
10. **`/migration-check`** — if migration files changed
11. **`/error-codes-check`** — if error handling changed AND `features.structuredErrorCodes.enabled` is true
12. **`/test-gap`** — advisory only

### 3. Output

```
Gate results:
  1. branch freshness  ... PASS
  2. build             ... SKIPPED (no build command)
  3. typecheck         ... SKIPPED (no typecheck command)
  4. lint              ... SKIPPED (no lint command)
  5. /secret-scan      ... PASS
  6. /ds-check         ... SKIPPED (design system off)
  7. /i18n-check       ... FAIL (3 hardcoded strings)
  ...

Gate: FAIL — fix /i18n-check findings and re-run
```

Or on success:

```
Gate: PASS — ready to open PR
Soft warnings: 2 files have no tests (see /test-gap)
```

This skill verifies. It does NOT create the PR.
