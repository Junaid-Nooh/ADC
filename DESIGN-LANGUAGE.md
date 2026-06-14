# DESIGN-LANGUAGE.md — ADC Visual Language

The visual language of the ADC site, extracted from the reference pages:
- **Home** — `frontend/app/[locale]/page.tsx`
- **arbitrateAD** — `frontend/app/[locale]/affiliates/arbitratead/page.tsx`
- **About Us** — `frontend/app/[locale]/explore/about-us/page.tsx`

This document captures the *taste* encoded in those pages — not a fixed component inventory. New components are welcome when the content demands them; they must speak this language and be registered in `PATTERN-LEDGER.md`. Rules cited here are enforced in `.claude/rules/`; consult those for the mechanical constraints. This document is the *why* and the *what it feels like*.

---

## The governing principle

**Restraint.** Every reference page achieves richness through:
- Type quality and scale — choosing the right ramp level, not adding weight
- Spacing generosity — sections breathe; content is never crowded
- Purposeful motion — animation is informative, not decorative
- Surface contrast — dark sections are earned, not scattered

What the references *don't* do: add decorative color variety, multiply component types per section, use borders to create hierarchy, or animate everything. The design earns attention at specific moments — hero entrance, section reveals, tab switches — and is quiet everywhere else.

---

## Spacing rhythm and section cadence

Token source: `frontend/app/globals.css` (`@utility` block)

| Token | Value | Use |
|---|---|---|
| `section-y-lg` | clamp(96px, 12vw, 160px) | Feature sections, hero exits, CTA banners |
| `section-y-md` | clamp(64px, 8vw, 96px) | Standard content sections |
| `section-y-sm` | clamp(48px, 6vw, 64px) | Utility strips (affiliates bar, footer-adjacent) |
| `page-x` | clamp(32px, 8vw, 120px) | Horizontal padding on every section |

- `SectionHeader` (`frontend/components/blocks/SectionHeader.tsx`) always carries `mb-12` (48px) as its bottom-to-content gap — unless the header sits beside content in a grid column, in which case the column gap sets the rhythm.
- Button groups (any `flex` row of two or more `Button`/`TextLink`) always use `gap-4` (16px). No other value.
- The 8-point grid is absolute for layout. Component internals (button padding, badge padding) may use 4pt sub-grid (`py-2.5`, `px-5`); section-level spacing may not.

---

## Type treatment and scale

Token source: `frontend/app/globals.css` (`@theme` `--text-*`)

| Token | Size | Weight | Use |
|---|---|---|---|
| `text-display-jumbo` | 3.5rem | 700 | Hero headline only — one per page |
| `text-display-0` | 2.5rem | 500 | Section panel titles (VisionMission, FullBleedGlass, major CTAs) |
| `text-display-1` | 1.875rem | 500 | Standard section headers |
| `text-display-2` | 1.625rem | 500 | Sub-section headers, feature card titles |
| `text-display-3` | 1.375rem | 400 | Tertiary headers, accordion titles |
| `text-heading-1` | 1.25rem | 600 | Inline heading within a content block |
| `text-body-lg` | 1.125rem | 300 | Lead copy, section introductions, hero body |
| `text-body-md` | 1rem | 400 | Standard body copy |
| `text-body-sm` | 0.875rem | 400 | Supporting text, captions |
| `text-ui-md` | 0.75rem | 400 | Labels, tags, metadata |
| `text-badge` | 0.6875rem | 500 | Badge text only |

**Eyebrow / section label:** `text-body-md font-light` with `text-brand` color. Never uppercase. Never letter-spacing. This is the site's label convention — it signals category without shouting. See `.claude/rules/design-system.md`.

**Heading hierarchy:** One `<h1>` per page (hero title). Section headers are `<h2>`. Sub-items within a section are `<h3>`. Never skip levels.

**Arabic overrides:** The type ramp automatically adjusts line-height for `:lang(ar)` via `globals.css` — approximately +15% for display, +10% for body. Never hardcode Arabic type sizes.

---

## Hero and section-intro construction

