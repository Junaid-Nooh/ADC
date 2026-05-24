# Responsive Refactor Spec — ADChamber Website Redesign

Section-by-section responsive brief for the **Home** page (9 sections) and **About Us** page (7 sections).

This document is the brief for the designer when authoring responsive Figma frames. Implementation teams read this alongside `breakpoints.md` and `grid.md`.

**Convention:** All layouts described from LTR perspective. RTL mirrors apply per `bilingual.md` — stated explicitly only where mirroring is non-obvious.

---

## Home Page — 9 sections

### H1. Navigation Bar

**Desktop / Wide (1024px+)**
- Sticky, full-bleed glass bar (~27px tall).
- Left: Chamber wordmark/logo.
- Right: "Become a Member" CTA button + "Menu" hamburger.
- Background: `overlay-black-40` + `blur-subtle`.

**Tablet (768–1023px)**
- Same layout as desktop — logo left, CTA + hamburger right.
- CTA button may truncate label to icon-only if space is tight — designer to verify.

**Mobile (0–767px)**
- Logo left, hamburger-only right (remove CTA button from bar — surface it inside the off-canvas menu).
- Bar height reduces to ~44px touch target minimum.
- Off-canvas drawer slides in from inline-end edge; covers full viewport width on mobile, max 360px on tablet.

**RTL:** Logo moves to inline-end (right in LTR → left in RTL). Hamburger moves to inline-start. Drawer slides from inline-start. No icon flips needed for the logo.

---

### H2. Hero / Landing Section

**Desktop / Wide**
- Full viewport height (`100svh`), full-bleed background image.
- Content left-aligned at `--page-margin` (60px), vertically centred.
- Headline: `text-display-1` (30px), white.
- Two-button CTA pair below headline, horizontal row.
- `gradient-deep-blue-radial` + `overlay-black-40` overlays.

**Tablet**
- Same full-height treatment.
- Headline scales to `text-display-1` at 26px (tablet type scale from `breakpoints.md`).
- CTA pair remains horizontal row.
- Page margin: 40px.

**Mobile**
- Full-height retained (keeps drama).
- Headline: 22px, allow 2–3 lines with increased line-height.
- CTA pair stacks vertically (column), full-width buttons.
- Page margin: 20px.
- Ensure `overlay-black-40` scrim is opaque enough — mobile viewport shows more sky/less subject on landscape crops. Consider a dedicated mobile crop.

**Signature effects:** `gradient-deep-blue-radial` and `blur-subtle` on buttons remain at all breakpoints. Simplify only if rendering performance is poor on low-end devices (test on Android mid-range).

**RTL:** Headline and CTA switch from `text-align: start` (auto via logical). Image focal point may need a right-aligned crop for hero photography — flag to photographer.

---

### H3. Services Section ("Services tailored to you")

**Desktop / Wide**
- Section header (label + heading + sub-copy) at `--page-margin`.
- 3-column card grid below.
- Service cards: portrait, image-top, `radius-card`.

**Tablet**
- Section header unchanged.
- 2-column card grid (each card: 4 of 8 columns).
- Third card either goes full-width below, or wraps to a new row depending on card count — designer to decide.

**Mobile**
- Section header: heading max 2 lines, sub-copy optional (can be truncated with "Read more" if too long for narrow viewport).
- 1-column card stack.
- Cards go full-width.

**Signature effects:** Tag badge on card image (glass, `blur-badge`) — retain at all breakpoints. Reduce badge font size only if legibility tested.

---

### H4. What's On / Events Section

**Desktop / Wide**
- Section header above.
- 3-column tall event card grid.
- Event cards: portrait-dominant, ~369px tall.

**Tablet**
- 2-column grid.
- Cards maintain height ratio (keep portrait feel, do not squash).

**Mobile**
- Horizontal scroll rail (single row, cards ~280px wide, ~60–70% viewport width each).
- Touch-scroll, hidden scrollbar.
- Peek of second card visible to communicate scrollability.
- Alternatively: 1-column full-width stack if horizontal rail conflicts with category browsing UX — designer to decide.

**Signature effects:** Category badge (`blur-badge`, `radius-pill`) and text overlay retain at all sizes. Bottom scrim may need to deepen on mobile to ensure white text legibility at smaller font sizes.

---

### H5. Impact Stories Section

**Desktop / Wide**
- Section header.
- Each story: full-width horizontal card — image left (~40% width), text right (~60% width).
- Three stories stacked vertically.
- Image: square crop, `radius-card`.

