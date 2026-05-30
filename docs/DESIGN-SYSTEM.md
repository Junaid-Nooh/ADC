# Design System — ADC (ADCCI Website Redesign)

This is the **canonical guide** to the ADC design system. It points you at the right layer for any UI you're building and the rules that hold across every layer.

The companion docs in `docs/design-system/` go deeper on individual concerns:

- **`tokens.md`** — every token (color, type, spacing, radius, blur, shadow, motion, gradient) with Figma source values and Latin/Arabic notes.
- **`components.md`** — recipe-style spec for each component (nav, hero, cards, footer, etc.).
- **`bilingual.md`** — RTL/LTR mirroring rules; logical properties; icon flipping; asymmetric radius mirror; line-height bumps for Arabic.
- **`responsive/breakpoints.md`** — 4 tiers (mobile, tablet, desktop, wide); page margin scale; type ramp shifts.
- **`responsive/grid.md`** — column counts and gutters per tier.
- **`blocks.md`** — block catalogue (named compositions: PageHero, FAQSection, ProgrammeStrip, …).
- **`templates.md`** — page template catalogue (Detail, Listing, Hub, Form, Content).
- **`page-generation-cookbook.md`** — worked walkthrough from a wireframe to a finished Next.js page.

---

## Source-of-truth hierarchy

When the wireframes, the Figma file, and the existing built code disagree:

**Figma > wireframes > arbitrateAD page (or any other live page).**

- **Figma** is canonical for visual decisions: token values (colors, type sizes), component appearance, spacing precedent, glass/blur values.
- **Wireframes** (in `docs/wireframes/`) are canonical for layout, page structure, and content order. Where wireframes contradict Figma on layout, wireframes win.
- **Live pages** (arbitrateAD, etc.) are reference implementations — useful examples, **never** authoritative on tokens or patterns.

---

## Five-layer architecture

```
Layer 5  Page templates   DetailPage, ListingPage, HubPage, FormPage, ContentPage
Layer 4  Blocks           PageHero, SectionHeader, StatsBar, CTABanner, FAQSection,
                          NewsletterBlock, LogoMarquee, CardGrid, SearchAndFilters,
                          CalendarGrid, StickySubNav, LeadershipGrid,
                          VisionMissionPanel, ProgrammeStrip
Layer 3  Components       Button, Card (variants), Badge, Input, Textarea, Select,
                          FieldLabel, FieldError, Accordion, Tabs, Carousel,
                          Breadcrumb, Pill, IconArrow, ImagePlaceholder
Layer 2  Primitives       Container, Section, Stack, Grid, Spacer
Layer 1  Tokens           color, type, spacing, radius, blur, shadow, motion, gradient
```

Lower layers never import higher layers. Each layer is **token-aware** and **RTL-correct** by construction.

When building a page, reach for the **highest** layer that fits:

1. Does a **template** match the page type? → use it (`DetailPageTemplate` for affiliate detail, `ListingPageTemplate` for events, etc.).
2. Does a **block** match the section? → drop it in.
3. Does a **component** cover what the section needs? → compose primitives + components.
4. Drop to **primitives + tokens** only when no block/component fits.

If you find yourself reaching for raw Tailwind utilities a lot, your work probably belongs as a new block — propose it.

---

## Where each layer lives

| Layer | Path |
|---|---|
| Tokens | `frontend/app/globals.css` (`@theme {…}`, `@utility …`, `@keyframes …`) |
| Primitives | `frontend/components/primitives/` (`Container`, `Section`, `Stack`, `Grid`, `Spacer`) |
| Components | `frontend/components/` and `frontend/components/form/` |
| Blocks | `frontend/components/blocks/` |
| Templates | `frontend/components/templates/` |
| Showcase | `frontend/app/[locale]/design-system/` (dev-only — 404 in production) |

---

## The non-negotiable rules

