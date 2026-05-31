# Component Catalog — ADChamber Website Redesign

Extracted from Figma pages: Home (`1:2`) and About Us (`68:820`).

Token references → `tokens.md`. RTL rules → `bilingual.md`.

---

## Navigation Bar

**Page:** Home, About Us (global)

- Sticky top bar, full-width
- Height: ~27px CSS (55px raw)
- Background: `overlay-black-40` + `blur-subtle` glass
- Left: Chamber wordmark/logo (72px raw → 36px CSS)
- Right: "Become a Member" CTA button + "Menu" hamburger
- Button style: `radius-btn`, `blur-subtle` backdrop, `overlay-white-35` fill

---

## Hero / Landing Section

**Page:** Home

- Full-bleed background image (viewport height)
- `gradient-deep-blue-radial` decorative overlay
- `overlay-black-40` scrim for legibility
- Headline: `text-display-1`, white, left-aligned
- Two-button CTA pair:
  - Primary: solid fill, `radius-btn`
  - Ghost: `overlay-white-35` fill + `blur-subtle` backdrop, `radius-btn`
- Content left-aligned at `space-page-margin`

---

## Page Hero (Inner pages)

**Page:** About Us

- Full-bleed background image
- `overlay-black-40` scrim
- Section label text (small, uppercase, `color-gray-400`)
- Headline: `text-display-1` or `text-display-2`, white
- No CTA buttons — heading only

---

## Section Header Pattern

**Repeated across:** All sections on both pages

- Consistent `space-page-margin` left indent
- Structure (top to bottom):
  1. Section label — `text-badge` or `text-ui-sm`, `color-gray-400`, optional uppercase
  2. Heading — `text-display-2` or `text-display-3`, `color-black`
  3. Sub-copy (optional) — `text-body-lg`, `300 Light`, `color-gray-600`

---

## Service Card

**Page:** Home — "Services tailored to you" section

- Portrait orientation, image-top
- `radius-card` (4px) corners
- Tag badge (top-left of image): event/category label, `blur-badge`, `overlay-white-60` fill
- Content area below image: Title (`text-body-lg`, Medium), short description (`text-body-md`, Light)
- Hover: subtle lift (to be defined in motion spec)

---

## Event Card

**Page:** Home — "What's On" section

- Tall portrait card (image-dominant)
- Raw height ~737px → ~369px CSS
- Background: full-bleed event photography
- `overlay-black-40` lower scrim
- Top-left: category badge (Conference / Workshop / Network) — `blur-badge`, `radius-pill`
- Bottom overlay (on image):
  - Date: `text-ui-sm`, white
  - Title: `text-body-lg` or `text-heading-1`, white, Medium
  - Location: `text-ui-sm`, `overlay-white-60`
- Corner radius: `radius-card`

---

## Story Card (Impact Stories)

**Page:** Home — "Impact Stories" section

- Horizontal layout (image left : text right) or stacked mobile variant
- Image: `radius-card`, square crop
- Category label: `text-badge`, `color-blue-accent`, uppercase
- Pull-quote headline: `text-display-3`, `color-black`, Medium/Semibold
- Three stories:
  - "From idea to AED 500K revenue in 18 months" — Young Entrepreneur
  - "Three generations, one vision: Al Fahim Group's next chapter" — Family Business
  - "Seoul delegation delivers — 14 SMEs sign AED 120M partnerships" — Trade Mission

---

## Support Pillar Card

**Page:** Home — "Supporting your next stage of growth" section

- 6-up grid
- Glass card: `overlay-white-72` fill + `blur-overlay` backdrop
- Icon (top) + Label below: `text-heading-1`, `color-black`
- `radius-card` corners
- Six pillars: Advocacy, Insights, One Hub, Market Expansion, Membership, Innovate and Grow

---

## Chairman / Feature Quote Section

**Page:** About Us

