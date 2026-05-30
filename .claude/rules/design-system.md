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

## Spacing grid — 8-point, strictly

This project uses an **8-point grid**. Every layout-level spacing value must be a multiple of 8px. Tailwind's spacing scale maps as follows — only even-numbered steps are valid for structural spacing:

| Tailwind | px | Use |
|----------|----|-----|
| `2` | 8px | Tightest inter-element gap |
| `4` | 16px | Small component margin |
| `6` | 24px | Default inline gap |
| `8` | 32px | Card internal padding |
| `10` | 40px | Tight column gap |
| `12` | 48px | Standard column gap |
| `14` | 56px | Large element margin |
| `16` | 64px | Section sub-padding |
| `20` | 80px | Wide column gap / generous section margin |
| `24` | 96px | Max `section-y-sm` |
| `28` | 112px | Large section margin |
| `32` | 128px | Generous section padding |
| `40` | 160px | Max `section-y-lg` |

**Structural spacing** (section-level padding, column `gap-*`, heading `mb-*`): 8pt only — odd Tailwind steps (`gap-5`, `mb-3`, `gap-7`) are violations.

**Component internals** (button padding, badge padding, icon margins ≤ 20px): 4pt sub-grid is acceptable (`py-1.5`, `py-2.5`, `px-5`, `py-3` etc.).

```
✓ gap-6 / gap-10 / gap-16 / gap-20   (layout columns)
✓ mb-4 / mb-8 / mb-12 / mb-16        (section-level margins between blocks)
✓ section-y-sm / section-y-md / section-y-lg   (always 8pt — see globals.css)
✓ py-2.5 / px-5 on <Button>          (component internal — 4pt exception)

✗ gap-5 / gap-7 / gap-9              (20 / 28 / 36px — off-grid)
✗ mb-3 / mb-5 / mb-7                 (12 / 20 / 28px — off-grid for layout)
✗ p-[14px] / gap-[6px]               (arbitrary — always wrong)
```

The three section-y utilities are pre-approved and all on-grid:
- `section-y-sm` → `clamp(48px, 6vw, 64px)` ✓
- `section-y-md` → `clamp(64px, 8vw, 96px)` ✓
- `section-y-lg` → `clamp(96px, 12vw, 160px)` ✓

Use `section-y-lg` for feature sections that deserve grand treatment (hero exits, CTA banners). Use `section-y-md` for standard content sections. `section-y-sm` for tight utility strips (affiliates, footer-adjacent).

## Elevation through borders, not shadows

Cards use a 1px border and background contrast. Reserve shadows for true overlays (popovers, dropdowns, drawers).

## Status uses semantic variants

```
✓ <Badge variant="success">  / <Badge variant="warning">  / <Badge variant="destructive">
✗ className="bg-emerald-100 text-emerald-800"
```

## Typography uses utility classes

```
✓ text-display-1 / text-display-2 / text-heading-1 / text-body-lg / text-body-md / text-ui-md / text-badge
✗ text-[32px] font-semibold leading-tight
✗ text-2xl
```

The utility class encapsulates size, weight, line-height, and language-specific overrides
(Arabic line-heights bump automatically via `:lang(ar)` rules in `globals.css`).

## Updated tokens (2026-05-30)

| Token | Old | New | Notes |
|---|---|---|---|
| `--radius-btn` | 5px | **8px** | Figma node 246-352 |
| `--color-glass-30` | — | **added** | rgba(255,255,255,0.30) |
| `Button` base display | `inline-flex` | **`flex`** | Block-level; `w-full` now works reliably in flex-col |
| Type ramp | all `px` | **all `rem`** | 16px root; unitless LH ratios; display tokens get negative tracking |
| `text-heading-1` | 15px | **1.25rem (20px)** | No longer ambiguous with body-lg |
| `text-body-lg` | 15px | **1.125rem (18px)** | Industry floor for lead copy |
| `text-body-md` | 14px | **1rem (16px)** | WCAG / iOS auto-zoom baseline |
| `text-body-sm` | 13px | **0.875rem (14px)** | — |
| `text-badge` | 10px | **0.6875rem (11px)** | Was below any defensible minimum |
| Arabic LH overrides | hardcoded `px` | **unitless ratios** | Auto-scale with rem; ~+15% display, ~+10% body |