1. **No hardcoded user-visible strings.** Always `t('key')`. Both EN and AR keys created at the same time.
2. **No hardcoded colors.** No `#0082F0`, no `rgba(...)`, no `text-emerald-500`. Use semantic tokens (`bg-brand`, `text-foreground-muted`, `border-divider`, `bg-glass-72`, etc.).
3. **No hardcoded type sizes.** Use type utilities (`text-display-0`, `text-display-1`, `text-body-md`, `text-ui-sm`, `text-badge`). Arabic line-height bump is automatic via `:lang(ar)`.
4. **No physical direction classes.** Always `ms-*` / `me-*` / `ps-*` / `pe-*` / `start-*` / `end-*` / `text-start` / `text-end` / `border-s-*` / `border-e-*` / `rounded-s-*` / `rounded-e-*`. RTL is not optional.
5. **No inline `style={{}}` for anything a token covers.** Acceptable inline styles: dynamic pixel heights for masonry; animation `animationDelay` overrides; sub-pixel gradient backgrounds. Everything else → token.
6. **No `<style>` blocks for keyframes.** Animations are tokens (`animate-scan-h`, `animate-marquee`, …); keyframes live once, in `globals.css`.
7. **One-off components are a smell.** Three similar components → propose a generalized `Tabs`, `Card`, or block.
8. **8-point grid for all layout spacing.** Every `gap-*`, section-level `mb-*`, and `p-*` on a container must be a multiple of 8px — i.e. an even Tailwind step: `gap-4` (16px), `gap-6` (24px), `gap-8` (32px), `gap-10` (40px), `gap-12` (48px), `gap-16` (64px), `gap-20` (80px), `gap-24` (96px). Odd steps (`gap-5`, `mb-3`, `gap-7`) are off-grid and forbidden for structural spacing. Component-internal padding (button, badge, pill) may use 4pt sub-grid values (`py-2.5`, `px-5`, etc.).

The `/ds-check`, `/rtl-check`, and `/i18n-check` skills enforce these rules.

---

## Working with the showcase route

In dev, browse to `/design-system` (e.g. `http://localhost:3000/en/design-system`) for live demos of every token, primitive, component, block, and template. The header has a locale toggle so you can flip between LTR and RTL in one click.

Use the showcase as:

- **A visual reference** — the source of truth for what a component looks like.
- **An API reference** — props are demonstrated in code so the showcase file is also documentation.
- **An RTL test** — every variant must render correctly with the locale flipped.

The route is gated by `process.env.NODE_ENV` — it returns 404 in production.

---

## Adding a new component or block

1. Read this doc, `docs/design-system/components.md`, and the matching wireframe(s).
2. **Check if it already exists.** Browse `/design-system` first.
3. Decide the right layer (component vs. block vs. template). When in doubt: smaller is better; you can always wrap it later.
4. Build it with tokens + primitives. No hardcoded colors / type sizes / direction classes.
5. Add a demo to the showcase (`/design-system/components` or `/design-system/blocks`).
6. Document its API in the JSDoc above the component, and in `components.md` / `blocks.md` if it's broadly reusable.
7. Run `npm run lint && npx tsc --noEmit`.

---

## Page generation — the goal

The system is built so that a page can go from wireframe → finished Next.js page in roughly this loop:

1. Identify the page type (Detail / Listing / Hub / Form / Content).
2. Pick the matching template.
3. Slot blocks into the template that match the wireframe's sections.
4. Fill in content from the content doc / Strapi.
5. Add translations to `messages/en.json` + `messages/ar.json`.
6. Render in both locales, scan for bugs at `/design-system` if anything looks off.

When this loop stops working — when a wireframe contains a section no block covers — that's the signal to add a new block, not to drop to ad-hoc JSX in the page file.

The worked example for "Detail" page type is `frontend/app/[locale]/network/arbitratead/page.tsx`.

---

## Typography ramp — full table

All sizes in rem (16px root). Line-heights are unitless ratios. Arabic ratios are ~10–15% higher and applied automatically via `:lang(ar)` in `globals.css`. Display tokens carry negative letter-spacing; `text-badge` carries slight positive tracking — both applied via `@utility` blocks in `globals.css`.

