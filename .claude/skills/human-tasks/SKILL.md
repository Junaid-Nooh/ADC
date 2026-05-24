---
name: human-tasks
description: Adds, lists, or completes items in HUMAN-TASKS.md — the project file that tracks anything only a human can do (get API keys, set DNS, sign contracts, finalize designs, get vendor approval). Use this whenever you discover work that requires human action outside the codebase, or when the user asks "what do I still need to do", "what's blocking", or "show me human tasks". Never silently drops these into chat history where they get lost.
---

# human-tasks

The kit's memory for everything Claude *can't* do alone. Codebase work belongs in issues or commits. Out-of-band work (credentials, approvals, contracts, vendor access, DNS, design assets) belongs here.

## When to invoke

- **Auto-add** (no user prompt needed): any time you discover a blocker that requires human action — credentials, third-party access, approvals, designs, hardware, compliance, anything Claude physically can't do
- "what do I still need to do"
- "any blockers"
- "show human tasks"
- "I got the Stripe keys" (completion)
- "drop X from human tasks"

## File location

`HUMAN-TASKS.md` at the repo root, by default. Override via `features.humanTasks.file` in `project.config.json`.

If the feature is disabled (`features.humanTasks.enabled = false`), this skill refuses with a one-liner pointing at the config.

## File format

```markdown
# Human Tasks

Things only a human can do. Claude maintains this file via the `human-tasks` skill.

## Pending

### Accounts & credentials
- [ ] Create Stripe account and get API keys (blocks: payment integration)
- [ ] Get production database connection string from infra (blocks: deploy)

### Designs & content
- [ ] Provide brand color palette (blocks: design-system tokens)
- [ ] Finalize logo asset (blocks: header component)

### External & legal
- [ ] Sign vendor NDA with X (blocks: integration with their API)
- [ ] Legal review of terms of service (blocks: launch)

### Infrastructure
- [ ] Set up Cloudflare account and add domain (blocks: production DNS)

## Completed
- [x] 2025-11-12 — Created GitHub repo
- [x] 2025-11-14 — Set up Linear workspace
```

Categories aren't fixed; use whichever fit, create new ones when needed. Common ones: `Accounts & credentials`, `Designs & content`, `External & legal`, `Infrastructure`, `Hardware`, `Compliance`, `Stakeholder approval`.

## Operations

### Add a task

```bash
TASK_FILE=$(jq -r '.features.humanTasks.file // "HUMAN-TASKS.md"' .claude/project.config.json)
```

If `$TASK_FILE` doesn't exist, create it with the header block above.

Insert the new bullet under the right category in the `## Pending` section. If the category doesn't exist, create it.

Format: `- [ ] <action> (blocks: <what it unblocks>)`

The "blocks" suffix is optional but recommended; it makes the task's priority obvious.

### List pending

```bash
sed -n '/## Pending/,/## Completed/p' "$TASK_FILE" | grep -E '^- \[ \]'
```

Group by category in the output. If there are zero pending tasks, say so explicitly — "no pending human tasks" is a satisfying answer.

### Complete a task

1. Match the task by user description (be lenient on phrasing)
2. Move the line from `## Pending` to `## Completed`
3. Strip the "(blocks: ...)" suffix
4. Prepend today's date in ISO format: `- [x] 2025-11-20 — <action>`
5. If the user provided context (e.g., "got the Stripe keys, they're in 1Password"), note it as a sub-bullet under the completed item

If multiple tasks match the description, list them and ask which.

### Drop a task

For tasks that turned out to be unnecessary, delete the line entirely (don't move to Completed — Completed is for actual completion). Tell the user what was dropped.

## Auto-add discovery rules

When working on code, if you encounter any of these patterns, propose adding a human task before continuing:

| Pattern in the work                                       | Suggested human task                                       |
| --------------------------------------------------------- | ---------------------------------------------------------- |
| Code references an env var that doesn't exist             | "Set `<VAR>` in dev/prod env (blocks: <feature>)"          |
| Integration with a third-party SaaS                       | "Get API credentials for <service>"                        |
| New external domain referenced                            | "Add `<domain>` to allowed origins / DNS"                  |
| Design placeholder in component                           | "Get final design / asset for <component>"                 |
| Compliance / legal language in code                       | "Legal review of <thing>"                                  |
| Tests reference a fixture/account that needs provisioning | "Create test account for <thing>"                          |
| Deploy-time secret (cert, signing key, oauth secret)      | "Generate and store `<secret>` in <secret manager>"        |

Confirm with the user before auto-adding (one prompt, suggest the wording).

## Output discipline

- Adding a task: one-line confirmation, show the exact line added
- Listing: group by category, count pending and completed
- Completing: show the line that moved
- Don't dump the whole file unless the user asks

## Why this matters

Human tasks die in chat history. Hours of work get lost because nobody wrote down "we still need a Stripe account before this ships". A single file in the repo, version-controlled, visible to the whole team, fixes it. The skill keeps it tidy.
