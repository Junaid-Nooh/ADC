# Grid System — ADChamber Website Redesign

Defines container widths, page margins, column counts, gutters, and vertical section padding at each breakpoint tier.

References: `breakpoints.md` (tier definitions) · `tokens.md` (spacing tokens) · `bilingual.md` (logical properties).

---

## Container

One container class used across all pages:

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: var(--page-margin); /* see Page Margin table below */
}
```

Full-bleed sections (hero, section fills, footer) do NOT use `.container` — they stretch edge-to-edge and place their inner content inside a `.container` child.

---

## Page margin (horizontal padding)

The Figma desktop margin is `space-page-margin = 60px`. This scales down on smaller viewports.

| Tier | CSS var | Value | Notes |
|------|---------|-------|-------|
| Mobile | `--page-margin` | 20px | Comfortable thumb reach from screen edge |
| Tablet | `--page-margin` | 40px | Proportional scale |
| Desktop | `--page-margin` | 60px | Matches Figma `space-page-margin` exactly |
| Wide | `--page-margin` | 60px | Content capped at 1280px — margin stays 60px |

Tailwind utility approach:

```html
<div class="container px-5 md:px-10 lg:px-[60px]">
```

> Always apply via `padding-inline` (or `px-*` in Tailwind, which maps to `padding-left` + `padding-right`). For RTL safety, use Tailwind's logical-properties plugin or explicit `ps-*`/`pe-*` when available — see `bilingual.md`.

---

## Column grid

Standard multi-column content uses a 12-column underlying grid. Components snap to column spans documented in `refactor-spec.md`.

| Tier | Columns | Gutter | Usage |
|------|---------|--------|-------|
| Mobile | 4 | 16px | Single-column layouts; 2-col only for small items (pillar icons) |
| Tablet | 8 | 24px | 2-col and 3-col layouts unlock |
| Desktop | 12 | 32px | Full multi-column: 3-col service cards, 2-col story cards, 6-col pillar grid |
| Wide | 12 | 32px | Same as desktop; content area maxes at 1280px |

```css
.grid {
  display: grid;
  gap: var(--gutter);
}
/* Mobile */
--gutter: 16px;
/* md: */ --gutter: 24px;
/* lg: */ --gutter: 32px;
```

Tailwind shorthand:

```html
<div class="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 lg:grid-cols-12 lg:gap-8">
```

---

## Common column spans per component type

| Component | Mobile | Tablet | Desktop |
|-----------|--------|--------|---------|
| Hero content | 4 (full) | 8 (full) | 8 of 12 |
| Section header (heading + sub-copy) | 4 | 6 | 7 |
| Service card | 4 (1-up) | 4 of 8 (2-up) | 4 of 12 (3-up) |
| Event card | 4 (1-up) | 4 of 8 (2-up) | 4 of 12 (3-up) |
| Story card | 4 (stacked) | 8 (full-width horizontal) | 12 (full-width horizontal) |
| Support pillar card | 2 of 4 (2-up) | 4 of 8 (2-up → 3-up at wide tablet) | 2 of 12 (6-up) |
| Board member card | 2 of 4 (2-up) | 2 of 8 (4-up) | 2 of 12 (6-up) |
| Newsletter block | 4 | 8 | 8 of 12 (centred) |
| Footer columns | stacked | 2-up | 5-up |

---

## Vertical section padding

Each full-width section has breathing room above and below its content. These values are independent of the horizontal grid.

| Tier | Section padding (`padding-block`) | Notes |
|------|----------------------------------|-------|
| Mobile | 48px | Compact, avoids excessive scroll |
| Tablet | 64px | |
| Desktop | 80px | Standard Figma section rhythm |
| Wide | 96px | Extra air at large screens |

Tailwind shorthand:

```html
<section class="py-12 md:py-16 lg:py-20 xl:py-24">
```

### Hero section exception

The hero occupies **full viewport height** (`height: 100svh`) at all breakpoints. No section padding — content is centred vertically within the hero using flexbox.

---

## Vertical spacing within sections

Within a section, the gap between the section header and the card grid, and between cards and a CTA, follows this scale:

| Element gap | Mobile | Tablet | Desktop |
|-------------|--------|--------|---------|
| Section label → heading | 4px | 4px | 4px |
| Heading → sub-copy | 8px | 8px | 12px |
| Section header block → card grid | 32px | 40px | 48px |
| Card grid → section CTA | 24px | 32px | 40px |

---

## Negative space tokens (CSS custom properties summary)

```css
:root {
  /* Page margins */
  --page-margin: 20px;

  /* Gutters */
  --gutter: 16px;

  /* Section padding */
  --section-py: 48px;
}

@media (min-width: 768px) {
  :root {
    --page-margin: 40px;
    --gutter: 24px;
    --section-py: 64px;
  }
}

@media (min-width: 1024px) {
  :root {
    --page-margin: 60px;
    --gutter: 32px;
    --section-py: 80px;
  }
}

@media (min-width: 1280px) {
  :root {
    --section-py: 96px;
  }
}
```
