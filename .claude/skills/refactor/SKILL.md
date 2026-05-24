---
name: refactor
description: Guided refactor of code that exceeds complexity thresholds. Use when the user says "refactor this", "simplify this", "this is too complex", or after pr-gate flags S3776 cognitive complexity. Proposes structural changes (extract method, invert guards, early return, dictionary dispatch) without changing behavior. Always shows the plan before editing.
---

# refactor

A refactor coach. The goal is to reduce cognitive complexity, method length, parameter count, and nesting depth without changing what the code does.

## When to invoke

- "refactor this function"
- "this is too complex / too nested / too long"
- "extract method here"
- After `code-quality.md` thresholds are breached
- After `pr-gate` flags S3776 / S138 / S107 / S134

## Inputs

- `--target <path>:<line>`: specific function to refactor
- `--all-flagged`: find every function in the diff that breaches thresholds
- No args: ask which function to look at

## Thresholds (from `.claude/rules/code-quality.md`)

| Metric                | Threshold |
| --------------------- | --------- |
| Cognitive complexity  | 15        |
| Method length         | 80 lines  |
| Parameter count       | 7         |
| Nesting depth         | 4         |

If `.claude/rules/code-quality.md` has different numbers, use those instead.

## Process

### 1. Read the target

Locate the function. Read the whole thing plus 20 lines of context on either side so the refactor doesn't break callers.

### 2. Measure

Note which thresholds are breached:

- Cognitive complexity: count `+1` for each branching point (`if`, `else`, `for`, `while`, `case`, `catch`, `&&`, `||`, ternary), plus `+1` for each level of nesting that wraps the branch
- Method length: line count of the function body
- Parameter count: parameter list length
- Nesting depth: deepest indentation level inside the function

Report the breach with the actual number versus the threshold.

### 3. Propose a plan (do NOT edit yet)

Pick the smallest set of moves that gets the function under thresholds. Common moves, in rough order of preference:

| Move                       | When it helps                                                              |
| -------------------------- | -------------------------------------------------------------------------- |
| **Invert guards**          | Reduces nesting by returning early on failure cases                        |
| **Extract method**         | Pulls a coherent block (3+ lines doing one thing) into a named helper      |
| **Replace conditional with dispatch** | Long `if/else if` or `switch` chains turn into a map/dictionary  |
| **Introduce options object** | Parameter count above threshold                                          |
| **Collapse nested if**     | `if (a) { if (b) { ... } }` becomes `if (a && b) { ... }`                  |
| **Extract complex expression** | A multi-clause boolean becomes a named local                           |
| **Replace flag parameter with separate methods** | `doX(flag: bool)` becomes `doXSync` and `doXAsync`   |
| **Strategy / table** | Repeated `if (type === 'a') ... else if (type === 'b') ...` becomes a lookup     |

### 4. Show the plan

```
### Refactor plan for `processOrder()` at orders.ts:45

Current: cognitive=22, length=110 lines, params=8, depth=5
Target:  cognitive≤15, length≤80, params≤7, depth≤4

Proposed moves:
1. Invert the auth guard (lines 47-58) — early return when `!user.canPlace()`
   Effect: -3 cognitive, -1 depth
2. Extract validation block (lines 61-79) into `validateOrderRequest()`
   Effect: -5 cognitive, -22 lines
3. Bundle the 8 params into `ProcessOrderRequest` interface
   Effect: -7 params → 1 param
4. Replace status-routing if-chain (lines 88-102) with a dispatch map
   Effect: -4 cognitive

After: cognitive=10, length=60, params=1, depth=3 — clears all thresholds.

Behaviour preserved: all current return values, all error paths, all side effects.
No public API changes.

Confirm to apply, or tell me which moves to skip.
```

### 5. Apply only after confirmation

If the user says go:

- Apply moves one at a time using `str_replace`
- After each move, re-measure mentally and adjust the rest of the plan if needed
- After all moves, show the new function side-by-side with the old one in a summary block

If the user wants to skip a move, drop it and remeasure the plan.

### 6. Verify

After editing:

- If the project has a typecheck command in `project.config.json.commands.typecheck`, run it
- If it has a test command and tests exist for the file, suggest running them
- Re-measure complexity numbers in the output

## Rules

- **Never change behavior.** Refactor preserves all return values, error paths, and side effects. If a behavior change is required to simplify, stop and call it out before proceeding.
- **Never refactor without showing the plan first.** The user has to see the moves before they happen.
- **Never extract a helper used only once if it's a tiny block.** Two-line extractions are noise. Extract when the block has a real name and earns its own scope.
- **Never break the public API silently.** Renaming an exported function is a behavior change — flag it.
- **Don't touch tests in the refactor unless they break.** If they break, the refactor changed behavior. Roll back.

## Anti-patterns to watch for in the original code

These are the smells that earn complexity points fastest:

- Boolean flags that change branching downstream
- Deep nesting where the inner block is the actual work and the outer layers are all guards
- Long parameter lists where half are nullable or have default values
- Mixed levels of abstraction in one function (calling a high-level service then doing low-level string parsing)
- Returns in the middle of nested branches that mirror returns at the end (collapse them)

## Notes

Refactor isn't a code-quality police skill. It's a tool you reach for when a function genuinely fights you. If the threshold is breached by 1-2 points and the function reads cleanly, the right answer can be a suppression with a justification (per `code-quality.md`).