### Affiliate hero glass panel — canonical spec

```
backdrop-blur-heavy bg-glass-35 rounded-card p-8
w-full max-w-md min-h-[560px] shrink-0 flex flex-col justify-between
```

No border. `bg-glass-35` (35% white). Full spec in `docs/design-system/components.md`.

### Crosshair + star motif — canonical pattern

Split static `bg-white/15` tracks around a 40×40 star (`/public/svg/arbAD-star-motif.svg`), with full-span animated brand-blue beams (`animate-scan-h` / `animate-scan-v`) in separate `overflow-hidden` containers. Full code in `docs/design-system/components.md`.

---

## ADC project — layer cheatsheet

The ADC design system is five layers — reach for the highest layer that fits:

| Layer | Where | Examples |
|---|---|---|
| Tokens | `frontend/app/globals.css` (`@theme`, `@utility`) | `bg-brand`, `text-foreground-muted`, `border-divider`, `bg-glass-35`, `animate-scan-h`, `radius-flare-end` |
| Primitives | `frontend/components/primitives/` | `<Container>`, `<Section>`, `<Stack>`, `<Grid>`, `<Spacer>` |
| Components | `frontend/components/` + `frontend/components/form/` | `<Button>`, `<Card>`, `<Badge>`, `<Tabs>`, `<Carousel>`, `<Input>`, `<IconArrow>` |
| Blocks | `frontend/components/blocks/` | `<PageHero>`, `<CardGrid>`, `<FAQSection>`, `<ProgrammeStrip>`, `<VisionMissionPanel>` |
| Templates | `frontend/components/templates/` | `<DetailPageTemplate>`, `<ListingPageTemplate>`, `<HubPageTemplate>`, `<FormPageTemplate>`, `<ContentPageTemplate>` |

Live demos of everything live at `/design-system` in dev (404 in production). Browse it before
reaching for raw Tailwind.

## Page-generation rule

When building a new page from a wireframe: **template first**, then **blocks**, then
**components + primitives**, only **raw Tailwind** as last resort. If you write ad-hoc JSX
for a section, that's signal a block is missing — propose one rather than ship the JSX.

## Mobile breakpoints

Pick one primary split point (`lg:` / 1024px). Touch targets: 44×44 px minimum on anything tappable.

## Button groups

A **button group** is any `flex` row containing two or more `<Button>` / `<TextLink>` / `<BackLink>` elements.

```
✓ <div className="flex items-center gap-4 flex-wrap">   (gap-4 = 16px, on the 8pt grid)
✗ <div className="flex items-center gap-3 flex-wrap">   (gap-3 = 12px, off-grid)
✗ <div className="flex items-center gap-6 flex-wrap">   (too loose for a button pair)
```

**Rule**: button groups always use `gap-4`. No exceptions.

## Button icon children

`<Button>` applies `gap-2` (8px) between all flex children. Pass `<IconArrow>` as a child — no manual margin needed.

```
✓ <Button variant="outline-dark" size="sm" href="...">
    {t('cta')}
    <IconArrow direction="end" size={12} />
  </Button>

✗ <Button ...>
    {t('cta')}
    <IconArrow direction="end" size={12} className="ms-1.5" />   {/* manual margin — redundant */}
  </Button>
```

Leading icons (before text) work the same way — just place the `<IconArrow>` first.

## TextLink — secondary and back-navigation CTAs

Use `<TextLink>` for all text-only interactive links. Never write a raw `<a>` or `<Link>` with inline className when a TextLink covers the case.

| Pattern | Props | When to use |
|---|---|---|
| External / forward | `direction="northeast"` (default) | Links to external sites or forward navigation |
| In-page forward | `direction="end"` | Next-step links within the site |
| Back navigation | `direction="start"` | "Back to X" links; arrow renders before text |

```
✓ <TextLink href="..." direction="start" size="sm">{t('back')}</TextLink>
✗ <Link href="..." className="text-body-sm text-foreground-subtle ...">
    <IconArrow direction="start" ... />
    {t('back')}
  </Link>
```