- Large pull-quote body text: `text-display-3`, Light
- Chairman name + title below: `text-body-lg`, Medium
- Profile image: `radius-card`, portrait crop
- Background: `color-white` or subtle `color-gray-100`

---

## History / Timeline Section

**Page:** About Us

- Two large photography panels side by side
- Section header: "Our Journey" / "Serving the Business Community Since 1969"
- Images: `radius-card`, landscape crop
- Background: `color-blue-primary` or deep blue — creates strong section contrast

---

## Board Member Card

**Page:** About Us — Leadership section

Portrait card, two variants:

**Chairman variant (large):**
- Portrait image ~211px CSS wide
- Role title: `text-ui-sm`, `color-gray-400`, uppercase
- Name: `text-body-lg`, `color-black`, Medium
- Background: `color-white`

**Board Member variant (standard):**
- Same structure, slightly smaller
- Used 8+ times across the board grid

---

## Affiliates Strip

**Page:** Home + About Us

- Full-width horizontal logo rail
- Section heading: `text-display-3`
- Logos in `radius-pill` (16–17px) containers
- `gradient-fade-h` applied at both horizontal edges as carousel fade
- `overlay-gray-35` or `overlay-white-35` logo container backgrounds

---

## Asymmetric Feature Card

**Page:** Home — general card usage

Signature visual motif using non-standard corner radii:

- `radius-asymmetric-bl` (`4px 4px 4px 20px`) — bottom-left rounded flare
- `radius-asymmetric-br` (`4px 4px 18px 4px`) — bottom-right blur variant
- Paired with `blur-badge` or `blur-section` backdrop
- Use sparingly — hero card moments only, not standard grids

---

## Newsletter Block

**Page:** Home + About Us footer area

- Dark or image background
- Headline: `text-display-2`, white — "Your Growth Starts Here"
- Email input field + "Subscribe" button (inline row)
- Button: `radius-btn`, `color-blue-primary` fill
- `space-page-margin` padding on both sides

---

## Footer

**Page:** Home + About Us (global)

- Full-width, dark background (`color-black` or near-black)
- Five navigation column groups:
  - Explore (Vision & Mission, Leadership, Partners & Affiliates, Careers)
  - Grow Your Business
  - What's On
  - Services
  - Find Business / Get in Touch
- Column labels: `text-ui-md`, white, Medium
- Links: `text-body-sm`, `color-gray-400`
- Legal row (bottom): Privacy Policy · Terms & Conditions · FAQs — `text-ui-sm`, `color-gray-400`
- Social icons row

---

## Button (updated 2026-05-30)

`frontend/components/Button.tsx`

| Variant | Classes | Use |
|---|---|---|
| `outline-dark` | `border border-foreground/20 text-foreground hover:bg-scrim-5` | Default; cards, light backgrounds |
| `outline-light` | `border border-surface/40 text-surface hover:bg-surface/10 backdrop-blur-subtle` | Over dark/photo backgrounds only |
| `brand` | `bg-brand text-surface hover:bg-brand-accent` | Primary CTA |
| `solid-dark` | `bg-foreground text-surface hover:bg-foreground/80` | High-contrast CTA |
| `solid-light` | `bg-surface text-foreground hover:bg-scrim-10` | On dark surfaces |

**Key behaviour:** Base display is `flex` (block-level) — not `inline-flex`. This means:
- In a `flex-col` parent: button naturally fills full width (`align-items: stretch`)
- Add `w-full` explicitly when full-width is required (e.g. affiliate hero card CTA)
- In `flex-row` parents: sized to content by flex algorithm — no change from before

**Radius:** `rounded-btn` = 8px (Figma spec). All variants share this.

---

## Affiliate Hero Glass Panel

Used on every affiliate detail page (`/network/arbitratead`, `/network/skea`, etc.) as the identity card overlaid on the full-bleed hero photo.

**Canonical classes:**
```
backdrop-blur-heavy bg-glass-35 rounded-card p-8
w-full max-w-md min-h-[560px] shrink-0
flex flex-col justify-between
```

