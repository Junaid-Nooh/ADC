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
