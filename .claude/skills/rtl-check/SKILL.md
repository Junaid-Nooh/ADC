---
name: rtl-check
description: Audit the frontend for physical CSS properties that break in RTL (right-to-left) layouts. Use when the user asks to "check RTL", "/rtl-check", "audit logical properties", "find ml-* and pl-*", or whenever a UI change might have introduced physical direction utilities. Only meaningful when features.rtl is true in project.config.json.
---

# /rtl-check — Physical vs Logical CSS Audit

Catches physical direction utilities and inline styles that look fine in LTR but flip the wrong way (or fail to flip at all) in RTL.

## Read first

- `.claude/project.config.json` for `paths.frontend`, `paths.ui`.
- `.claude/rules/design-system.md` (logical properties section).

## Scope

If the user gives a path, audit only that. Otherwise audit `paths.frontend` and `paths.ui` if both exist.

## Physical → logical replacements

| Physical                     | Logical                       |
| ---------------------------- | ----------------------------- |
| `ml-*`, `mr-*`               | `ms-*`, `me-*`                |
| `pl-*`, `pr-*`               | `ps-*`, `pe-*`                |
| `left-*`, `right-*`          | `start-*`, `end-*`            |
| `text-left`, `text-right`    | `text-start`, `text-end`      |
| `border-l-*`, `border-r-*`   | `border-s-*`, `border-e-*`    |
| `rounded-l-*`, `rounded-r-*` | `rounded-s-*`, `rounded-e-*`  |
| `space-x-*`                  | `space-x-* rtl:space-x-reverse` (Tailwind quirk) |

Inline style equivalents (`marginLeft`, `paddingRight`, `left`, `right`, `textAlign: 'left'`, `borderLeft`) are flagged the same way.

## Checks

```bash
TARGET=<frontend path>

grep -rnE "\b(ml|mr|pl|pr|left|right|border-l|border-r|rounded-l|rounded-r)-[0-9]" \
  "$TARGET" --include="*.tsx" --include="*.ts" --include="*.jsx" --include="*.vue"

grep -rnE "\btext-(left|right)\b" "$TARGET" --include="*.tsx" --include="*.jsx"

grep -rnE "(marginLeft|marginRight|paddingLeft|paddingRight|borderLeft|borderRight)" \
  "$TARGET" --include="*.tsx" --include="*.ts"

grep -rnE "textAlign:\s*['\"](left|right)['\"]" \
  "$TARGET" --include="*.tsx" --include="*.ts"
```

## Exclusions

- Icons or visual asymmetry intentional in both directions: tag with `// rtl-ignore: intentional`.
- Arrow/chevron icons that need to keep pointing the same physical direction: wrapper component should flip via `rtl:rotate-180`.
- Third-party library types that exist only in physical form.

## Dir-aware component logic

Flag components that branch on `isArabic` / `dir === 'rtl'` to render different layout, where a CSS logical property would do the same job:

```bash
grep -rnE "isArabic.*\?.*(ml|mr|pl|pr|left|right)-" \
  "$TARGET" --include='*.tsx' --include='*.ts'
```

`{isArabic ? 'mr-2' : 'ml-2'}` is the worst case — fixable with one `ms-2`.

## Output

```
### Physical spacing / padding (4)
- src/features/foo/Bar.tsx:42 — `ml-4` → `ms-4`
- src/features/foo/Bar.tsx:55 — `pr-2` → `pe-2`

### Physical positioning (2)
- src/features/foo/Bar.tsx:88 — `left-0` → `start-0`

### Text alignment (1)
- src/features/foo/Baz.tsx:12 — `text-left` → `text-start`

### Inline styles (1)
- src/features/foo/Quux.tsx:33 — `marginLeft: 8` → `marginInlineStart: 8` (or className `ms-2`)

### Dir-aware component logic that could be CSS (1)
- src/features/foo/Bar.tsx:12 — `isArabic ? 'mr-2' : 'ml-2'` → `ms-2`
```

End with `RTL check: N physical properties — PASS/FAIL`.

## Fix mode

`/rtl-check --fix` applies the mechanical replacement table above. Never flips intentional visual asymmetry; only applies the table. Always shows the diff for review.
