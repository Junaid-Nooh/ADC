# Design Tokens — ADChamber Website Redesign

Extracted from Figma file `0kMUsKS9F6YKwpOa5gOa7a`, pages: Home (`1:2`) and About Us (`68:820`).

**Canvas:** 2560px @ 2x Retina → 1280px viewport. All CSS values are Figma raw ÷ 2.

---

## Colors

### Solid colors

| Token | Value | Usage |
|---|---|---|
| `color-white` | `#FFFFFF` | Primary background, text on dark surfaces |
| `color-black` | `#000000` | Primary text |
| `color-blue-primary` | `#0082F0` | Primary brand blue |
| `color-blue-accent` | `#4A7AED` | Secondary accent, interactive highlights |
| `color-deep-blue` | `rgba(3, 8, 125, 1)` | Radial gradient core (hero overlay) |
| `color-gray-100` | `#E1E1E1` | Lightest gray, subtle borders |
| `color-gray-200` | `#D9D9D9` | Light gray, dividers |
| `color-gray-300` | `#CDCDCD` | Mid gray |
| `color-gray-400` | `#A0A0A0` | Muted/secondary text |
| `color-gray-600` | `#545454` | Dark gray text |

### Overlay / transparency tokens

| Token | Value | Usage |
|---|---|---|
| `overlay-black-5` | `rgba(0, 0, 0, 0.05)` | Subtle surface tint |
| `overlay-black-10` | `rgba(0, 0, 0, 0.10)` | Light tint |
| `overlay-black-20` | `rgba(0, 0, 0, 0.20)` | Border, divider on light |
| `overlay-black-40` | `rgba(0, 0, 0, 0.40)` | Image overlay, scrim |
| `overlay-white-22` | `rgba(255, 255, 255, 0.22)` | Glass text on dark |
| `overlay-white-30` | `rgba(255, 255, 255, 0.30)` | Ultra-light glass panel (added 2026-05-30) |
| `overlay-white-35` | `rgba(255, 255, 255, 0.35)` | **Affiliate hero glass panel** — canonical glass card opacity |
| `overlay-white-36` | `rgba(255, 255, 255, 0.36)` | Glass divider variant |
| `overlay-white-60` | `rgba(255, 255, 255, 0.60)` | Semi-opaque surface on dark |
| `overlay-white-72` | `rgba(255, 255, 255, 0.72)` | Nearly opaque glass panel |
| `overlay-gray-35` | `rgba(168, 168, 168, 0.35)` | Neutral glass surface |

### Gradients

| Token | Value | Usage |
|---|---|---|
| `gradient-fade-v` | `linear-gradient(180deg, transparent 0%, #fff 10%, #fff 90%, transparent 100%)` | Vertical scroll-fade divider between sections |
| `gradient-fade-h` | `linear-gradient(90deg, transparent 0%, #fff 100%)` | Horizontal fade (flip to 270deg in RTL) |
| `gradient-deep-blue-radial` | `radial-gradient(circle at 50% 50%, rgba(3,8,125,1) 0%, rgba(3,8,125,0) 100%)` | Hero decorative overlay |

---

## Typography

**Font family:** `Graphik Arabic` — single typeface covering both Latin and Arabic glyphs. No fallback Arabic font needed.

All sizes in rem (16px root = 1rem). Line-heights are unitless ratios. Arabic ratios and letter-spacing overrides are applied via `:lang(ar)` + `@utility` in `globals.css`.

| Token | rem | px equiv | Weight | LH ratio | AR LH | Tracking | Usage |
|---|---|---|---|---|---|---|---|
| `text-display-jumbo` | 3.5rem | 56px | 700 Bold | 1.0 | 1.15 | -0.02em | Decorative numerals |
| `text-display-0` | 2.5rem | 40px | 500 Medium | 1.1 | 1.25 | -0.015em | Major `<h2>` headings |
| `text-display-1` | 1.875rem | 30px | 500 Medium | 1.2 | 1.35 | -0.01em | Section titles |
| `text-display-2` | 1.625rem | 26px | 500 Medium | 1.3 | 1.45 | -0.005em | Sub-section headings |
| `text-display-3` | 1.375rem | 22px | 400 Regular | 1.35 | 1.5 | 0 | Card titles, tab labels |
| `text-heading-1` | 1.25rem | 20px | 600 Semibold | 1.4 | 1.55 | 0 | Small headings, card names |
| `text-body-lg` | 1.125rem | 18px | 300 Light | 1.6 | 1.75 | 0 | Lead body copy |
| `text-body-md` | 1rem | 16px | 400 Regular | 1.55 | 1.70 | 0 | Standard body |
| `text-body-sm` | 0.875rem | 14px | 400 Regular | 1.5 | 1.65 | 0 | Secondary body, captions |
| `text-ui-md` | 0.75rem | 12px | 400 Regular | 1.35 | 1.5 | 0 | UI labels, eyebrows |
| `text-ui-sm` | 0.6875rem | 11px | 400 Regular | 1.3 | 1.45 | 0 | Fine print, eyebrow labels |
| `text-badge` | 0.6875rem | 11px | 500 Medium | 1.3 | 1.3 | +0.02em | Badge/chip labels |

### Weight reference

| Weight | Style name |
|---|---|
| 300 | Light |
| 400 | Regular |
| 500 | Medium |
| 600 | Semibold |

---

## Spacing

Content left/right margin is consistently ~60px (119–125px raw in Figma, normalised).

| Token | CSS value | Usage |
|---|---|---|
| `space-page-margin` | 60px | Left/right content edge margin (use `padding-inline`) |
| `space-btn-px` | 17–18px | Button horizontal padding |
| `space-btn-py` | 7–8px | Button vertical padding |
| `space-xs` | 2–3px | Micro spacing |
| `space-sm` | 5px | Small spacing |
| `space-md` | 8px | Base unit |
| `space-lg` | 11–14px | Medium gaps |

---

## Border Radius

| Token | CSS value | Usage |
|---|---|---|
| `radius-none` | 0px | Groups, full-bleed sections |
| `radius-card` | 4px | Standard cards, images |
| `radius-btn` | **8px** | Buttons (updated from 5px — Figma node 246-352) |
| `radius-pill` | 16–17px | Rounded image containers, logo pills |
| `radius-asymmetric-bl` | `4px 4px 4px 20px` | Signature card with bottom-left flare (LTR) |
| `radius-asymmetric-br` | `4px 4px 18px 4px` | Asymmetric blur card, bottom-right (LTR) |

> RTL mirroring for asymmetric radii — see `bilingual.md`.

---

## Shadows & Blur Effects

| Token | CSS value | Usage |
|---|---|---|
| `blur-subtle` | `backdrop-filter: blur(2px)` | Hero/nav button glass effect |
| `blur-badge` | `backdrop-filter: blur(8–9px)` | Event tag badges |
| `blur-section` | `backdrop-filter: blur(22–23px)` | Vision/services section overlay |
| `blur-overlay` | `backdrop-filter: blur(28–29px)` | Support pillar card backgrounds |
| `blur-heavy` | `backdrop-filter: blur(51px)` | Heavy glass overlay panels |
| `shadow-inset` | `inset 0px 2px 0px 0px rgba(0, 0, 0, 0.25)` | Pillar element press/active state |