## Animations — Framer Motion only

**All animations use Framer Motion.** Never write CSS `@keyframes` or `animate-*` utility classes for interactive or content animations. The CSS `@keyframes` that remain in `globals.css` are preserved only for the `/design-system` demo route.

### Why
- `useReducedMotion()` (Framer Motion hook) automatically respects `prefers-reduced-motion` — CSS animations require manual `@media` guards that are easy to forget.
- Framer Motion animations are JS-controlled, making them composable and easier to audit.

### `<MotionBeam>` — the scan beam component

All brand-blue scan beams (`MotionBeam`) respect reduced motion by returning `null` when the system preference is set.

```tsx
// Horizontal beam (left-to-right across viewport)
<div className="absolute inset-x-0 top-1/2 h-0.5 overflow-hidden pointer-events-none">
  <MotionBeam axis="x" from={-200} to="calc(100vw + 200px)" className="top-0 h-full w-[180px] bg-beam-h" />
</div>

// Vertical beam (top-to-bottom across viewport)
<div className="absolute inset-y-0 end-[15%] w-0.5 overflow-hidden pointer-events-none">
  <MotionBeam axis="y" from={-200} to="calc(100vh + 200px)" className="start-0 w-full h-[180px] bg-beam-v" />
</div>

// Bounded beam (L-border scan, fixed range)
<MotionBeam axis="y" from={-75} to={250} duration={5} className="start-[-1px] top-0 w-0.5 h-[75px] bg-beam-v" />
```

Beam gradient classes:
- `axis="x"` → add `bg-beam-h` to the beam element
- `axis="y"` → add `bg-beam-v` to the beam element

### Marquee animations

`<LogoMarquee>` uses Framer Motion internally with `useReducedMotion()` guard. Never add `animate-marquee` to new components — use the `<LogoMarquee animated>` prop instead.

## Logical border utilities

### `rounded-es-feature`
Use for decorative L-border elements that need a single logical corner (end-start, 25px). Do not use `['borderEndStartRadius' as never]` TypeScript cast — that is an anti-pattern.

```
✓ className="... rounded-es-feature"
✗ style={{ ['borderEndStartRadius' as never]: '25px' }}
```

### Removing individual border sides
Use Tailwind logical border utilities instead of `style={{ borderTop: 'none', borderInlineEnd: 'none' }}`:

```
✓ className="border border-divider/60 border-t-0 border-e-0"
✗ style={{ borderTop: 'none', borderInlineEnd: 'none' }}
```

## Focus rings — all interactive components

Every interactive component (`<Button>`, `<TextLink>`, any future component) must include the focus ring in its base class string:

```
focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2
```

Never style the default `:focus` outline — only `focus-visible`.

## Touch targets — minimum 44px

All interactive elements must meet the 44px WCAG 2.5.5 touch target minimum on mobile.

| Component | How enforced |
|---|---|
| `<Button size="sm">` | `min-h-[44px]` in size definition |
| `<Button size="md">` | `min-h-[44px]` in size definition |
| `<Button size="lg">` | Naturally ≥ 44px from padding |
| `<TextLink>` | `min-h-[44px]` in base class |

New interactive components must add `min-h-[44px]` or verify their rendered height exceeds 44px at all sizes.

## Heading hierarchy

One `<h1>` per page (hero title). Sections use `<h2>`. Sub-elements within a section use `<h3>`. Never skip levels (h2 → h4 is a violation).

```
✓ h1 → h2 (sections) → h3 (sub-items within a section)
✗ h1 → h2 → h4  (skips h3)
✗ h3 in a standalone section at the same DOM depth as h2 sections
```

## What the `/ds-check` skill enforces

- No hex codes, named Tailwind colors, or arbitrary pixel utilities outside the tokens file.
- No physical direction classes (`ml-*`, `pl-*`, `left-*`, etc.).
- No local copies of components that exist in the shared UI package.
- No `style={{}}` overrides of properties that have token classes.
- No raw shadows on cards.
- No button groups with `gap-3` or any gap other than `gap-4`.
- No raw `<a>`/`<Link>` with inline className where `<TextLink>` applies.
