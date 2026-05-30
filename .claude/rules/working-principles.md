# Working Principles

**Applies to:** all sessions on this project.

## RTL is not optional

Every layout decision must work in both LTR (English) and RTL (Arabic). Use Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`) everywhere. Never use physical direction classes (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`). Full rules in `.claude/rules/i18n.md`. Run `/rtl-check` before every PR.

## No hardcoded strings — ever

All user-visible text goes through the i18n layer (`t('key')`), both EN and AR keys at the same time. Never write `{isArabic ? 'عربي' : 'English'}` — that ships translation as code.

## Source-of-truth hierarchy: Figma > wireframes > live pages

- **Figma** (`0kMUsKS9F6YKwpOa5gOa7a`): canonical for visual decisions — token values, component appearance, spacing.
- **Wireframes** (`docs/wireframes/`): canonical for layout, content order, information architecture.
- **Live pages** (arbitrateAD, etc.): reference implementations only — never authoritative.

The design system at `/design-system` in dev is the materialized source of truth for components. Browse it before reaching for raw Tailwind.

## Quality gates aren't optional

Before opening a PR: run `/pr-gate`. It chains every applicable check based on what changed. If a check fails, fix the cause — don't suppress.

## Plan before touching three or more files

For any change spanning 3+ files, lay out a plan first. Plans surface misinterpretations before they become wasted execution.

## Secrets stay out of the repo

No API keys, tokens, connection strings, or passwords in code. The `block-secrets.sh` hook scans every write.

## Human tasks get tracked

Anything Claude can't do (get brand assets, finalize designs, get API keys, sign contracts) goes into `HUMAN-TASKS.md` via the `human-tasks` skill. Don't quietly lose these in chat history.
