---
name: reflect
description: Meta skill that reviews the current session and proposes improvements to the .claude kit itself. Use when the user says "reflect on this session", "what should we update in the kit", "any new rules from what we just did", or after a notable bug, refactor, or production incident. Examines what went well, what went poorly, what rules were missing, and proposes concrete edits to rules/skills/hooks. Never edits without confirmation.
---

# reflect

The kit is alive. Every session teaches it something. This skill captures the lesson and turns it into a rule, skill, or hook update.

## When to invoke

- "reflect on this session"
- "what did we learn"
- "any rule changes from this"
- After a production incident
- After a long debugging session where the same mistake happened twice

## Process

### 1. Establish scope

Current session / specific PR or commit range / described incident.

### 2. Gather signal

| Signal source        | What it tells you                                              |
| -------------------- | -------------------------------------------------------------- |
| Tool calls made      | Which skills fired, which didn't but should have              |
| Repeated user fixes  | A pattern Claude kept missing                                  |
| Late catches         | A bug found at PR review that an earlier skill should have caught |
| Time sinks           | Where the session spent the most back-and-forth              |

### 3. Categorize potential improvements

1. **New rule** — a principle that wasn't written down and bit us
2. **Rule update** — an existing rule needs a sharper example or corrected threshold
3. **New skill** — a check that ran ad-hoc should be a standing skill
4. **Hook change** — a pattern that should be enforced mechanically

### 4. Propose with concrete diffs

For each improvement:
```
### Improvement <N>: <one-line title>
Type: <new rule / rule update / new skill / hook change>
Trigger: <what happened this session>
Cost of not having it: <what went wrong>
Proposal: <diff or file content>
Risk: <what this might miss or over-fire on>
```

### 5. Confirm before editing

Show ranked list (HIGH/MEDIUM/LOW), wait for user approval. Apply only what's accepted.

### 6. Summarize changes

```
### Applied changes
- .claude/rules/<file>.md — added <thing>
- .claude/skills/<name>/SKILL.md — created

Commit suggestion: chore(claude-kit): <one-line>
```

Don't commit. The user owns that step.
