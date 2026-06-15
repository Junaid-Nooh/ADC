# CLAUDE.md — ADC (ADCCI Website Redesign)

Project memory. Loaded every session. Keep under 40 lines; details live in imported files.

## Project

@docs/TECH-STACK.md
@docs/DESIGN-SYSTEM.md
@docs/ARCHITECTURE.md

**Phase:** 3 — Development. `frontend/` scaffolded (Next.js 16 + React 19 + Tailwind 4 + next-intl).
**Repo:** `github.com/emmanuel-ugbotor-ai/ADC`
**Frontend:** `cd frontend && npm run dev`
**Wireframes:** `docs/wireframes/` (40+ HTML prototypes)

## Rules (always-on)

@.claude/rules/architecture.md
@.claude/rules/code-quality.md
@.claude/rules/error-handling.md
@.claude/rules/working-principles.md

## Rules (conditional — i18n + RTL are on)

@.claude/rules/i18n.md
@.claude/rules/design-system.md
@.claude/rules/animation.md
@.claude/rules/page-building-process.md
@.claude/rules/global-line-depth.md
@.claude/rules/filters.md

## Quick reference

- Dev server: `cd frontend && npm run dev`
- Design system: `/en/design-system` in dev (404 prod) — browse before reaching for raw Tailwind
- Motion tokens: `frontend/lib/motion.ts` → `import { transitions, spring } from '@/lib/motion'`
- Source of truth: Figma `0kMUsKS9F6YKwpOa5gOa7a` > wireframes > live pages
- Config: `.claude/project.config.json`
- Human tasks: `HUMAN-TASKS.md` via `/human-tasks` skill

## Tone

Direct. Answer first, reasoning second. File paths over prose. One question per turn maximum.

## When something feels wrong

Run `/reflect` at end of a frustrating session — it proposes rule/skill changes and offers to commit them.
