# ADCCI Wireframe Rules & Layout Patterns
> Extracted from Figma designed pages: Home (`node 1-2`) and About (`node 68-820`)
> Use this doc when building wireframes for any page in the sitemap.
> Visual design (colour, typography, imagery) is NOT covered here — this is structure and layout only.

---

## 1. Global Layout Rules

| Rule | Detail |
|---|---|
| **Canvas width** | 2560px design canvas = ~1280px effective width. Wireframes should target 1280–1440px wide. |
| **Side margins** | ~120px on each side. Content never runs edge-to-edge except on intentional full-bleed sections. |
| **Section rhythm** | Sections alternate between full-bleed (edge-to-edge) and contained (with margins). Never two full-bleeds back to back without a contained section in between. |
| **Sticky nav** | Minimal. A compact pill/bar — not a full-width top band. Positioned top-right. Contains logo (top-left, separate) + one CTA button + menu toggle. |
| **No centred hero text** | Hero text is anchored to the **bottom-left** of the hero frame, not vertically centred. |

---

## 2. Section Types & When to Use Them

### A. Full-Bleed Hero
- Fills the entire viewport width and height (or close to it)
- Background: full-width image (photo or illustration)
- Text block sits **bottom-left**, not centred
- Used on: every top-of-page entry point (Home, About, any major section landing)
- One optional CTA button below the text

### B. 2-Column Content Split
- Left: large image or visual (roughly 55–60% width)
- Right: text content — heading, body, CTA link
- OR flipped: text left, image right (alternates by page)
- Used for: Chairman section, About intro, feature spotlights
- Images use `border-radius: 8px`

### C. Tab / Switch Section
- A section with multiple content states toggled by a horizontal tab bar
- Tabs sit above or to the left of the content panel
- Active tab shows a full panel (image + description); inactive tabs are text-only labels
- Used for: multi-programme showcases (e.g. "How We Support You"), feature categories
- Do NOT use a card grid when content has 5+ items of equal importance — use tabs instead

### D. 4-Column Card Grid
- Cards equal-width, 4 across
- Each card: image top, category tag overlay (badge on image), title, meta text, arrow link
- Image takes ~70% of card height
- Used for: events, news articles, services listing
- Cards are separated by a subtle vertical divider line (not a gap/gutter)

### E. 3-Column Card Grid
- Used for: person/team cards (board members, leadership), testimonials, partner profiles
- Person cards: photo fills top of card, name + role + link at bottom
- Cards have a light frosted/glass background, not a solid fill
- `border-radius: 8px`

### F. Editorial Mixed Grid (Stories / Case Studies)
- NOT a uniform grid. One large card (wider, ~60% width) + two or three smaller cards alongside
- Used for: impact stories, news highlights, featured publications
- Large card dominates visually; small cards are secondary

### G. Full-Bleed Image with Overlay Panel
- Full-width background image
- A frosted/semi-transparent panel sits on top (left or right side), containing the text
- Panel is NOT full-width — it covers roughly 30–40% of the section width
- Used for: Vision/Mission statement, key quotes, immersive feature moments
- One of the most distinctive layout patterns in this design system

### H. Logo Marquee Strip
- A horizontal scrolling (or fading-edge) strip of logos
- White fade gradient on left and right edges to suggest infinite scroll
- Used for: affiliates, partners, member logos
- NOT a static grid of logos

### I. Stats Bar
- Full-width dark or coloured band
- 3–4 large numbers with labels, divided by vertical rules
- No other content — stats only
- Used once per page (if at all)

### J. Footer
- Full-width coloured block (strong brand colour — not dark grey/black)
- Left side: newsletter / CTA headline + input field
- Right side: two columns of navigation links
- Bottom row: legal links (privacy, terms)
- The footer is a brand statement, not a utility bar

---

## 3. Navigation Pattern

```
[ADCCI Logo]                    [compact nav pill: CTA button | Menu ≡]
```

- Logo is standalone, top-left
- Nav pill is top-right, small and contained
- No full horizontal menu bar visible by default (menu expands on click)
- On inner pages: add a **breadcrumb** below the navbar (not inside it)
- On pages with multiple sub-sections: add an **in-page anchor nav** below the breadcrumb, sticky below navbar

