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

## No section dividers

**Never use `border-b` or `border-t` to separate page sections.** Section rhythm comes from spacing (`section-y-*`) and background contrast — not horizontal rules.

```
✓ <section className="page-x section-y-md">
✗ <section className="page-x section-y-md border-b border-divider">
✗ <section className="page-x section-y-md border-t border-divider">
```

This applies to page-level `<section>` and wrapper `<div>` elements. Internal component borders (accordion item separators, tab underlines, card borders) are fine.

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

### Standard header-to-content gap

Every `<SectionHeader>` must carry `className="mb-12"` (48px) as its bottom spacing unless the block explicitly justifies a different value with an inline comment.

```tsx
// ✓
<SectionHeader eyebrow={eyebrow} title={title} className="mb-12" />

// ✗ — all of these drift the standard
<SectionHeader ... className="mb-10" />   // too tight
<SectionHeader ... className="mb-16" />   // too loose
<SectionHeader ... />                     // collapses title into content
```

Exception: when `SectionHeader` sits beside its content in a grid column (e.g. `FAQSection`) the header-to-content gap is defined by the grid column gap, not `mb-*`.

## Elevation through surface + soft shadow, not hairline borders

Cards lift through **surface contrast + a soft token shadow**, never a 1px hairline. Hairline
borders on card edges are the prime wireframe tell (white box on white page). The surface hierarchy:

| Token | Value | Use |
|---|---|---|
| `bg-page` | `#F7F7F8` | Warm off-white page floor (applied to template `<main>`) |
| `bg-surface` / `bg-card` | `#FFFFFF` | Cards, inputs, panels — lift off the page |
| `bg-surface-raised` | `#FCFCFD` | Featured surface (recommended tier, receipt panel) |
| `shadow-card` | token | Resting card elevation |
| `shadow-card-hover` | token | Hover / featured elevation |

```
✓ className="rounded-card bg-surface shadow-card hover:shadow-card-hover"
✗ className="rounded-card border border-divider bg-surface"   // hairline card edge
```

**Hairlines are still correct for:** form inputs (an input needs a defined editable edge — keep its
`border` + `focus:border-brand`), and *internal* separators (rules between rows, accordion dividers,
`divide-y`, the review `<dl>`, dashed file-upload dropzones). Those are not card edges. An *accent*
border (e.g. `border-brand` on the recommended tier) is identity, not a hairline — keep it.
`shadow-lg`/`xl` overlays for true floating UI (popovers, dropdowns, drawers) are unchanged.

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

## Hero copy — by size

Never pass `eyebrow` to a standard (non-panel) `<PageHero>`. The body rule splits by size:

- **`md` (standard, non-panel) → title + description.** An md hero carries a `title` **and** a `body` (description) — both required, both real copy. No eyebrow. The primitive enforces the rest: md heroes render at 70vh and never draw the crosshair, star, or vertical/horizontal lines (forced off regardless of `showCrosshair`/`videoSrc`).
- **`lg` / `full` → title only.** One descriptive title plus the CTA(s) — nothing else. Whatever you'd have put in the standfirst gets folded into the title so a single confident line does the work. Do not pass `eyebrow` or `body`.

```tsx
// ✓ md hero = title + description (no eyebrow)
hero={{
  title: t('hero.title'),
  body: t('hero.body'),
  imageSrc: '...',
}}

// ✓ full/lg hero = title + CTA only
hero={{
  title: t('hero.title'),            // the descriptive line itself
  cta: { label: t('hero.cta'), href },
  imageSrc: '...',
}}

// ✗ eyebrow anywhere on a standard hero; ✗ body on full/lg
```

Eyebrow still belongs on in-page `<SectionHeader>`s — just not on the page hero. **Exception — the glass-panel variant:** `PageHero` with a `panel` prop (used by `<AffiliateHeroSection>`, which is now a thin wrapper over it) renders a logo + eyebrow + title + body + CTA inside a glass card. The eyebrow is part of that card's canonical spec, so it's allowed there.

## Button groups

A **button group** is any `flex` row containing two or more `<Button>` / `<TextLink>` / `<BackLink>` elements.

