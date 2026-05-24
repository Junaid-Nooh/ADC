---
name: pr-review
description: Single-pass comprehensive review of a pull request. Use when the user asks to "review PR <N>", "/pr-review", "code review this PR", "look at PR #42", or otherwise wants Claude to audit a specific PR against the repo's quality rules and post review comments. Works across GitHub (gh CLI), Azure DevOps (az CLI), GitLab (glab CLI), and Bitbucket. Adapts depth based on PR shape (CRITICAL/HIGH/MEDIUM/LIGHT/MINIMAL tier).
---

# /pr-review — Single-Pass PR Review

One combined review that adapts depth based on PR shape.

## Inputs

- `$1` — PR number or identifier.
- `.claude/project.config.json` — for `pr.platform` (github), `pr.org`, `pr.repo`.

## Process

### 1. Eligibility check

```bash
gh pr view $PR_ID --json state,isDraft,title,headRefName,baseRefName
```

Skip if: state is closed/merged, isDraft: true, bot PR, or review thread already exists.

### 2. Get the diff and classify tier

| Pattern in changed files          | Tier         |
| --------------------------------- | ------------ |
| Anything under `paths.migrations` | **CRITICAL** |
| Auth, admin, payment code         | **HIGH**     |
| Backend without writes            | **MEDIUM**   |
| Frontend feature code             | **MEDIUM**   |
| Docs / `.md` only                 | **MINIMAL**  |

### 3. Comprehensive review pass

Apply every applicable rule from `.claude/rules/`. For CRITICAL tier, spawn `deep-reviewer` agent in parallel.

Key checks for ADC:
- **RTL** — all new UI uses logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`)
- **i18n** — no hardcoded English or Arabic strings; no `isArabic ? ... : ...` ternaries
- **Architecture** — layered design, DTOs at boundaries, no leaky entities
- **Code quality** — complexity thresholds, no commented-out code, no silent catches
- **Secrets** — no credentials in code

### 4. Filter results

Drop: pre-existing issues (verify via `git blame`), confidence < 80%, style issues a linter catches.

### 5. Post one thread

```bash
gh pr review $PR_ID --comment --body-file <review-output>
```

### 6. Vote

- Issues posted: request-changes
- Clean: approve
