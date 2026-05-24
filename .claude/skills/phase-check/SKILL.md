---
name: phase-check
description: Reports which project lifecycle phase the repo is in (Initiation → Planning → Setup → Development → Publishing) by checking which lifecycle docs exist. Use when the user says "where are we", "what's missing", "any setup gaps", or when onboarding to an unfamiliar repo. Offers to scaffold missing docs but never overwrites existing ones.
---

# phase-check

Reports which lifecycle phase the project is in and what's missing.

## Phases and expected artifacts

| Phase            | Expected artifacts                                                      |
| ---------------- | ----------------------------------------------------------------------- |
| 1. Initiation    | `docs/PROJECT-BRIEF.md`                                                 |
| 2. Planning      | `docs/TECH-STACK.md`, `docs/DESIGN-SYSTEM.md`, `docs/ARCHITECTURE.md`  |
| 3. Setup         | `.claude/` configured, source repo initialized                          |
| 4. Development   | Code, tests, PRs; `HUMAN-TASKS.md` if applicable                        |
| 5. Publishing    | `docs/DEPLOYMENT.md`, `docs/RUNBOOK.md`, production live                |

## Process

### 1. Read config

```bash
DOCS_DIR=$(jq -r '.paths.docs // "docs"' .claude/project.config.json)
EXPECTED=$(jq -r '.features.lifecycleDocs.expected[]?' .claude/project.config.json)
```

### 2. Check each expected doc

Mark as: Present (exists, non-empty), Placeholder (exists but template content), or Missing.

### 3. Check Phase 3 setup signals

- `.claude/CLAUDE.md` exists
- `.claude/project.config.json` exists AND `name != "my-project"`
- `.claude/settings.json` exists
- `.claude/hooks/` directory exists with `inject-context.sh`

### 4. Report

```
### Project lifecycle status

Project: ADC — ADCCI website redesign
Current phase: 2 — Planning

#### Expected docs
| Doc                    | Status      |
| ---------------------- | ----------- |
| docs/PROJECT-BRIEF.md  | Missing     |
| docs/TECH-STACK.md     | Missing     |
| docs/DESIGN-SYSTEM.md  | Missing     |
| docs/ARCHITECTURE.md   | Missing     |
| docs/DEPLOYMENT.md     | Missing     |
| docs/RUNBOOK.md        | Missing     |

#### Setup signals
- .claude/CLAUDE.md: ✓
- .claude/project.config.json configured: ✓
- .claude/hooks/: ✓

Want me to scaffold the missing docs?
```

### 5. Optional scaffold (only with consent)

Write canonical templates for Missing or Placeholder docs. Never overwrite Present docs.