```
✓ <div className="flex items-center gap-4 flex-wrap">   (gap-4 = 16px, on the 8pt grid)
✗ <div className="flex items-center gap-3 flex-wrap">   (gap-3 = 12px, off-grid)
✗ <div className="flex items-center gap-6 flex-wrap">   (too loose for a button pair)
```

**Rule**: button groups always use `gap-4`. No exceptions.

### Primary + secondary CTA — Button + TextLink, never two equal buttons

A CTA pair (hero, closing CTA, banner) is **one proper primary `<Button>` + one secondary `<TextLink>`**. Two equal-weight buttons side by side (filled primary + outlined secondary) is the wireframe tell — it flattens the hierarchy. The secondary action is always the lighter text-link treatment with a trailing arrow.

On dark or colored backgrounds (dark hero, `brand`/`dark` CTA band) the TextLink must use `tone="light"` so it stays legible; on light backgrounds omit `tone` (defaults to `default`).

```tsx
// ✓ primary button + secondary text link
<div className="flex items-center gap-4 flex-wrap">
  <Button variant="brand" size="lg" href={cta.href}>{cta.label}</Button>
  <TextLink href={secondaryCta.href} size="lg" direction="end" tone="light">
    {secondaryCta.label}
  </TextLink>
</div>

// ✗ two equal-weight buttons — flattened hierarchy
<div className="flex items-center gap-4 flex-wrap">
  <Button variant="brand" size="lg" href={...}>{...}</Button>
  <Button variant="outline-light" size="lg" href={...}>{...}</Button>
</div>
```

`PageHero`, `ClosingCTASection`, and `CTABanner` all follow this — they render the secondary slot through `<TextLink>`, tone-aware by background. Match it for any new CTA group.

### Closing-CTA sizing — `size="sm"`, not `lg`

