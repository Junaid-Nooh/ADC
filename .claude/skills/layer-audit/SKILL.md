---
name: layer-audit
description: Trace every new or changed element across database, API, frontend, and i18n layers. Use when the user asks to "audit layers", "/layer-audit", "trace this field across the stack", or wants to verify a feature was built end-to-end without gaps. Catches the classic "field added to DB but never exposed in API" or "API field never consumed by UI" or "string visible in UI never translated" bugs.
---

# /layer-audit — Full-Stack Trace Audit

For every new or changed element, verify it exists in every layer it should.

## Read first

- `.claude/project.config.json` (for `paths.*`)
- `.claude/rules/architecture.md`
- `.claude/rules/i18n.md` (i18n is enabled for this project)

## The audit matrix

| Element                 | DB model  | API DTO   | Frontend  | i18n (EN+AR) | Test |
| ----------------------- | --------- | --------- | --------- | ------------ | ---- |
| New field               | Required  | Required  | Required  | If visible   | Yes  |
| New API endpoint        | If data   | Required  | Required  | —            | Yes  |
| New enum value          | Required  | Required  | Required  | Required     | Yes  |
| New user-visible string | —         | —         | Via t()   | Required     | —    |
| New UI component        | Real API  | Required  | Required  | If visible   | Yes  |

## How to trace

For each candidate element:
1. Grep backend domain/model + latest migration (DB layer)
2. Grep DTOs for `*Request` / `*Response` (DTO layer)
3. Grep routes for the endpoint (controller/route)
4. Grep frontend API layer for the call
5. Grep components for field usage
6. Confirm i18n key exists in EN **and** AR for any user-visible value
7. Grep tests for coverage

## Output

```
### Field: `member.membershipType` (introduced in PR)

| Layer            | Status  | Location                        |
|------------------|---------|---------------------------------|
| DB model         | OK      | services/api/models/Member.ts   |
| DTO              | MISSING | MemberResponse.ts — add field   |
| Frontend client  | MISSING | src/api/members.ts              |
| i18n EN          | MISSING | en/membership.json              |
| i18n AR          | MISSING | ar/membership.json              |
| Test             | MISSING | no test asserts on membershipType |
```

End with `Layer audit: N elements checked, M violations`.

## Fail-loud rules

- UI hardcoded array literal instead of real API data: **SEV-HIGH**
- i18n key added in EN but not AR: **SEV-HIGH**
- API field with no test: **SEV-MEDIUM**