| Token | rem | px equiv | LH ratio | AR LH | Weight | Tracking | Use |
|---|---|---|---|---|---|---|---|
| `text-display-jumbo` | 3.5rem | 56px | 1.0 | 1.15 | 700 | -0.02em | Decorative numerals (process steps, rankings) |
| `text-display-0` | 2.5rem | 40px | 1.1 | 1.25 | 500 | -0.015em | Major section `<h2>` headings |
| `text-display-1` | 1.875rem | 30px | 1.2 | 1.35 | 500 | -0.01em | Secondary section titles, card group headings |
| `text-display-2` | 1.625rem | 26px | 1.3 | 1.45 | 500 | -0.005em | Sub-section headings |
| `text-display-3` | 1.375rem | 22px | 1.35 | 1.5 | 400 | 0 | Card titles, tab labels |
| `text-heading-1` | 1.25rem | 20px | 1.4 | 1.55 | 600 | 0 | Small headings, card names |
| `text-body-lg` | 1.125rem | 18px | 1.6 | 1.75 | 300 | 0 | Lead body copy, hero descriptions |
| `text-body-md` | 1rem | 16px | 1.55 | 1.70 | 400 | 0 | Standard body paragraphs |
| `text-body-sm` | 0.875rem | 14px | 1.5 | 1.65 | 400 | 0 | Secondary copy, captions |
| `text-ui-md` | 0.75rem | 12px | 1.35 | 1.5 | 400 | 0 | UI labels, eyebrows |
| `text-ui-sm` | 0.6875rem | 11px | 1.3 | 1.45 | 400 | 0 | Eyebrow labels, fine print |
| `text-badge` | 0.6875rem | 11px | 1.3 | 1.3 | 500 | +0.02em | Badges, chips |

**Rule of thumb:** major `<h2>` section headings → `text-display-0`. Only drop to `text-display-1` for sub-section titles or where the section has low visual weight.

---

## Background-image utilities

Component-specific background images must NOT use inline `style={{ background: "..." }}`. Register them as `@utility` classes in `globals.css` instead:

| Utility | Image | Component |
|---|---|---|
| `vm-bg` | `/images/arbitrateAD/background.png` | VisionMissionTab |
| `ks-bg` | `/images/arbitrateAD/why-arbitrate-bg.png` | KeyStrengthsTab |

When adding a new component with a baked-in background image, add a named utility following this pattern.

---

## Patterns for affiliate detail pages

The following rules apply to all affiliate pages (arbitrateAD, SKEA, ADYBC, ADBWC, EFA, ADSM, ADFBC):

| Pattern | Wrong | Right |
|---|---|---|
| Hero CTAs over dark images | raw `<button>` | `<Button variant="outline-light">` |
| Hero CTAs on white bg | raw `<button>` | `<Button variant="outline-dark">` |
| Section h2 | `text-display-1` (30px) | `text-display-0` (40px) |
| Decorative numerals | `text-[56px]` | `text-display-jumbo` |
| Body copy | `type-body-light` (ghost) | `text-body-lg font-light text-foreground-muted` |
| Stats | hand-rolled rows | `<StatsBar variant="brand" stats={[…]}/>` |
| Leadership | raw markup | `<LeadershipGrid groups={[…]}/>` wrapped in `bg-scrim-5` |
| Tag pills | raw `<span>` | `<Badge variant="default" className="rounded-pill">` |
| Images | `<img>` | `<Image>` — hero bg gets `fill priority`; below-fold gets `width`/`height` |
| Breadcrumb | absent | required — `Home / Our Network / [Name]` with `light` variant inside hero |
| Arrow icons | `↗` `→` `←` unicode | `<IconArrow direction="end/start">` — already RTL-aware |
| Arrow in i18n values | `"Label →"` in JSON | `"Label"` in JSON + `<IconArrow>` in JSX |
| 2-col layout gap | `gap-10` (40px) | `gap-20` (80px) for luxury two-column splits |
| Section separators | `border-b` on every section | alternating `bg-scrim-5` on leadership + vision sections; drop `border-b` from those |
| Inline `style={{ background }}` | on component sections | `@utility` class in `globals.css` |
