# Design System Rules

**Applies when:** `features.designSystem.enabled = true` in `project.config.json`.

Principles that hold for any design system. Project-specific token names, scales, and components live in your tokens file (see `features.designSystem.tokensFile` in `project.config.json`); this document is about the rules that govern *how* those tokens are used.

## The one rule

**Use tokens. Never raw values.**

Anywhere a designer would care (color, spacing, radius, shadow, type), the code references a token. Hex codes, named Tailwind colors, arbitrary pixel utilities, and inline `style={{}}` overrides are violations.

## What that looks like

```
✓ bg-card / text-foreground / border-border / shadow-card
✓ p-4 (if 16px is on the scale) / gap-6 / rounded-md
✓ <Badge variant="success">

✗ bg-white / bg-gray-100 / bg-emerald-50 / text-[#2979FF]
✗ p-[14px] / gap-[6px] / w-[320px]
✗ style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}
✗ className="bg-emerald-100 text-emerald-800"
```

## Semantic over primitive

Components reference semantic tokens (`bg-card`, `text-heading`) not primitives (`gold-50`, `charcoal-100`). The semantic layer is what makes themes possible; the primitive layer is implementation detail.

## Logical properties for direction

Every spacing, border, position, and radius utility uses the logical variant.

| Don't                        | Do                            |
| ---------------------------- | ----------------------------- |
| `ml-*`, `mr-*`               | `ms-*`, `me-*`                |
| `pl-*`, `pr-*`               | `ps-*`, `pe-*`                |
| `left-*`, `right-*`          | `start-*`, `end-*`            |
| `text-left`, `text-right`    | `text-start`, `text-end`      |
| `border-l-*`, `border-r-*`   | `border-s-*`, `border-e-*`    |
| `rounded-l-*`, `rounded-r-*` | `rounded-s-*`, `rounded-e-*`  |

Arrow and chevron icons that point direction: `className="rtl:rotate-180"`.

## Spacing follows a scale

Pick one (4-point, 8-point) and stick to it. Custom one-off pixel values are a smell.

## Elevation through borders, not shadows

Cards use a 1px border and background contrast. Reserve shadows for true overlays (popovers, dropdowns, drawers).

## Status uses semantic variants

```
✓ <Badge variant="success">  / <Badge variant="warning">  / <Badge variant="destructive">
✗ className="bg-emerald-100 text-emerald-800"
```

## Typography uses utility classes

```
✓ type-h1 / type-h2 / type-body / type-caption
✗ text-2xl font-semibold leading-tight
```

The utility class encapsulates size, weight, line height, and language-specific overrides for scripts with different x-heights (Arabic has different metrics from Latin).

## Mobile breakpoints

Pick one primary split point (`lg:` / 1024px). Touch targets: 44×44 px minimum on anything tappable.

## What the `/ds-check` skill enforces

- No hex codes, named Tailwind colors, or arbitrary pixel utilities outside the tokens file.
- No physical direction classes (`ml-*`, `pl-*`, `left-*`, etc.).
- No local copies of components that exist in the shared UI package.
- No `style={{}}` overrides of properties that have token classes.
- No raw shadows on cards.