### Full-bleed hero — `frontend/components/blocks/PageHero.tsx`
- Ken Burns depth zoom on the background media (slow scale, deliberate)
- Title entrance: word-stagger at 55ms per word, `transitions.modal` + `EASING.out`
- Content block: 3D perspective tilt entrance with orchestrated `blockV`, `titleV`, `bodyV`, `ctaV` variants
- Sizes: `md` (`min-h-[60vh]`) is the single standard band for every page; `full` (`min-h-screen`) for home/campaign immersive heroes. The old `sm` size (`min-h-[50vh]`) was removed — 50vh vs 60vh wasn't worth a separate size, and in practice the `min-h-[50vh]` class often wasn't compiled (no other usage), leaving `sm` heroes with no min-height and collapsing to content height. Standardising on `md`/`60vh` (already used widely) avoids that.
- **Hero copy is the title alone — no eyebrow, no body paragraph.** A `PageHero` carries a single descriptive title and the CTA(s); nothing else. Fold what would have been the body/standfirst into the title so one confident line does the work — don't pass `eyebrow` or `body`. (Eyebrow + body belong on in-page `SectionHeader`s, not the page hero.)
- **Always pass a real `imageSrc` (or `videoSrc`).** Without one the hero falls back to the grey hatch placeholder — the prime wireframe signal. Use a reused atmospheric asset as a placeholder if bespoke photography isn't ready, and log it in `HUMAN-TASKS.md`. On a dark hero the primary CTA renders `outline-light` (transparent, white border) and the secondary is a `<TextLink>` (`tone="light"`) automatically — a primary button + secondary text link, never two equal-weight buttons and never a solid-blue button on a dark image. See the cookbook's "Imagery & iconography" + wireframe test.

### Section intro — `frontend/components/blocks/SectionHeader.tsx`
- Eyebrow + title + optional body, left-aligned in most contexts
- Always `mb-12` between header and its content unless in a side-by-side grid
- Body copy at `text-body-lg font-light` — section intros breathe; they are not dense

### Editorial about — `frontend/components/blocks/EditorialAboutSection.tsx`
- Two-column: left image cluster (portrait + landscape) + right body + optional tags + dual CTAs
- Used when a section needs to introduce an entity with depth and imagery
- Tags are `text-ui-md` with `bg-scrim-5` surface — lightweight, not badge-weighted

### Affiliate hero — `frontend/components/blocks/AffiliateHeroSection.tsx`
- Glass panel: `backdrop-blur-heavy bg-glass-35 rounded-card p-8 w-full max-w-md min-h-[560px]`
- Logo sits above the panel content; CTA uses `self-start` — never `w-full`
- Background: full-bleed image with dark overlay; crosshair + star motif from `frontend/public/svg/arbAD-star-motif.svg`

---

## Surface and elevation language

Token source: `frontend/app/globals.css` (`--color-*`, `--blur-*`)