**Tablet**
- Same horizontal layout — image left, text right.
- Image proportion may reduce to 35% to give text more room.

**Mobile**
- Stacked card: image on top (landscape crop, full-width), text block below.
- Three cards scroll vertically.
- Pull-quote headline: 2 line max with `line-clamp-2`, `text-display-3` at 16px.

**RTL:** Image-left / text-right flips to image-right / text-left automatically via flex-row-reverse or logical properties. Verify pull-quote alignment is `text-align: start` (not hardcoded left).

---

### H6. Support Pillars Section ("Supporting your next stage of growth")

**Desktop / Wide**
- Section header.
- 6-column grid of glass pillar cards — all 6 in one row.
- Each card: icon top, label below, `radius-card`, `overlay-white-72` + `blur-overlay`.

**Tablet**
- 3-column grid (2 rows of 3).

**Mobile**
- 2-column grid (3 rows of 2).
- Reduce `blur-overlay` intensity or fall back to solid `overlay-white-72` without blur if performance is a concern on low-end devices.

**Signature effects:** Glass effect (`blur-overlay`, `blur-section`) is a key brand moment — retain on desktop and tablet. Test blur performance on iOS Safari and Android Chrome before committing to mobile blur.

---

### H7. Affiliates Strip

**Desktop / Wide**
- Full-bleed section, full-width horizontal logo rail.
- Section heading left-aligned at `--page-margin`.
- Logo containers: `radius-pill`, `overlay-gray-35` fill.
- `gradient-fade-h` fade at both edges (suggests scrollability / carousel).

**Tablet**
- Same layout. Carousel horizontal scroll if logos overflow.

**Mobile**
- Auto-scrolling carousel (marquee) or manual swipe carousel — designer to decide.
- Single visible row, logos smaller.
- `gradient-fade-h` at edges retained.
- `gradient-fade-h` RTL: reverse gradient direction per `bilingual.md` (`270deg` in RTL).

---

### H8. Newsletter Block

**Desktop / Wide**
- Dark/image background section.
- Headline: `text-display-2`, white, left-aligned.
- Email input + Subscribe button in a single inline row.
- Content at `--page-margin`, max content width ~8 of 12 columns.

**Tablet**
- Same inline input + button row.
- Headline may wrap to 2 lines — confirm with content (headline is "Your Growth Starts Here", should fit on one line at tablet).

**Mobile**
- Headline stacks above input.
- Input field: full-width.
- Subscribe button: full-width below input, or inline if input + button together are ≥ 44px touch height.

---

### H9. Footer

**Desktop / Wide**
- Full-width dark bar.
- 5 navigation column groups, side by side.
- Column labels: `text-ui-md` (10px), white, Medium.
- Links: `text-body-sm` (13px), `color-gray-400`.
- Legal row + social icons at bottom.

**Tablet**
- 2–3 column grid (footer columns wrap into 2–3 per row).
- Legal row and social icons remain in a single row.

**Mobile**
- Footer columns collapse to an accordion (tap column header to expand links) OR stack vertically — designer to choose; accordion is recommended for 5-column footers to avoid extreme scroll.
- Legal links: wrap to multi-line if needed.
- Social icons row: stays horizontal.

**RTL:** Footer columns reverse order horizontally (last column appears first). CSS Flexbox `dir="rtl"` handles this automatically. Social icon order also reverses.

---

---

## About Us Page — 7 sections

### A1. Navigation Bar

Same spec as H1 — global component, same responsive treatment.

---

### A2. Page Hero (Inner-page variant)

**Desktop / Wide**
- Full-bleed background image, viewport height.
- Section label (small, uppercase, `color-gray-400`) above headline.
- Headline: `text-display-1` or `text-display-2`, white.
- No CTA buttons — heading only.
- `overlay-black-40` scrim.

**Tablet**
- Same layout. Headline scales per `breakpoints.md` type scale.

**Mobile**
- Same approach as Home hero but shorter: use `min-height: 60svh` rather than full `100svh` — inner-page heroes have less to communicate.
- Section label + headline, vertically centred.
- Consider a mobile-specific image crop (portrait vs landscape).

---

### A3. Chairman's Message / Feature Quote Section

**Desktop / Wide**
- Left: profile image (~211px wide, portrait, `radius-card`).
- Right: large pull-quote (`text-display-3`, Light) + chairman name + title.
- Horizontal two-column layout (~3 of 12 image : 9 of 12 text).

