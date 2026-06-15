# Claude Kit — ADC Developer Guide

This project uses a configured [Claude Code](https://claude.ai/code) kit that gives the AI assistant deep knowledge of the codebase, enforces quality rules automatically, and provides a library of slash-command skills for common workflows.

The kit lives in `.claude/` and is version-controlled alongside the code.

---

## How development works with Claude

Every Claude Code session on this repo starts with an automatic context briefing (the `inject-context.sh` SessionStart hook). Claude knows the project name, current branch, active feature flags (i18n, RTL, etc.), and what lifecycle docs exist — without you having to explain it each session.

**Typical workflow:**

1. **Start work** — create a branch with a Conventional Commits name (`feat/...`, `chore/...`, `docs/...`)
2. **Build with Claude** — describe what you want; Claude plans before touching 3+ files, respects the layered architecture, and never hardcodes strings or direction-specific CSS
3. **Ship** — run `/ship`; it commits everything, gates, opens the PR, runs the review fix-loop autonomously until clean, merges to main, and cleans up — pausing only when a decision is needed

Or step-by-step if you prefer manual control:
- **Gate before PR** — run `/pr-gate`; it chains every applicable check automatically based on what changed
- **Open the PR** — Claude posts a structured review via `/pr-review`; CRITICAL-tier diffs get a second pass from the `deep-reviewer` Opus agent
- **Cleanup** — run `/git-cleanup` after merge; it deletes the branch locally and remotely and prunes stale refs

**Non-negotiables for this project (bilingual EN/AR):**
- All user-visible strings go through `t('key')` — no hardcoded text ever
- All layout uses Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`) — never physical (`ml-*`, `mr-*`)
- RTL and LTR are tested together, not as an afterthought
- Run `/rtl-check` and `/i18n-check` before every PR

---

## Skills

Invoke any skill by typing `/skill-name` in the Claude Code prompt. Skills are stored in `.claude/skills/`.

### Code review & quality

| Skill | Invoke | What it does |
|---|---|---|
| `code-review` | `/code-review` | Reviews local working-tree or staged changes against all project rules. Pre-commit safety net — no PR or platform required. |
| `pr-review` | `/pr-review <N>` | Full review of a GitHub PR. Posts a structured comment and votes approve or request-changes. Spawns `deep-reviewer` for CRITICAL-tier diffs. |
| `pr-gate` | `/pr-gate` | Chains typecheck, lint, build, and all applicable check skills before you open a PR. The mandatory pre-PR step. |
| `refactor` | `/refactor` | Guided complexity reduction — extract method, invert guards, early returns, dispatch tables. Always shows the plan before editing. |
| `test-gap` | `/test-gap` | Finds source files changed in the diff that have no matching test. Advisory only; never blocks. |

### Bilingual / RTL (always on for ADC)

| Skill | Invoke | What it does |
|---|---|---|
| `rtl-check` | `/rtl-check` | Audits frontend for physical CSS (`ml-*`, `pl-*`, `left-*`, etc.) that breaks RTL. Offers `--fix` for mechanical replacements. |
| `i18n-check` | `/i18n-check` | Audits for hardcoded strings, missing translation keys, and key asymmetry between EN and AR language files. |
| `ds-check` | `/ds-check` | Audits UI for design-system violations: hardcoded hex colors, raw Tailwind color utilities, arbitrary pixel values, physical direction classes. |

### Architecture & data

| Skill | Invoke | What it does |
|---|---|---|
| `layer-audit` | `/layer-audit` | Traces a field or feature across DB → API → frontend → i18n layers. Catches "added to DB but never in API" gaps. |
| `migration-check` | `/migration-check` | Verifies migrations are safe and reversible: Golden Rule (no edits to committed files), Down() symmetry, NOT NULL safety, idempotent backfills. |
| `error-codes-check` | `/error-codes-check` | Checks structured error code discipline: no raw strings, backend↔frontend symmetry, correct HTTP status mapping. |
| `secret-scan` | `/secret-scan` | Scans for leaked secrets: AWS keys, GitHub tokens, Stripe keys, PEM blocks, hardcoded passwords. Use `--all` for the full repo. |

### Git workflow

| Skill | Invoke | What it does |
|---|---|---|
| `ship` | `/ship` | **End-to-end PR pipeline.** Commit + push → pr-gate (git-sync if stale) → fix issues autonomously → open PR → pr-review fix-loop until clean → merge to main → git-cleanup. Pauses and confers only when a fix requires a decision. |
| `git-cleanup` | `/git-cleanup` | Post-merge cleanup: switches to base, pulls, deletes merged branch locally and remotely, prunes stale refs. Won't touch protected branches. |
| `git-sync` | `/git-sync` | Rebases current branch on the base branch. Stashes uncommitted changes automatically. |
| `git-pull` | `/git-pull` | Pulls latest from remote. Fast-forwards base; reports how far behind feature branches are. |

### Project management

| Skill | Invoke | What it does |
|---|---|---|
| `human-tasks` | `/human-tasks` | Adds, lists, and completes items in `HUMAN-TASKS.md` — anything only a human can do (credentials, approvals, DNS, designs). Auto-proposes tasks when blocked work is discovered. |
| `phase-check` | `/phase-check` | Reports the current project lifecycle phase and which docs are missing. Offers to scaffold missing docs. |
| `feature-update` | `/feature-update` | End-to-end workflow for a new feature: scope → impact → vertical build → layer audit. Does not open the PR. |

### Meta

| Skill | Invoke | What it does |
|---|---|---|
| `reflect` | `/reflect` | Reviews the session and proposes improvements to the kit itself (new rules, updated thresholds, new skills). Never edits without confirmation. |
| `init-claude` | `/init-claude` | Bootstraps the `.claude/` kit in a new repo. Detects stack, fills `project.config.json`, offers starter CLAUDE.md. |

---

## Hooks

Hooks run automatically — no invocation needed. They are wired in `.claude/settings.json`.

| Hook | Trigger | What it does |
|---|---|---|
| `inject-context.sh` | Session start + pre-compact | Prints a project briefing: name, branch, stack, active feature flags, lifecycle doc status, pending human tasks. |
| `block-protected-branch.sh` | Before any Edit / Write | Refuses to write to `main` (or any protected branch listed in `project.config.json`). |
| `block-secrets.sh` | Before any Edit / Write | Scans file content for AWS keys, GitHub tokens, Stripe live keys, PEM blocks, and hardcoded password assignments. Blocks the write if found. |
| `block-committed-migrations.sh` | Before any Edit / Write | Treats every committed file under the migrations directory as immutable. Only active when `features.migrations.enabled = true`. |
| `auto-format.sh` | After any Edit / Write | Runs Prettier (HTML/JS/CSS/MD), ruff/black (Python), or shfmt (shell) on the written file. Async — doesn't block the write. |
| Destructive command check | Before any Bash call | Blocks `rm -rf /`, `rm -rf ~/`, `curl | sh`, `DROP TABLE`, `TRUNCATE TABLE`, and force-push patterns. |

---

## Rules

Rules are markdown files in `.claude/rules/` loaded into every session via `CLAUDE.md`. Claude treats them as standing instructions.

| Rule file | Active when | What it governs |
|---|---|---|
| `architecture.md` | Always | Four-layer design (transport → service → repo → domain), DTOs at boundaries, DI by interface, RESTful routes, feature-based module structure. |
| `code-quality.md` | Always | Complexity thresholds (cognitive ≤ 15, method ≤ 80 lines, params ≤ 7, nesting ≤ 4), reliability blockers, security violations, suppression policy. |
| `error-handling.md` | Always | Structured error response shape, `DOMAIN-NNN` code format, logging discipline, no PII in logs, correlation IDs from middleware. |
| `i18n.md` | `features.i18n.enabled = true` | No hardcoded strings, key parity EN↔AR, `t('key')` everywhere, no `isArabic ?` ternaries, Arabic has 6 plural forms. |
| `design-system.md` | `features.designSystem.enabled = true` | Tokens not raw values, logical CSS properties, semantic status variants, typography utilities, elevation via surface + soft shadow not hairline borders. |
| `migration-safety.md` | `features.migrations.enabled = true` | Migrations are append-only, Down() = true inverse of Up(), idempotent backfills, descriptive verb-prefixed names. |

---

## Configuration

`.claude/project.config.json` is the single source of truth. Skills and hooks read it; nothing is duplicated in CLAUDE.md.

Key values for ADC:

```json
{
  "git": { "baseBranch": "main", "protectedBranches": ["main"] },
  "pr": { "platform": "github", "org": "emmanuel-ugbotor-ai", "repo": "ADC" },
  "features": {
    "i18n": { "enabled": true, "languages": ["en", "ar"] },
    "rtl": true,
    "designSystem": { "enabled": false },
    "migrations": { "enabled": false },
    "humanTasks": { "enabled": true, "file": "HUMAN-TASKS.md" }
  }
}
```

`designSystem` and `migrations` are off now (Phase 2 — no frontend framework or DB yet). Enable them in the config when the tech stack is chosen and the skills and hooks will activate automatically.

---

## Agents

`.claude/agents/deep-reviewer.md` — an independent Opus-model reviewer invoked by `pr-review` on CRITICAL-tier PRs (migrations, auth, payments). It reviews the diff with no prior context and merges its findings with the first pass; duplicates are filtered, unique findings are kept.