**Rules:**
- No border — removed per Figma (node 289-2)
- `bg-glass-35` = rgba(255,255,255,0.35) — do not increase opacity; that was the original audit violation
- `backdrop-blur-heavy` = 51px blur — always paired with glass-35 on this panel
- Internal layout: logo `<div>` at top, content `<div className="flex flex-col gap-6">` at bottom, `justify-between` creates the breathing gap
- CTA: `<Button variant="outline-dark" size="lg" className="w-full">`
- Wrapper: `<div className="relative z-20 page-x py-24">` — `py-24` offsets the transparent navbar

**Hero section wrapper:**
```
relative min-h-screen flex flex-col justify-center overflow-hidden
```
`overflow-hidden` prevents the animated scan lines from causing horizontal scroll.

---

## Crosshair + Star Motif

Decorative element used on affiliate hero sections. Two animated brand-blue scan beams cross at a fixed intersection; a glass-white static track and an astroid star shape complete the visual.

**Asset:** `/public/svg/arbAD-star-motif.svg` — 4-pointed astroid, white stroke 36% opacity, rendered at `width={40} height={40}` CSS px.

**Pattern (render in this order inside the hero section):**

```tsx
{/* Animated beam — horizontal (full width, clips via overflow-hidden) */}
<div className="absolute inset-x-0 top-1/2 h-0.5 z-20 pointer-events-none overflow-hidden">
  <div className="absolute top-0 h-full w-[180px] animate-scan-h"
    style={{ background: 'linear-gradient(to right, transparent, var(--color-brand) 50%, transparent)' }} />
</div>
{/* Static track — left of star */}
<div className="absolute top-1/2 start-0 h-0.5 z-20 pointer-events-none bg-white/15"
  style={{ insetInlineEnd: 'calc(15% + 20px)' }} />
{/* Static track — right of star */}
<div className="absolute top-1/2 end-0 h-0.5 z-20 pointer-events-none bg-white/15"
  style={{ insetInlineStart: 'calc(85% + 20px)' }} />

{/* Animated beam — vertical (full height, clips via overflow-hidden) */}
<div className="absolute inset-y-0 end-[15%] w-0.5 z-20 pointer-events-none overflow-hidden">
  <div className="absolute start-0 w-full h-[180px] animate-scan-v"
    style={{ background: 'linear-gradient(to bottom, transparent, var(--color-brand) 50%, transparent)' }} />
</div>
{/* Static track — above star */}
<div className="absolute end-[15%] top-0 w-0.5 z-20 pointer-events-none bg-white/15"
  style={{ insetBlockEnd: 'calc(50% + 20px)' }} />
{/* Static track — below star */}
<div className="absolute end-[15%] bottom-0 w-0.5 z-20 pointer-events-none bg-white/15"
  style={{ insetBlockStart: 'calc(50% + 20px)' }} />

{/* Star at intersection */}
<div className="absolute z-21 pointer-events-none"
  style={{ insetBlockStart: 'calc(50% - 20px)', insetInlineEnd: 'calc(15% - 20px)' }}
  aria-hidden="true">
  <Image src="/svg/arbAD-star-motif.svg" alt="" width={40} height={40} aria-hidden="true" />
</div>
```

**Why split tracks instead of one line through the star:** The star's 4 tips land exactly on the line axes. Splitting the static track at ±20px from the intersection creates a clean visual flow from line → star curve → line, matching the Figma treatment.

**Crosshair position:** vertical line at `end-[15%]`, horizontal at `top-1/2`. Adjust the `15%` and `50%` anchors if the page layout differs, but keep the ±20px gap math consistent with the star's 40px render size.

**RTL:** All positioning uses logical properties (`insetInlineEnd`, `insetInlineStart`, `insetBlockStart`, `insetBlockEnd`, `start-0`, `end-0`, `end-[15%]`). The motif mirrors automatically.