---

## 4. Component Decisions

### Buttons
- Primary action: ghost/outline style — thin border, no background fill
- Secondary or inline link: text + arrow icon (`→`), no border
- Never use heavy filled buttons as the primary style (that's the nav CTA only)
- Button sizing: comfortable padding, text is the primary affordance

### Cards
- Always `border-radius: 8px`
- Image-first layout (image at top, text below)
- Category/type badge overlaid on image (bottom-left of image, frosted background)
- Arrow icon (`→`) as the interaction affordance at bottom of card
- Thin separator lines between cards in a row — not white-space gaps

### Image Placeholders (in wireframes)
- Use the hatched diagonal pattern (our standard)
- Label the content type inside: "Hero Image", "Chairman Portrait", "Event Photo", etc.
- Always apply `border-radius: 8px` to match card convention

### Section Headers
- **Left-aligned**, not centred — except on standalone centred CTA banners
- Small label above heading (e.g. "About ADCCI", "Services") — all caps, small size
- Heading on next line, large
- Body copy below, max ~480–560px wide even in full-width sections

### Frosted / Overlay Panels
- When text sits over an image, always use a panel with a semi-transparent background
- Panel covers partial width only — not a full overlay across the image
- This is a deliberate layout choice, not a fallback

---

## 5. Page Structure Templates

### Home Page — Section Order
1. Full-Bleed Hero (text bottom-left, one CTA)
2. About / Intro split (2-col: image left, text right)
3. Services (4-col card grid, horizontal scroll)
4. Tab Section — "How We Support You" (5–6 programme tabs)
5. What's On / Events (4-col card grid with category badges)
6. Impact Stories (editorial mixed grid)
7. Stats Bar (dark band)
8. Affiliates Logo Marquee
9. Footer (coloured full-bleed)

### About Page — Section Order
1. Full-Bleed Hero
2. Chairman Quote (2-col: text left, portrait right)
3. Vision Statement (full-bleed image + frosted overlay panel)
4. Our History (full-bleed + side-by-side editorial images)
5. Board / Leadership (3-col person card grid, with tab to switch between Board and Executive)
6. Affiliates Logo Marquee
7. Footer (coloured full-bleed)

### Affiliates Hub — Section Order (inferred from pattern)
1. Full-Bleed Hero
2. Anchor Nav Tiles (sticky, 7 tiles — one per affiliate)
3. Affiliate Feature sections × 7 (alternating: 2-col image-left / image-right)
4. CTA Banner
5. Footer

---

## 6. Layout Anti-Patterns (Do NOT do these)

- ❌ Full-width sticky nav bar with all menu items visible
- ❌ Centred hero text blocks
- ❌ 2-column grids for card sets (use 3 or 4)
- ❌ Dark background sections in the middle of a page (only footer gets a strong colour)
- ❌ CTA banners with dark/black backgrounds mid-page
- ❌ Uniform card grids for editorial content (use mixed grid)
- ❌ Static logo grid for partners (use marquee strip with fades)
- ❌ Full overlay on image (panel must be partial-width)
- ❌ Centred section headings in content sections (left-align unless it's a standalone CTA)
- ❌ FAQ sections on top-level pages (FAQ is its own page)
- ❌ Contact section blocks mid-page on content pages

---

## 7. Structural Vocabulary (Quick Reference)

| Pattern Name | When to Use |
|---|---|
| Full-Bleed Hero | Every page entry point |
| 2-Col Split | Feature spotlight, chairman, about |
| Tab Section | 5+ items of equal weight |
| 4-Col Card Grid | Events, services, news |
| 3-Col Card Grid | People, testimonials, partners |
| Mixed Editorial Grid | Stories, case studies, features |
| Full-Bleed + Overlay Panel | Vision, mission, key quotes |
| Logo Marquee | Affiliates, partners |
| Stats Bar | Key numbers (once per page max) |
| Anchor Nav | Long single-page sections (affiliates hub, services) |
| Footer | Every page, full-bleed colour block |
