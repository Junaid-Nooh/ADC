# Code Quality Rules

**Applies to:** all projects.

The *principles* here are universal. The *rule IDs* cited only apply if you actually run the matching tool — shown so reviewers can cite the exact ID.

Tools the project uses live in `.claude/project.config.json` under `qualityTools`. Thresholds live under `gates.complexity`.

## Quality gates

| Metric                            | Default |
| --------------------------------- | ------- |
| Cognitive complexity per method   | ≤ 15    |
| Cyclomatic complexity per method  | ≤ 10    |
| Method length                     | ≤ 80    |
| File length                       | ≤ 500   |
| Parameter count                   | ≤ 7     |
| Nesting depth                     | ≤ 4     |
| Duplicated blocks in new code     | 0       |
| New-code coverage                 | ≥ 80%   |

## Reliability (PR blockers)

- Null dereference after re-checked reassignment
- Conditions always true or always false
- `async` returning `void` (exceptions vanish) — ESLint `@typescript-eslint/no-misused-promises`
- Blocking on `.Result` / `.Wait()` (deadlock)
- React: missing `key` on rendered list — ESLint `react/jsx-key`
- React: hooks called conditionally or in loops — `react-hooks/rules-of-hooks`

## Security (no suppressions without security review)

- Hardcoded credential (password, token, API key) — SonarQube `S2068`
- Concatenated SQL (use parameters) — `S2077`
- Weak hashing (MD5, SHA1) for security purposes — `S4790`
- Auth/session cookie missing `Secure` / `HttpOnly` / `SameSite` — `S2092`

## Maintainability (fix at author time, before review)

- Cognitive complexity over threshold — SonarQube `S3776`, ESLint `sonarjs/cognitive-complexity`
- Method too long — `S138`
- Too many parameters — `S107`
- String literal duplicated ≥ 3 times → constant or i18n key — `S1192`
- Commented-out code (git history is the archive) — `S125`
- Empty method or empty catch (throw, log, or remove — never silent) — `S1186`
- Prefer `??` over `||` for nullish guards (TS) — `S6606`

## Suppression policy

Default: fix the violation. Suppression requires the rule ID and a one-line reason inline.

Acceptable reasons:
1. Generated code (exclude by path config, not inline).
2. Interop with a third-party contract that dictates the shape.
3. Proven false positive (link to repro / upstream issue).

A suppression without a justification is a review rejection.

## Pre-PR checklist

- [ ] No method exceeds cognitive complexity 15
- [ ] No method exceeds 80 lines
- [ ] No new hardcoded strings duplicated ≥ 3 times
- [ ] No suppressions without rule ID and justification
- [ ] Coverage on new code ≥ 80%
