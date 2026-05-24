---
name: ds-check
description: Audit UI code for design-system violations — hardcoded colors, raw Tailwind utilities, arbitrary pixel values, physical direction classes, shadows on cards, local component copies. Use when the user asks to "check design system", "/ds-check", "audit UI tokens", "is this on-token", or is about to ship UI changes. Only meaningful when features.designSystem.enabled is true in project.config.json.
---

# /ds-check — Design System Compliance

Validates UI code against the principles in `.claude/rules/design-system.md`. Catches hardcoded values, raw Tailwind colors, arbitrary spacing, and physical direction utilities.

## Read first

- `.claude/project.config.json` for `features.designSystem.tokensFile` and `paths.ui` / `paths.frontend`.
- `.claude/rules/design-system.md`
- The tokens file itself (to know what semantic names exist in this project).

## Scope

If the user gives a path, audit only that path. Otherwise diff against the base branch and audit only changed UI files. The tokens file itself is allowed to use raw values (it defines them); everything else isn't.

## Checks

### 1. Hardcoded color values

```bash
TARGET=<frontend or ui path>

# Hex literals in JSX/CSS-in-JS
grep -rn '#[0-9A-Fa-f]\{3,8\}' --include='*.tsx' --include='*.ts' --include='*.css' "$TARGET"

# Raw Tailwind named colors (any shade)
grep -rnE '\b(bg|text|border|ring|from|to|via|fill|stroke|outline|decoration|placeholder|accent|caret)-(white|black|gray|slate|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]+\b' \
  --include='*.tsx' --include='*.ts' "$TARGET"

# Arbitrary color values
grep -rnE '\[#[0-9A-Fa-f]+\]' --include='*.tsx' --include='*.ts' "$TARGET"
grep -rnE 'rgb\(|rgba\(|hsl\(|hsla\(|oklch\(' --include='*.tsx' --include='*.ts' "$TARGET"

# Inline style with color or background
grep -rnE 'style=\{\{[^}]*(color|background|borderColor|boxShadow):' --include='*.tsx' "$TARGET"
```

Exception: the tokens file path from config is allowed.

### 2. Arbitrary spacing / sizing

```bash
# Arbitrary px values in Tailwind utilities
grep -rnE '(p|m|w|h|gap|top|bottom|left|right|inset)-\[[0-9]+px\]' --include='*.tsx' --include='*.ts' "$TARGET"
```

If you find scale-violating values (e.g. project uses an 8-point scale but file has `p-[14px]`), flag with the closest valid step.

### 3. Physical direction classes (RTL killers)

If `features.rtl` is true, this overlaps with `/rtl-check`. Either way, flag in UI files:

```bash
grep -rnE '\b(ml|mr|pl|pr|left|right|border-l|border-r|rounded-l|rounded-r)-[0-9]' \
  --include='*.tsx' --include='*.ts' "$TARGET"
grep -rnE '\btext-(left|right)\b' --include='*.tsx' "$TARGET"
```

### 4. Shadows on cards

```bash
grep -rnE 'shadow-(sm|md|lg|xl|2xl)' --include='*.tsx' "$TARGET"
```

Exception: dropdown menus, popovers, drawers, modals are allowed `shadow-lg` or equivalent. Flag everything else and ask whether the element is genuinely floating.

### 5. Local copies of shared UI components

If your project has a shared UI package (`features.designSystem.tokensFile` implies one), feature folders shouldn't have their own `components/ui/` directory.

```bash
find "$TARGET" -type d -name "ui" -path "*/components/ui"
grep -rn "from '@/components/ui/" --include='*.tsx' "$TARGET"
```

Anything found should import from the shared package instead.

### 6. Inline boxShadow / inline style overrides

```bash
grep -rnE "style=\{\{[^}]*boxShadow:" --include='*.tsx' "$TARGET"
grep -rnE "style=\{\{[^}]*(margin|padding|width|height|color|background):" --include='*.tsx' "$TARGET"
```

These bypass the token system. If the value belongs to a token, use the class. If it doesn't, talk to design before introducing it.

### 7. Inconsistent button group shapes (if your system has Button shapes)

If the project's Button component has a `shape` or equivalent prop, flag groups (DialogFooter, AlertDialog footer, action rows) where two adjacent buttons have different shapes or one omits the explicit shape and falls back to a per-button default that doesn't match its neighbor. This is a project-specific pattern; configure it once and check forever.

### 8. Status indicators with raw colors

```bash
# Status badges should use semantic variants
grep -rnE '<(div|span)[^>]*className=["\x27][^"\x27]*bg-(emerald|red|amber|green|rose|orange)-[0-9]' \
  --include='*.tsx' "$TARGET"
```

Should be `<Badge variant="success" />` / `<Badge variant="destructive" />` etc.

### 9. Token registration symmetry (multi-app projects)

If your project has multiple apps consuming a shared token file, every semantic token in the shared file must be registered in each app's theme config. Diff the shared tokens against each app's theme block; flag missing registrations.

## Output

```
╭─────────────────────────────────────────────────────────╮
│  DESIGN SYSTEM CHECK                                    │
├──────────────────────────┬──────────┬───────────────────┤
│ Check                    │ Status   │ Issues            │
├──────────────────────────┼──────────┼───────────────────┤
│ Hardcoded colors         │ FAIL     │ 4 violations      │
│ Raw Tailwind colors      │ FAIL     │ 2 violations      │
│ Arbitrary spacing        │ ADVISORY │ 3 warnings        │
│ Physical direction       │ FAIL     │ 7 violations      │
│ Shadows on cards         │ PASS     │                   │
│ Local UI copies          │ PASS     │                   │
│ Inline style overrides   │ FAIL     │ 1 violation       │
│ Button group consistency │ PASS     │                   │
│ Status raw colors        │ PASS     │                   │
│ Token registration       │ PASS     │                   │
╰──────────────────────────┴──────────┴───────────────────╯

Details:
- apps/web/src/features/billing/Invoice.tsx:42
    `bg-emerald-100 text-emerald-800` → use `<Badge variant="success">`
- apps/web/src/features/billing/Invoice.tsx:88
    `ml-4` → `ms-4`
- ...
```

Auto-fix where safe (mechanical physical → logical replacements, common color → semantic name mappings). Ask before subjective changes.

End with `DS check: N violations across M categories — PASS/FAIL`.