| Surface | Classes | When |
|---|---|---|
| Page floor | `bg-page` (#F7F7F8) | Warm off-white floor on template `<main>` — cards lift off it |
| Card / panel | `bg-surface` / `bg-card` (#FFFFFF) | Cards, inputs, panels — white lifts off the page floor |
| Featured surface | `bg-surface-raised` (#FCFCFD) | Recommended tier, receipt panel — a hair brighter than the page |
| Dark full-bleed | `bg-section-dark` (#060C26) | Used sparingly: VisionMission, KeyStrengths, CTABanner closing |
| Glass overlay | `bg-glass-35 backdrop-blur-heavy rounded-card` | Affiliate hero panel, modal-style overlays (`--blur-heavy: 51px`) |
| Brand blue section | `bg-brand` | StatsBar `variant="brand"`, CTABanner `variant="brand"` — campaign/closing only |

> `bg-scrim-5` is retired as a card-lift band: on the off-white page floor a 5%-black tint reads as
> grey, and white-cards-on-grey is the SaaS tell. Let cards lift via surface + shadow instead.

**Never use `border-b` or `border-t` on `<section>` or wrapper `<div>` elements to separate sections.** Rhythm comes from spacing and background contrast, not lines. Internal component borders (accordion separators, tab underlines) are fine.

**Elevation through surface + soft shadow, not hairline borders.** Cards lift via surface contrast
(white/`bg-surface-raised` on the `bg-page` floor) + a soft token shadow (`shadow-card` resting,
`shadow-card-hover` on hover/featured) — never a 1px card-edge hairline. Keep hairlines only on form
inputs (editable affordance) and *internal* separators (row rules, `divide-y`, accordion dividers).
An accent `border-brand` (recommended tier) is identity, not a hairline. `shadow-lg`/`xl` remain for
true floating UI (popovers, dropdowns, drawers).

---

## Accent discipline

`--color-brand: #0082F0`

- `bg-brand` and `text-brand` are for primary interactive states — the CTA button fill, active tab indicators, link hover.
- Full brand-blue *sections* (StatsBar brand variant, CTABanner brand) are for campaign and closing moments only. They are not scattered across a page.
- Never use brand blue decoratively on a white surface (e.g. a decorative underline, a section background that isn't a closing CTA).
- Brand blue + dark (#060C26) is the signature closing band — it signals "this is the end; here is what to do next."

---

## The closing / footer band

Every page ends with one of two patterns:

**Global and campaign pages** — `frontend/components/blocks/CTABanner.tsx`
- `variant="dark"` (bg-section-dark) or `variant="brand"` (bg-brand)
- Footer follows immediately inside `relative z-[20] bg-surface` wrapper

**Affiliate deep-dive pages** — inline CTA section (see `.claude/rules/page-building-process.md`)
- `AsymmetricImageGrid` + `SectionHeader` + `Button variant="outline-dark"` + `TextLink direction="start"`
- No `CTABanner` on affiliate pages — the asymmetric pattern is visually richer and more contextual

**Footer placement** — always inside `<div className="relative z-[20] bg-surface">` (the post-hero wrapper) per `.claude/rules/global-line-depth.md`. This ensures the global line track (`z-[15]`) does not bleed through the footer.

---

## Motion vocabulary

Token source: `frontend/lib/motion.ts`; rules: `.claude/rules/animation.md`

### What animates and when
- **Scroll reveals** — every section-level block. Use `frontend/components/primitives/FadeUp.tsx` for single elements; the stagger container pattern for lists and card grids.
- **Tab and accordion content** — image crossfade via `AnimatePresence mode="wait"` + `transitions.dissolve`; text swap via `AnimatePresence mode="wait"` + `transitions.modal`
- **Hero entrance** — orchestrated word-stagger on title, perspective-tilt on content block. Handled inside `PageHero.tsx` — do not replicate.
- **Drawer / off-canvas** — `transitions.drawer` (0.32s, `EASING.out`)

### Easing philosophy
Enters decelerate (`EASING.out [0.16, 1, 0.3, 1]`) — they arrive with intention and settle. Exits accelerate (`EASING.in [0.4, 0, 1, 1]`) — they leave quickly and don't linger. This asymmetry is the single biggest contributor to "premium feel."

### Scroll-reveal viewport
```ts
const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
```
Always `once: true` (never re-plays on scroll-up). The `-80px` fires the animation 80px before the element enters the screen — the content is already in motion by the time the eye reaches it.

### Key transition presets
| Token | Duration | Easing | Use |
|---|---|---|---|
| `transitions.hover` | 0.14s | `EASING.out` | Hover fills, focus rings |
| `transitions.base` | 0.2s | `EASING.out` | Toggle, badge swap |
| `transitions.modal` | 0.28s | `EASING.out` | Panel reveal, scroll reveal, stagger item |
| `transitions.reveal` | 0.75s | `EASING.smooth` | Accordion/drawer height — safe for non-monotonic |
| `transitions.dissolve` | 0.55s | `EASING.out` | Image crossfade exit |
| `transitions.exit` | 0.35s | `EASING.in` | AnimatePresence exit states |
| `spring` | stiffness 400, damping 40 | spring | Tab indicator layoutId, physical drag |

### Non-negotiables
- Import all tokens from `@/lib/motion` — never inline `duration`, `ease`, or `transition` values.
- Every animated component calls `const reduced = useReducedMotion()` and applies `{ duration: 0 }` when true.
- Forbidden: bounce/overshoot (spring stiffness < 300 or damping < 20), `scale > 1.01` on enter, CSS `@keyframes` for interactive states, animating `background-color` / `box-shadow` / `border-color` directly (use an opacity overlay instead).

### Stagger intervals
| Context | Interval |
|---|---|
| Dense lists, stat rows | 0.05s |
| Card grids, image grids | 0.06–0.07s |
| Large typographic elements | 0.08–0.09s |

### y-offset guide
| Context | y |
|---|---|
| Hero / page entrance | 40–60px |
| Section block entrance | 20–28px |
| Stagger list item | 12–18px |
| Inline caption / label | 8–12px |

---

## RTL and direction

Rules: `.claude/rules/i18n.md`, `.claude/rules/design-system.md`

The site renders in both LTR (English) and RTL (Arabic). Every layout decision must work in both directions without conditional logic.

- **Always logical properties:** `ms-*` / `me-*`, `ps-*` / `pe-*`, `start-*` / `end-*`, `border-s-*` / `border-e-*`, `rounded-s-*` / `rounded-e-*`, `text-start` / `text-end`.
- **Arrow and chevron icons:** add `rtl:rotate-180` class — never duplicate with `isArabic ?`.
- **No `isArabic ?` ternaries for layout or text.** If it's a layout concern, it's a CSS concern. If it's a text concern, it's an i18n concern.
- Arabic line-heights are automatically bumped ~+15% (display) and ~+10% (body) via `:lang(ar)` in `globals.css`.
- Run `/rtl-check` before every PR to catch physical direction utilities that slipped in.

---

## What makes a new component acceptable

A new component is acceptable when:
1. No existing block serves the content well (not "I want a variation" — "the existing component deforms the content")
2. The proposed component speaks this visual language (restraint, token-only, RTL-aware, animated)
3. It is immediately registered in `PATTERN-LEDGER.md` with a rationale, supersession flag if it improves on something, and a link to its file

New components are encouraged when content genuinely needs them. The site is not a cage — it is a language.