Closing CTAs (`ClosingCTASection`, used by every template's `closingCta`) use `size="sm"` on both the primary `<Button>` (`variant="outline-dark"`) and the secondary `<TextLink>`. This matches the canonical arbitrateAD treatment — a tight, elegant close, not a second hero.

`size="lg"` on a closing-CTA text link is a **bug**: TextLink `lg` resolves to `text-heading-1` (20px bold), so the secondary link renders at heading weight and stops reading as a link. Hero CTAs (`PageHero`) keep `size="lg"`; the closing CTA does not.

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

## Animations

All animation rules live in `.claude/rules/animation.md` — import from `@/lib/motion`, asymmetric easing, forbidden list, common patterns.

`<MotionBeam>` usage examples and `<LogoMarquee>` marquee rules also live there.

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

## Carousel section layout — canonical pattern

Every carousel section on this site follows the same three-zone structure. Do not deviate.

```
[Header row]   title (start)                    view-all CTA (end, if present)
[Content row]  carousel / card grid — full width with page-x padding
[Footer row]   <CarouselNav> aligned start       (empty end)
```

**Rules:**

- **`<CarouselNav>` always lives at the bottom-start** of the section, in its own row after the content. Never in the header row, never in a gutter column.
- **"View All" / secondary CTA always lives at the top-end** of the header row, opposite the title. Never below the content.
- In **LTR (EN)**: nav buttons are bottom-left, CTA is top-right.
- In **RTL (AR)**: both flip automatically — `start`/`end` logical classes handle it. No manual `isRTL` conditionals.

**Primitive to use:** `<CarouselNav>` at `frontend/components/primitives/CarouselNav.tsx`. Never duplicate the `NavIconButton` pair inline.

```tsx
// ✓ Canonical carousel section
<section className="page-x section-y-md">
  <div className="flex items-center justify-between mb-12">
    <h2 className="text-display-1">{title}</h2>
    {viewAllHref && <Button variant="outline-dark" size="sm" href={viewAllHref}>{viewAllLabel}</Button>}
  </div>

  <Carousel ref={carouselRef} hideNav ...>
    {items.map(...)}
  </Carousel>

  <div className="mt-8">
    <CarouselNav onPrev={...} onNext={...} prevAriaLabel={...} nextAriaLabel={...} />
  </div>
</section>

// ✗ Nav in header row — breaks the bottom-left anchor
<div className="flex justify-between">
  <h2>{title}</h2>
  <div><CarouselNav .../><Button>View All</Button></div>
</div>

// ✗ Nav in crosshair gutter — disconnected from content
<CrosshairSplitLayout gutter={<CarouselNav .../>}>
  <Carousel .../>
</CrosshairSplitLayout>
```

## Carousel nav hides when nothing scrolls

**Nav arrows only render when the rail actually overflows its container.** If every item fits on screen there is nothing to scroll, so the prev/next buttons must not appear — dead controls that move nothing are a bug.

- The `<Carousel>` component (`frontend/components/Carousel.tsx`) enforces this for its **built-in** nav automatically: it measures `scrollWidth` vs `clientWidth` (via `ResizeObserver`, re-measured on resize and content change) and renders the nav only when content overflows. Anything using `<Carousel>` gets this for free — no prop needed.
- For **externally-controlled** carousels (`hideNav` + a separate `<CarouselNav>` / `<CarouselRail>`), the *caller* owns visibility: don't render the nav when the content can't scroll, or pass `prevDisabled`/`nextDisabled` so the buttons read as inert at the ends. Never show an always-enabled nav over a rail that fits.

This is why a 3-item process flow shows no arrows on a wide desktop (all cards fit) but reveals them once the viewport narrows enough to clip a card.

## Carousel rail — the framing column beside a carousel

When a carousel/spotlight has a **dedicated side column** that frames the content (an asymmetric "rail beside the stage" layout — `TestimonialSpotlight`, `SectorReportsSection`), that rail is **`<CarouselRail>`** (`frontend/components/primitives/CarouselRail.tsx`). Never hand-roll the eyebrow/title/body + nav stack.

The rail is always **one left-aligned vertical stack**: (eyebrow) → title → body → nav, in that order, with an optional `counter` (`01/03`) hanging in a start gutter beside the whole stack. `eyebrow` and `counter` may be used together (Sector Reports uses both) or independently (the testimonial rail uses only the counter). The nav sits **directly beneath the body on the same vertical line** (never indented, never in a separate gutter).

```tsx
// ✓ counter kicker, light surface (TestimonialSpotlight)
<CarouselRail title={title} body={body} titleSize="lg"
  counter={{ current: active + 1, total }}
  onPrev={...} onNext={...} prevAriaLabel={...} nextAriaLabel={...} />

// ✓ eyebrow kicker, dark surface (SectorReportsSection)
<CarouselRail tone="light" eyebrow={eyebrow} title={title} body={body} titleSize="md"
  onPrev={...} onNext={...} prevDisabled={atStart} nextDisabled={atEnd}
  prevAriaLabel={...} nextAriaLabel={...} />
```

- `tone="light"` on dark surfaces (light text + `ghost-dark` nav); omit on light surfaces (dark text + `ghost` nav). The nav variant is derived from `tone` — never pass it separately.
- `CarouselRail` is **pure layout, no entrance motion**. Wrap it in the caller's own reveal (`<FadeUp>` / a `motion.div`) — never nest it inside another animated wrapper that also animates its children.
- Type classes mirror `SectionHeader` (eyebrow `text-body-md font-light`, body `text-body-lg font-light`), so a rail and a standalone `SectionHeader` read identically.

This is distinct from the bottom-start `<CarouselNav>` row above: use that when the carousel spans full width with the nav *under* the content; use `<CarouselRail>` when the nav lives in a *framing side column*.

## What the `/ds-check` skill enforces

- No hex codes, named Tailwind colors, or arbitrary pixel utilities outside the tokens file.
- No physical direction classes (`ml-*`, `pl-*`, `left-*`, etc.).
- No local copies of components that exist in the shared UI package.
- No `style={{}}` overrides of properties that have token classes.
- No raw shadows on cards.
- No button groups with `gap-3` or any gap other than `gap-4`.
- No CTA pair rendered as two equal-weight `<Button>` elements — the secondary action is a `<TextLink>` (tone-aware on dark/colored backgrounds).
- No `eyebrow` or `body` passed to `<PageHero>` — hero copy is the title alone (folds the description in). The glass-panel variant (`panel` prop / `<AffiliateHeroSection>`) is exempt — its card carries an eyebrow by spec.
- No raw `<a>`/`<Link>` with inline className where `<TextLink>` applies.
- No `border-b` or `border-t` on page-level `<section>` or wrapper `<div>` elements used as section dividers.
