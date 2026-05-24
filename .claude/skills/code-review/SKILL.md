---
name: code-review
description: Reviews local working-tree or staged changes against the project's rules. Use this when the user asks to review their changes before committing, wants a sanity check on what they've written, or asks for code review without a PR. Reads all rules in .claude/rules/ and applies them as an audit matrix. Outputs grouped findings by severity. This is the offline sibling of pr-review — no platform integration required.
---

# code-review

A pre-commit code review skill. Run this when you want a thorough check on your working tree before staging, before pushing, or any time you want a second pair of eyes without opening a PR.

## When to invoke

- "review my changes"
- "check what I've done"
- "audit this diff before I commit"
- "code review"
- Any review-style ask without a PR ID or URL

For PR-based review use `pr-review` instead.

## Inputs

- No args: review the working tree against the base branch from `project.config.json` (`baseBranch`, default `main`)
- `--staged`: only what's staged
- `--path <path>`: only files under that path
- `--vs <ref>`: diff against an arbitrary ref instead of base

## Process

### 1. Read the config and the rules

```bash
CONFIG=".claude/project.config.json"
BASE_BRANCH=$(jq -r '.git.baseBranch // "main"' "$CONFIG" 2>/dev/null || echo "main")
```

Read every `.md` file in `.claude/rules/` so the audit cites specific rules.

### 2. Resolve the diff scope

```bash
if [ "$MODE" = "staged" ]; then
  CHANGED=$(git diff --cached --name-only)
elif [ -n "$VS_REF" ]; then
  CHANGED=$(git diff --name-only "$VS_REF"...HEAD)
else
  git fetch origin "$BASE_BRANCH" 2>/dev/null || true
  CHANGED=$(git diff --name-only "origin/$BASE_BRANCH"...HEAD; git diff --name-only)
fi
```

If no files changed, say so and stop.

### 3. Classify the change (depth tiering)

| Pattern in changed paths                                              | Tier         |
| --------------------------------------------------------------------- | ------------ |
| Any migration file (matches `migrations`, `prisma/migrations`, etc.)  | **CRITICAL** |
| Auth, security, payment, or admin paths                               | **HIGH**     |
| Backend service/handler files                                         | **HIGH**     |
| Frontend feature files                                                | **MEDIUM**   |
| Docs / config only                                                    | **LIGHT**    |

Highest match wins. Print the tier in the output.

### 4. Run the audit matrix

For each category, only run when the relevant files changed and the relevant rule file exists in `.claude/rules/`.

#### A. Universal rules (always)

From `architecture.md`, `code-quality.md`, `error-handling.md`:

- Layered design respected (no controllers touching the DB layer directly)
- DTOs at API boundaries (no raw ORM entities crossing the wire)
- Services throw, controllers don't catch (`error-handling.md`)
- Public IDs are opaque (UUID/slug), not auto-increment ints
- Async all the way (no blocking `.Result` / `.Wait()` / unawaited promises)
- Cognitive complexity within thresholds from `code-quality.md`
- No commented-out code
- No silent catch blocks
- No hardcoded secrets, URLs, or credentials

#### B. Frontend rules (when frontend files changed)

From `design-system.md`, `i18n.md`:

- Tokens used, not raw hex/RGB
- Logical CSS properties for any direction-sensitive styling
- No hardcoded user-visible strings (`i18n` rule)
- No conditional ternaries swapping languages
- Semantic status variants, not raw color classes

Call the more specific skills (`ds-check`, `i18n-check`, `rtl-check`) when their feature flag is on in `project.config.json`.

#### C. Backend rules (when backend files changed)

From `architecture.md`, `error-handling.md`:

- Structured error codes used (no raw error strings) if `features.structuredErrorCodes` is on
- Validation in two tiers (schema vs business)
- New endpoints follow REST conventions from `architecture.md`
- Correlation IDs propagated where the project does so

#### D. Migrations (when migration paths changed)

Call `migration-check` directly. Don't duplicate its work here.

#### E. Bug scan (always)

- Null deref at new boundaries
- Missing cancellation tokens / abort signals
- DTO field-name mismatches between layers
- Race conditions on inserts without unique indexes
- Authorization gaps on new write endpoints
- Atomic-replace patterns that could clobber existing data on partial submits

#### F. Boy Scout (always)

- Don't flag pre-existing issues unrelated to this diff (check with `git blame`)
- Don't flag style-only nits the project has already accepted
- Don't flag anything a linter would already catch

### 5. Filter

Drop findings below 80 confidence unless they're security or data-corruption.

### 6. Output

```
### Code review (local · tier: <TIER>)

Scope: <N files, +X -Y lines>

#### CRITICAL (n)
1. **<one-line summary>** — `path/to/file:line`
   <2-3 sentences explaining the risk and fix>
   Rule: `.claude/rules/<file>.md` — <rule citation>

#### HIGH (n)
...

#### MEDIUM (n)
...

#### Verified clean
- <one-liner per rule category that passed>

Suggested next step: <fix CRITICAL findings / run pr-gate / proceed to commit>
```

When nothing fails:

```
### Code review (local · tier: <TIER>)

No issues above the 80-confidence threshold.

Verified clean:
- <one-liner per category>

Diff: +X -Y across N files. Ready to commit.
```

## Notes

- Read `.claude/rules/*.md` once at the start of the review and quote from them in findings. Cited findings get fixed; uncited findings get argued with.
- If a rule file referenced by a feature flag doesn't exist, skip that category silently. Don't fabricate a citation.
- If `project.config.json` is missing, fall back to sensible defaults and continue. The kit should still be useful on day one of a new project.
