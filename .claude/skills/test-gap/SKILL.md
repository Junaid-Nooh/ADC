---
name: test-gap
description: Identifies code in the current diff that lacks test coverage. Use this when the user asks "what's not tested", before a PR, or as part of pr-gate. Cross-references changed source files against changed test files and flags the deltas. Advisory only — never blocks. Adapts to the project's test framework via project.config.json.
---

# test-gap

Find code without tests. Doesn't block, doesn't enforce coverage percentages, doesn't replace your coverage tool. Just answers one question: of what you changed, what has no test next to it?

## When to invoke

- "what's not tested"
- "any gaps in coverage"
- "did I forget tests"
- Inside `pr-gate` (advisory tier)

## Inputs

- No args: diff against `baseBranch` from `project.config.json`
- `--staged`: only staged
- `--path <path>`: scope to a subtree

## Process

### 1. Resolve config and diff scope

```bash
CONFIG=".claude/project.config.json"
BASE=$(jq -r '.git.baseBranch // "main"' "$CONFIG" 2>/dev/null || echo "main")
TEST_CMD=$(jq -r '.commands.test // empty' "$CONFIG" 2>/dev/null)
```

```bash
git fetch origin "$BASE" 2>/dev/null || true
CHANGED=$(git diff --name-only "origin/$BASE"...HEAD; git diff --name-only)
```

Deduplicate. Drop deleted files (we can't test what's gone).

### 2. Classify each changed file

For each file, determine:

| Category   | Examples                                                  |
| ---------- | --------------------------------------------------------- |
| Test file  | `*.test.*`, `*.spec.*`, `_test.go`, `*Tests.cs`, `test_*` |
| Source     | Everything else under code dirs                           |
| Excluded   | Configs, docs, generated, vendored, migrations            |

Heuristics for excluded paths: `node_modules`, `vendor`, `dist`, `build`, `out`, `target`, `.next`, `coverage`, anything under a `migrations` folder, anything ending `.md`, `.json`, `.yaml`, `.yml`, `.lock`, `.config.*`, `.env*`.

### 3. Pair source files with their tests

For each changed source file, look for a co-located or sibling test using these conventions:

| Pattern                       | Test location                        |
| ----------------------------- | ------------------------------------ |
| `foo.ts` / `foo.tsx`          | `foo.test.ts(x)`, `foo.spec.ts(x)`   |
| `Foo.cs`                      | `FooTests.cs`, `Foo.Tests.cs`        |
| `foo.py`                      | `test_foo.py`, `foo_test.py`         |
| `foo.go`                      | `foo_test.go`                        |
| `foo.rb`                      | `foo_spec.rb`                        |
| `foo.java`                    | `FooTest.java`                       |

Look in both the same directory and parallel `__tests__/`, `tests/`, `spec/`, `test/` directories. Walk up two levels if needed.

A source file "has a test" if either of the following is true:
1. A matching test file exists in the repo (whether or not it changed in this diff)
2. A matching test file is included in this diff

A source file is "gapped" if it changed AND no matching test file exists anywhere in the repo.

### 4. Classify gap severity

| Signal in the source file              | Bump severity |
| -------------------------------------- | ------------- |
| New file (status `A` in git)           | HIGH          |
| Touches auth, payment, security paths  | HIGH          |
| Touches money, dates, or PII handling  | HIGH          |
| Pure UI presentational                 | LOW           |
| Type/interface declarations only       | SKIP          |
| Constants / config only                | SKIP          |
| Public API surface (exported)          | MEDIUM        |

If the file is `SKIP` after classification, don't list it.

### 5. Output

```
### Test gap analysis

Scope: <N changed files, X classified as source, Y as test>

#### HIGH (n) — write tests before merge
- `src/auth/login.ts` — new file, no test in repo. Suggest `src/auth/login.test.ts`.
- `src/payments/refund.ts` — touches payment flow, no test. Suggest `src/payments/refund.test.ts`.

#### MEDIUM (n) — recommended
- `src/lib/format-date.ts` — exported utility, no test. Suggest `src/lib/format-date.test.ts`.

#### LOW (n) — optional
- `src/components/EmptyState.tsx` — presentational only.

#### Already covered (n)
- `src/lib/parse-url.ts` — `src/lib/parse-url.test.ts` exists

Total gaps: HIGH=n, MEDIUM=n, LOW=n. Advisory only.
```

When clean:

```
### Test gap analysis

Scope: <N source files changed>

No high-severity gaps. <X> files already have matching tests, <Y> are presentational or excluded.
```

### 6. Don't do these things

- Don't run the test suite. That's the user's call and the project's CI's job.
- Don't compute coverage percentages. That's the coverage tool's job.
- Don't write the tests for them in this skill. Suggest the path, leave it to the user or a separate skill.
- Don't block. This is always advisory.

## Hooks into other skills

`pr-gate` calls this as the last advisory check. If the user wants tests written, they can ask Claude directly after seeing the gap report — the skill points at the right file, the conversation does the rest.