**Tablet**
- Same horizontal layout; image column narrows (~160px).

**Mobile**
- Image stacks above quote (circular crop or `radius-card` portrait, centred or left-aligned).
- Full-width pull-quote below.
- Quote font reduces to `text-display-3` at 16px; ensure 2–4 line max.

---

### A4. Vision and Mission Section

**Desktop / Wide**
- Standard section with section header pattern.
- Two columns or single wide column depending on content volume (content not yet received — designer to lay out once copy arrives).
- Background: `color-white` or `color-gray-100`.

**Tablet + Mobile**
- Single-column, full-width.
- Section header above body copy.

---

### A5. History / Timeline Section

**Desktop / Wide**
- Two large photography panels side by side.
- Background: `color-blue-primary` or deep blue.
- Section header: "Our Journey" / "Serving the Business Community Since 1969".
- Images: `radius-card`, landscape crop.

**Tablet**
- Two panels side by side maintained — but each panel reduces to ~50% width.
- If panels have caption text, ensure legibility at reduced size.

**Mobile**
- Panels stack vertically (full-width each).
- Strong blue background still used — creates visual contrast with surrounding sections.
- Signature effect: deep blue background is a brand moment — do NOT reduce to white/neutral on mobile.

---

### A6. Leadership / Board Member Cards Section

**Desktop / Wide**
- Chairman card (large variant): prominent at top, ~211px portrait, name, role.
- Board members: 6-up grid (or up to 8+).
- Cards: `radius-card`, white background, portrait image, role (uppercase, `text-ui-sm`, `color-gray-400`), name (`text-body-lg`, Medium).

**Tablet**
- Chairman card: half-width or full-width standalone.
- Board grid: 4-up (4 columns).

**Mobile**
- Chairman card: full-width horizontal (image left, text right) or portrait centred.
- Board grid: 2-up (2 columns).
- Reduce card portrait height if needed — name + role labels must remain legible at 2-up.

---

### A7. Affiliates Strip

Same spec as H7 — shared component, same responsive treatment.

---

---

## Signature-effect simplification rules

Some Figma desktop effects are expensive or complex to implement faithfully on mobile. Apply these rules when implementing:

| Effect | Desktop | Mobile treatment |
|--------|---------|-----------------|
| `blur-overlay` (28–29px) — Pillar cards | Full blur | Test on iOS Safari + Android Chrome. If frame-rate drops, fall back to `overlay-white-72` solid fill, no blur. |
| `blur-heavy` (51px) — Glass overlay panels | Full blur | Remove on mobile. Solid semi-opaque fill instead. |
| `blur-section` (22–23px) — Vision/services | Full blur | Reduce to `blur-subtle` (2px) on mobile if needed. |
| `blur-subtle` (2px) — Nav, hero buttons | Keep | Negligible performance impact. |
| `blur-badge` (8–9px) — Event tags | Keep | Negligible at small size. |
| `gradient-deep-blue-radial` | Keep | Negligible. |
| `shadow-inset` — Pillar press state | Keep | Touch tap states need visual feedback — keep. |
| Asymmetric radii (`radius-asymmetric-*`) | Full | Keep — CSS only, zero performance cost. Ensure RTL mirroring per `bilingual.md`. |

---

## Open questions for designer

1. **Event cards (H4 mobile):** Horizontal scroll rail vs vertical stack? Horizontal rail preserves card height and drama, but vertical stack is more accessible. Recommend horizontal rail with 60% card width showing peek.
2. **Footer (H9 mobile):** Accordion collapse vs full vertical stack? Accordion strongly recommended given 5 column groups.
3. **Image crops:** Hero (H2, A2) and History (A5) sections use photography that may have poor focal points on portrait mobile crops. Budget for 3 crop variants per hero image: desktop (landscape), tablet (landscape/slightly cropped), mobile (portrait or tighter landscape crop).
4. **Affiliates carousel (H7, A7):** Auto-scroll marquee vs user-controlled swipe? Marquee is simpler but may conflict with accessibility (motion sensitivity). Recommend swipe carousel with `prefers-reduced-motion: reduce` pause behaviour.
5. **`text-ui-md` / `text-ui-sm` sizes:** Bumped up in `breakpoints.md` type scale for mobile. Designer to confirm bumped values work visually in nav and footer at mobile size.
