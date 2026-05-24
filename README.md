# ADC — Abu Dhabi Chamber of Commerce & Industry

Website redesign for the Abu Dhabi Chamber of Commerce & Industry (ADCCI). Bilingual Arabic/English, RTL-first, built for a government audience.

**Current phase:** Phase 2 — wireframes and sitemap complete, tech stack TBD.

---

## Structure

```
docs/
  sitemap/            # IA proposals, source documents, sitemap plans
  wireframes/         # HTML wireframe prototypes (40+ pages, Tailwind CDN)
  design-system/      # Design tokens, components, bilingual & responsive specs (Figma-extracted)
    tokens.md         # Color, typography, spacing, radius tokens
    components.md     # Component inventory and usage
    bilingual.md      # EN/AR layout and text direction decisions
    figma-references.md  # Token → Figma node ID traceability
    responsive/       # Breakpoint system and grid spec

.claude/
  CLAUDE.md           # Project memory loaded every Claude session
  project.config.json # Stack, paths, feature flags — single source of truth
  rules/              # Standing rules Claude follows (architecture, i18n, RTL, quality)
  skills/             # Slash-command skills (/pr-gate, /rtl-check, /i18n-check, …)
  hooks/              # Auto-running guards (block secrets, block protected branch, …)
  agents/             # Sub-agents (deep-reviewer for CRITICAL-tier PRs)
```

---

## Development process

This repo uses [Claude Code](https://claude.ai/code) as the primary development assistant. The `.claude/` kit configures Claude with deep project context, enforces non-negotiable rules automatically via hooks, and provides a library of slash-command skills for every stage of the workflow.

**Branch → build → gate → PR → cleanup:**

1. Create a branch using Conventional Commits naming (`feat/...`, `fix/...`, `docs/...`, `chore/...`)
2. Build with Claude — it knows the architecture rules, i18n requirements, and RTL constraints and will flag violations as it works
3. Run `/pr-gate` before opening a PR — it chains every applicable check (RTL, i18n, secrets, layer completeness) based on what changed
4. Open the PR — `/pr-review` posts a structured review comment; CRITICAL-tier diffs get an independent second pass from the `deep-reviewer` Opus agent
5. Run `/git-cleanup` after merge — deletes the branch locally and remotely, prunes stale refs

**Non-negotiables (enforced automatically):**
- No hardcoded user-visible strings — everything goes through `t('key')` (enforced by `/i18n-check` and the `block-secrets` hook)
- No physical CSS direction classes (`ml-*`, `pl-*`, `left-*`) — use logical properties (`ms-*`, `ps-*`, `start-*`) everywhere (enforced by `/rtl-check`)
- No secrets in code — `block-secrets.sh` scans every file write
- No direct commits to `main` — `block-protected-branch.sh` blocks writes on the base branch

See **[docs/CLAUDE-KIT.md](docs/CLAUDE-KIT.md)** for the full reference: every skill, hook, rule, and agent with descriptions and usage.

---

## Quick reference

| Want to… | Run |
|---|---|
| Check for RTL violations | `/rtl-check` |
| Check for missing translations | `/i18n-check` |
| Run all pre-PR checks | `/pr-gate` |
| Review a PR | `/pr-review <number>` |
| Scan for leaked secrets | `/secret-scan` |
| Track a human-only task | `/human-tasks` |
| Check what lifecycle docs are missing | `/phase-check` |
| Clean up after a merge | `/git-cleanup` |
| Reflect on the session and improve the kit | `/reflect` |
