# CLAUDE.md — ADC (ADCCI Website Redesign)

Project memory. Loaded every session. Keep under 100 lines; details live in imported files and `.claude/rules/`.

## Project facts (uncomment as docs are created)

<!-- @docs/PROJECT-BRIEF.md -->
<!-- @docs/TECH-STACK.md -->
<!-- @docs/ARCHITECTURE.md -->
<!-- @docs/DESIGN-SYSTEM.md -->
<!-- @docs/DEPLOYMENT.md -->
<!-- @docs/RUNBOOK.md -->

## Configuration

Stack, paths, commands, and feature flags live in `.claude/project.config.json`. Skills read it; don't duplicate values here.

**Current phase:** Phase 2 — wireframes and sitemap complete, tech stack TBD.
**Repo:** `github.com/emmanuel-ugbotor-ai/ADC`
**Wireframes:** `docs/wireframes/` (40+ HTML prototypes using Tailwind CDN)
**Sitemap:** `docs/sitemap/`

## Always-on rules

@.claude/rules/architecture.md
@.claude/rules/code-quality.md
@.claude/rules/error-handling.md

## Active conditional rules (i18n + RTL are on — this is a bilingual EN/AR site)

@.claude/rules/i18n.md
@.claude/rules/design-system.md

<!-- Uncomment when migration ORM is chosen: -->
<!-- @.claude/rules/migration-safety.md -->

## Working principles

### This is a bilingual Arabic/English site — RTL is not optional

Every layout decision must work in both LTR (English) and RTL (Arabic). Use Tailwind logical properties
(`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) everywhere. Never use physical direction classes
(`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`). Run `/rtl-check` before every PR.

### No hardcoded strings — ever

All user-visible text goes through the i18n layer (`t('key')`), both EN and AR keys at the same time.
Never write `{isArabic ? 'عربي' : 'English'}` — that ships translation as code.

### Wireframes are source of truth until the tech stack is chosen

The wireframes in `docs/wireframes/` are the design reference. Before any real frontend build begins,
`docs/TECH-STACK.md` and `docs/DESIGN-SYSTEM.md` must be written and committed.

### Quality gates aren't optional

Before opening a PR: run `/pr-gate`. It chains every applicable check based on what changed.
If a check fails, fix the cause — don't suppress.

### Plan before touching three or more files

For any change spanning 3+ files, lay out a plan first. Plans surface misinterpretations
before they become wasted execution.

### Secrets stay out of the repo

No API keys, tokens, connection strings, or passwords in code.
The `block-secrets.sh` hook scans every write.

### Human tasks get tracked

Anything Claude can't do (get brand assets, finalize designs, get API keys, sign contracts)
goes into `HUMAN-TASKS.md` via the `human-tasks` skill. Don't quietly lose these in chat history.

## Tone for chat answers

- Direct. State the answer, then the reasoning.
- One question per turn maximum.
- Numbers and concrete file paths over hand-waving.
- Multi-file plans as numbered lists, not prose.

## When something feels wrong

Run `/reflect` at the end of a frustrating session. It scans the conversation, suggests rule
or skill changes that would have helped, and offers to commit them back to `.claude/`.
