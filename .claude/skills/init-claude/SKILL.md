---
name: init-claude
description: Bootstraps the .claude/ kit in a new or existing repository. Use when the user says "set up Claude here", "initialize the kit", "I just dropped this in, configure it", or when project.config.json is missing or empty. Detects the project's stack (language, framework, test runner, build tools, linters), fills project.config.json with the detected values, reports which skills and hooks will fire, and offers a starter CLAUDE.md plus lifecycle docs.
---

# init-claude

First-run setup. Detects the stack, fills `project.config.json`, and offers next steps.

## When to invoke

- "set up Claude here"
- "init the kit"
- "configure the .claude folder for this project"
- `project.config.json` is missing or contains only template defaults

## Process

### 1. Confirm intent

If `project.config.json` already exists with non-default values (`name != "my-project"`), ask before overwriting.

### 2. Detect the project

Walk the repo root looking for: `package.json`, lockfiles (`pnpm-lock.yaml`, `yarn.lock`, `bun.lockb`, `package-lock.json`), framework signals (`next`, `react`, `vue`, `svelte`), test frameworks (`vitest`, `jest`, `playwright`), quality tools (`.eslintrc*`, `tsconfig.json`, `ruff.toml`), migrations directories, i18n directories.

Also detect: base branch, PR platform (from `git remote -v`), issue tracker patterns in branch names.

### 3. Show detected config and ask for confirmation

```
### Detected stack
- Languages: <list>
- Frameworks: <list>
- Package manager: <name>
- Base branch: <name>
- PR platform: github

### Feature flags
- i18n: on/off (<reason>)
- rtl: on/off (<reason>)
...

Apply this configuration? (y / edit / n)
```

### 4. Write `project.config.json`

Apply confirmed values. Preserve pre-existing non-default fields.

### 5. Offer a tuned CLAUDE.md

Uncomment @imports for lifecycle docs that exist, uncomment conditional rules based on active feature flags.

### 6. Make hooks executable

```bash
chmod +x .claude/hooks/*.sh 2>/dev/null
```

### 7. Print next steps

```
### Setup complete

Active skills: <count>
Active hooks: <count>
Current lifecycle phase: <N> — <name>

Next steps:
1. Review .claude/CLAUDE.md; fill in project-specific context
2. Add human tasks via `human-tasks` for credentials, designs, approvals
3. Try `code-review` on a small change to see the kit in action
4. Commit the .claude/ directory so the team gets the same setup
```
