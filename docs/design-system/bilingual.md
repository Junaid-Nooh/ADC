# Bilingual & RTL Guide — ADChamber Website Redesign

This document covers everything needed to make the design system work correctly in both English (LTR) and Arabic (RTL).

---

## Typeface

**`Graphik Arabic`** is the sole typeface across both languages. It covers Latin and Arabic scripts in a single font family — no secondary Arabic-only font is needed.

**Weights to verify for Arabic glyphs:**

| Weight | Style |
|---|---|
| 300 | Light |
| 400 | Regular |
| 500 | Medium |
| 600 | Semibold |

> Graphik Arabic may have fewer weights available than the Latin Graphik. Confirm all four weights render correctly in Arabic before finalising the type scale.

---

## Text Direction

All Figma frames are authored in LTR (English). Arabic implementation must mirror direction via:

```html
<html dir="rtl" lang="ar">
```

or at component level:

```html
<section dir="rtl">
```

**Text alignment:** Use `text-align: start` (not `left`) so it flips automatically with `dir`. All Figma text is `textAlignHorizontal: LEFT` — this maps to `start` in CSS logical properties.

---

## CSS Logical Properties

Never use physical directional properties. Always use logical equivalents:

| Physical (avoid) | Logical (use) |
|---|---|
| `padding-left` | `padding-inline-start` |
| `padding-right` | `padding-inline-end` |
| `margin-left` | `margin-inline-start` |
| `margin-right` | `margin-inline-end` |
| `border-left` | `border-inline-start` |
| `left: 0` | `inset-inline-start: 0` |
| `text-align: left` | `text-align: start` |

The `space-page-margin` token (60px) must always be applied as `padding-inline` so both LTR and RTL margins are symmetric automatically.

---

## Asymmetric Border Radius

The signature asymmetric card radii must mirror in RTL.

| Token | LTR value | RTL value |
|---|---|---|
| `radius-asymmetric-bl` | `4px 4px 4px 20px` (bottom-left flare) | `4px 4px 20px 4px` (bottom-right) |
| `radius-asymmetric-br` | `4px 4px 18px 4px` (bottom-right) | `4px 4px 4px 18px` (bottom-left) |

CSS border-radius shorthand follows `top-left top-right bottom-right bottom-left` order — this does not auto-flip with `dir`. Apply via a directional class or CSS `[dir="rtl"]` override.

---

## Icon Mirroring

| Icon type | RTL behaviour |
|---|---|
| Directional: arrows, chevrons, back/forward, carousel controls | **Flip horizontally** (`transform: scaleX(-1)` or SVG `scale(-1,1)`) |
| Non-directional: logos, pictograms, checkmarks, close (×) | **Do not flip** |
| Ambiguous: magnifying glass, share, settings | **Do not flip** |

---

## Gradient Directionality

`gradient-fade-h` (`linear-gradient(90deg, transparent → white)`) must reverse in RTL:

```css
[dir="rtl"] .gradient-fade-h {
  background: linear-gradient(270deg, transparent 0%, #fff 100%);
}
```

`gradient-fade-v` (vertical) and `gradient-deep-blue-radial` are direction-neutral — no change needed.

---

## Line Height for Arabic

Arabic script typically needs more vertical space than Latin at equivalent font sizes. The Figma-specified line-height ratio for `text-display-1` is ~1.07 (65px / 61px → 33px / 30px CSS), which is very tight.

**Recommended minimum line-height ratios for Arabic:**

| Style | Figma LH | Arabic LH |
|---|---|---|
| `text-display-1` (30px) | 33px (1.07) | ~38–40px (1.27–1.33) |
| `text-display-2` (26px) | — | ~34px (1.30) |
| `text-body-md` (14px) | — | ~22px (1.57) |

Designer must verify these on actual Arabic content before finalising.

---

## Number Formatting

Confirm with ADCCI which numeral system to use:

| Context | Option A | Option B |
|---|---|---|
| Statistics, counts | Western: 1,234 | Arabic-Indic: ١٬٢٣٤ |
| Dates | Western: 22 May 2026 | Localised: ٢٢ مايو ٢٠٢٦ |
| Currency | AED 1,500 | ١٬٥٠٠ د.إ |

---

## Layout Considerations

- **Column order:** In RTL, multi-column layouts should reverse order (last column appears first visually). CSS Flexbox and Grid with logical properties handle this automatically when `dir="rtl"` is set.
- **Carousel direction:** Scroll and swipe carousels must reverse their navigation direction in RTL.
- **Footer column order:** The five footer columns should reverse horizontally in Arabic.
- **Story cards (image + text):** Image-left / text-right layout in LTR becomes image-right / text-left in RTL.
