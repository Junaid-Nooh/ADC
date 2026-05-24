---
name: feature-update
description: End-to-end workflow for adding or updating a feature. Use when the user describes a new requirement, bug fix, or enhancement in free text and wants it built without breaking architectural conventions. Walks the change through scoping, impact analysis, vertical build, simplification, and a layer audit. Does NOT create the PR — leaves that to the user.
---

# feature-update

A guided workflow for adding or changing a feature. Replaces the ad-hoc "describe what you want, hope nothing slips" loop with a structured pass that catches missing layers before they ship.

## When to invoke

- "add an X to Y"
- "the Z page should also do W"
- "fix the way the dashboard handles ..."
- Any free-text feature request without a spec file

## Process

### 1. Parse the request

Restate the request back in one line. If anything is ambiguous, ask once.

### 2. Read what exists

Read the affected source files, relevant rule files in `.claude/rules/`, and `.claude/project.config.json`.

### 3. Impact analysis

| Layer                      | Affected?  |
| -------------------------- | ---------- |
| Database / persistence     |            |
| Backend service or handler |            |
| API contract (DTO / route) |            |
| Frontend component         |            |
| i18n strings (EN + AR)     |            |
| Tests                      |            |
| Documentation              |            |

### 4. Branch (if needed)

If on the base branch, create a feature branch first.

### 5. Plan the build — in this order

1. Data layer
2. Backend (service, validation, handler)
3. API contract (DTO, route)
4. i18n keys (EN + AR simultaneously — never one without the other)
5. Frontend data (client/hook/query)
6. Frontend component (UI)
7. Tests

Backend always lands before frontend. UI without data is a fake.

### 6. Execute the plan

After each step, verify it compiles/typechecks. Stop and report on failure.

### 7. Run the audits

1. `code-review` — checks working tree against project rules
2. `layer-audit` — verifies every changed element exists across all required layers
3. `i18n-check` — if frontend changed (i18n is ON for this project)
4. `rtl-check` — if UI changed (RTL is ON for this project)
5. `test-gap` — flags untested new code

### 8. Final report

```
### Feature update: <one-line restatement>

Impact: <X layers touched>
Changes: <bullet per file, grouped by layer>
Acceptance criteria: <checkboxes>
Audits run: <results>

I did NOT commit or push. That's your call.
```

## Rules

- **Backend before frontend, always.** UI without data is a fake.
- **Every user-visible string goes through i18n** in BOTH EN and AR at the same time. Never EN-only.
- **Never hardcode data the backend should provide.**
- **Stop on ambiguity.** If the request could mean two things, ask.
- **One feature, one PR.**
