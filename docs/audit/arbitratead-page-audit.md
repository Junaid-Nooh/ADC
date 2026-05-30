# arbitrateAD Page — Full Audit

**Route:** `/[locale]/network/arbitratead`
**Source file:** `frontend/app/[locale]/network/arbitratead/page.tsx`
**Wireframe:** `docs/wireframes/arbitratead.html`
**Figma:** `0kMUsKS9F6YKwpOa5gOa7a` — nodes `246-246` (nav), `289-2` (hero)
**Audited:** 2026-05-30
**Purpose:** Source of truth for this page's outstanding issues. Also serves as the pattern reference when building all subsequent affiliate pages (SKEA, ADYBC, ADBWC, EFA, ADSM, ADFBC).

---

## Scores

| Dimension | Score | Band |
|-----------|-------|------|
| DS-Check (token compliance) | FAIL — 27 violations | 3 FAIL, 1 ADVISORY |
| Audit (technical quality) | 13/20 | Acceptable |
| Critique (UX/Nielsen) | 21/40 | Acceptable — significant rework needed |

---

## Section 1 — Figma vs Build: Visible Divergences

These are the most immediately visible issues — spotted from direct screenshot comparison.

---

### FIG-01 · Navbar: wrong interaction pattern `P1`

**File:** `frontend/components/Navbar.tsx`

**Current build:** Full horizontal pill with all 9 nav items rendered inline (Explore / Grow / Services / What's On / Join / Network / Directory / Contact / FAQs + divider + Became a Member).

**Figma (`node-id=246-246`):** Collapsed — only two elements visible at rest: `"Menu ↓"` button and `"Became a Member"` button, both top-right. Clicking "Menu ↓" opens a dropdown/overlay with the full nav list.

**Why it matters:** The flat horizontal pill crowds the top of every full-bleed hero. The Figma intentionally collapses the nav so the hero image reads edge-to-edge without clutter. The current implementation contradicts this.

**Fix scope:** Navbar component redesign. Affects every page. Ship as a separate PR.

```
Figma:   Logo (top-left)          Menu ↓  |  Became a Member  (top-right)
Current: Logo (top-left)  [Explore Grow Services What's On Join Network Directory Contact FAQs | Became a Member]
```

---

### FIG-02 · Hero card: glassmorphism not rendering `P1`

**File:** `frontend/app/[locale]/network/arbitratead/page.tsx:59`

**Current build:** Card uses `bg-glass-72 backdrop-blur-heavy` (`rgba(255,255,255,0.72)` + `blur(51px)`). In browser the card reads nearly transparent — the frosted white surface is barely visible.

**Figma (`node-id=289-2`):** Card has a clearly opaque frosted-white glass panel. Strong white backing with 40-50px blur — the card surfaces distinctly above the photo, making the text comfortably legible.

**Root cause candidates:**

1. `overflow-hidden` on the parent `<section>` (line 23) can clip the `backdrop-filter` stacking context in certain browsers, making blur render against a transparent compositing surface instead of the image behind it.
2. `arbAD-card-bg.svg` exists in `public/svg/` and was built specifically for this: it uses an SVG `<foreignObject>` with `backdrop-filter: blur(42.95px)` embedded. The page does not use this SVG — it uses plain Tailwind classes instead.

**Fix:** Remove `overflow-hidden` from the hero section, or replace the card background with the `arbAD-card-bg.svg` asset. Test in Chrome and Safari (Safari has known backdrop-filter interaction issues with `overflow-hidden` ancestors).

---

### FIG-03 · Missing star/diamond geometric motif `P2`

**Figma (`node-id=289-2`):** Overlaid on the hero image is a subtle geometric motif — two thin vertical lines and a diamond/rhombus shape with a small circle at the intersection, positioned roughly center-right. Very low opacity (~15-20% white). This is a signature brand ornament visible on hero sections.

**Current build:** Animated scan lines exist (crosshair `animate-scan-h` + `animate-scan-v`), but there is no static geometric motif.

**Current state of assets:** No SVG for this motif exists anywhere in `public/`. No component. Not documented in `docs/DESIGN-SYSTEM.md`.

**Fix:** Once Figma specs are confirmed (stroke weight, exact dimensions, position offsets), create `frontend/components/GeoMotif.tsx` — an inline SVG positioned `absolute` on hero sections with `pointer-events-none aria-hidden z-10`. Use `stroke="currentColor" className="text-surface/20"` so it adapts to both light and dark backgrounds.

**This is a HUMAN TASK until Figma stroke/size specs are confirmed.** Add to `HUMAN-TASKS.md`.

---

## Section 2 — DS-Check Failures

### DS-01 · Ghost class `type-body-light` `P0`

**Lines:** 67, 106, 118, 138

`type-body-light` is not defined in `globals.css`, not defined anywhere in the codebase. Tailwind v4 silently ignores undefined utilities — zero styling is applied. The four body paragraphs in the hero and about sections render with the browser's unstyled fallback.

```tsx
// Currently (broken — zero styling)
<p className="type-body-light">{t('hero.eyebrow')}</p>

// Fix
<p className="text-body-lg font-light text-foreground-muted">{t('hero.eyebrow')}</p>
```

---

### DS-02 · Ghost class `type-heading-md` `P0`

**Lines:** 68, 107

`type-heading-md` doesn't exist. The `<h1>` on line 68 (the hero title) and `<h2>` on line 107 (the about section title) render at the browser's default heading size — not the designed size.

**Note:** The hero `<h1>` needs a discussion — the wireframe used `text-[56px]` for the hero heading, but the token ramp tops out at `text-display-1` (30px). Either:
- Accept `text-display-1` for the hero h1, or
- Add a larger hero token (`--text-hero: 56px`) to `globals.css`

```tsx
// About section h2 fix
<h2 className="text-display-1">{t('about.title')}</h2>

// Hero h1 — pending token decision
<h1 className="text-display-1">{t('hero.title')}</h1>
```

---

### DS-03 · Arbitrary text size `text-[56px]` `P1`

**Line:** 169

Process step numbers use a raw 56px value. The token ramp has no token at this size.

```tsx
// Currently (broken)
<p className="font-bold leading-none mb-5 text-[56px] text-scrim-10">

// Fix: add to globals.css @theme
--text-display-jumbo: 56px;
--text-display-jumbo--line-height: 56px;
--text-display-jumbo--font-weight: 700;

// Then use:
<p className="text-display-jumbo text-scrim-10">
```

**Wireframe note:** The wireframe (section 07) used numbered circles, not large decorative numerals. The large-number style is a deliberate implementation departure — acceptable, but the token must be formalised.

---

### DS-04 · Inline style `fontSize` bypasses token system `P1`

**Line:** 204

```tsx
// Currently (broken)
<p style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}>

// Fix: add to globals.css
@utility text-stats-value {
  font-size: clamp(32px, 4vw, 52px);
  font-weight: 300;
  line-height: 1;
}

// Then use:
<p className="text-stats-value text-foreground">
```

**Note:** This whole stats section should use `<StatsBar variant="brand">` — see DS-06.

---

### DS-05 · Raw `<button>` instead of `<Button>` component `P1`

**Lines:** 69, 140, 321

Three raw buttons duplicate `Button`'s `outline-dark` variant manually. Line 69 additionally uses fixed dimensions `w-50 h-15` (200×60px) — these break in Arabic where translated text may be shorter/longer. `<Button>` uses content-driven padding.

```tsx
// Line 69 — currently (broken sizing)
<button className="text-body-lg w-50 h-15 rounded-btn border border-foreground/20 hover:bg-scrim-5 transition-colors">

// Fix
<Button variant="outline-dark" size="lg">{t('hero.visitCta')}</Button>

// Line 140
<Button variant="outline-dark" size="sm">{t('about.visitCta')}</Button>

// Line 321
<Button variant="outline-dark" size="sm">{t('ctaBanner.visitCta')}</Button>
```

**Note:** Hero CTA sits over a dark image. The correct variant there is `outline-light` (white border, white text), not `outline-dark`.

---

### DS-06 · Stats section diverges from wireframe + ignores `<StatsBar>` `P1`

**Lines:** 195–212

**Wireframe (section 09):** Brand-blue background (`#0082F0`), 4-column horizontal grid with vertical dividers, large white stat values.

**Current implementation:** White/neutral background, vertical rows with `border-t` dividers, fluid clamp() font size (inline style). This is a completely different layout that loses the brand-blue visual anchor.

**`<StatsBar variant="brand">` exists and does exactly this.**

```tsx
// Replace lines 195-212 with:
<StatsBar
  variant="brand"
  stats={[
    { label: t('stats.stat0Label'), value: t('stats.stat0Value'), desc: t('stats.stat0Desc') },
    { label: t('stats.stat1Label'), value: t('stats.stat1Value'), desc: t('stats.stat1Desc') },
    { label: t('stats.stat2Label'), value: t('stats.stat2Value'), desc: t('stats.stat2Desc') },
    { label: t('stats.stat3Label'), value: t('stats.stat3Value'), desc: t('stats.stat3Desc') },
  ]}
/>
```

---

### DS-07 · Leadership section ignores `<LeadershipGrid>` block `P1`

**Lines:** 215–255

The leadership section hand-builds what `blocks/LeadershipGrid.tsx` already handles. Critical problem: hardcoded `src` paths use process-step images (`arbitratead-process-01.png`, `arbitrate-about-1.png`) as portrait substitutes — these are the wrong images. `<PersonCard>` uses `<ImagePlaceholder>` which clearly signals "portrait missing here."

```tsx
// Replace lines 215-255 with:
<LeadershipGrid
  header={{
    eyebrow: t('leadership.eyebrow'),
    title: t('leadership.title'),
    body: t('leadership.description'),
  }}
  groups={[{
    id: 'team',
    label: 'Team',
    people: [
      { id: '0', name: t('leadership.member0Name'), role: t('leadership.member0Role'), href: '#' },
      { id: '1', name: t('leadership.member1Name'), role: t('leadership.member1Role'), href: '#' },
      { id: '2', name: t('leadership.member2Name'), role: t('leadership.member2Role'), href: '#' },
    ],
  }]}
  ctaLabel={t('leadership.viewProfile')}
/>
```

---

### DS-08 · Tag pills use raw `<span>` instead of `<Badge>` `P2`

**Lines:** 119–128

```tsx
// Currently
<span className="border border-border-strong rounded-pill px-4 py-1.5 text-ui-md text-foreground-muted font-medium">

// Fix
<Badge variant="default">{t(`about.tag${i}`)}</Badge>
```

**Note:** The wireframe uses `rounded-full` for these tags, `Badge` uses `rounded-btn` (5px). If the full-pill shape is intentional, use `<Badge variant="default" className="rounded-pill">`.

---

### DS-09 · 15+ arbitrary pixel dimensions `P3`

Scattered throughout the file. Notable layout-critical ones:

| Line | Value | Recommendation |
|------|-------|----------------|
| 59 | `w-[450px] h-[559px]` | `w-full max-w-[450px]` + aspect or named utility |
| 105 | `max-w-[620px]` | `max-w-2xl` (672px) or named prose-cap utility |
| 116, 136 | `h-[340px]`, `h-[562px]` | Named image-height utility or `aspect-[4/3]` |
| 163 | `max-w-[520px]` | `max-w-xl` (560px) |
| 260 | `min-h-[480px]` | Named section-min utility |
| 291 | `h-[380px]` | Named image-block utility |

Scan-line dimensions (`w-[180px]`, `h-[75px]`) are acceptable as fixed animation values.

---

## Section 3 — Content Bug

### C-01 · Wrong hero `h1` title `P0`

**File:** `frontend/messages/en.json` and `frontend/messages/ar.json` — key `arbitratead.hero.title`

**Current EN value:** `"ADCCI's Network of Affiliated Institutions"` — this is the affiliates hub page title, copied here during scaffolding.

**Correct value:** `"arbitrateAD"`

Fix both `en.json` and `ar.json`.

---

## Section 4 — Audit: Performance + Accessibility

### A-01 · All images use raw `<img>` — no optimisation `P0`

**Lines:** 25, 63, 113, 136, 180, 239, 265, 293, 300, 307 (+ more)

Every image on the page has an `{/* eslint-disable-next-line @next/next/no-img-element */}` comment silencing the linter. This disables:
- Lazy loading (all images load on page mount, including below-fold)
- Automatic WebP/AVIF conversion
- Responsive `srcset` generation (mobile gets desktop-res images)
- CLS prevention (no space reserved before image loads)
- Blur placeholder

The hero background image alone can be 1–3MB. Replace every `<img>` with Next.js `<Image>`. The hero background needs `priority` since it's LCP.

```tsx
// Hero background (priority — it's LCP)
<Image
  src="/images/arbitratead-bg.png"
  alt=""
  fill
  priority
  className="object-cover object-center"
  aria-hidden="true"
/>

// Below-fold images (lazy by default)
<Image
  src="/images/arbitrateAD/arbitrate-about-1.png"
  alt=""
  width={800}
  height={340}
  className="w-full h-[340px] object-cover rounded-card"
/>
```

---

### A-02 · Missing breadcrumb `P1`

**Wireframe section 02:** `Home / Our Network / arbitrateAD`

The `<Breadcrumb>` component exists. `<PageHero>` even accepts a `breadcrumb` prop that renders it automatically. Affiliate detail pages need breadcrumb for orientation — users arriving via search have no context they're under Network > arbitrateAD.

```tsx
// Add above the hero section (or via PageHero breadcrumb prop)
<Breadcrumb items={[
  { label: t('breadcrumb.home'), href: `/${locale}` },
  { label: t('breadcrumb.network'), href: `/${locale}/affiliates-hub` },
  { label: t('breadcrumb.current') },
]} />
```

---

### A-03 · Unicode arrows don't flip in RTL `P2`

**Lines:** 143 (`↗`), 279 (`↗`), 329 (`↗`)

Unicode arrow characters are direction-fixed — they point upper-right regardless of text direction. In Arabic RTL context they point wrong.

```tsx
// Fix
import IconArrow from '@/components/IconArrow';

// Replace ↗ spans with:
<IconArrow direction="end" className="rtl:rotate-180 w-3 h-3" />
```

---

### A-04 · External link missing `rel` attribute `P2`

**Line:** 143

```tsx
// Currently
<a href="https://arbitratead.ae" className="...">

// Fix
<a href="https://arbitratead.ae" rel="noopener noreferrer" className="...">
```

---

### A-05 · Two consecutive `min-h-screen` sections `P2`

**Lines:** 23, 78

Hero is `min-h-screen` and the about section is also `min-h-screen`. That forces the page to render 200vh before the process section appears. With unoptimised images this is a significant LCP hit. Consider reducing the about section to content-height or `min-h-[80vh]`.

---

### A-06 · Hero card clips on viewports < 480px `P3`

**Line:** 59 — `w-[450px]` fixed width

iPhone SE has 375px viewport. The hero card overflows by 75px. `page-x` padding at 375px is ~30px, giving ~315px available width. The card clips off-screen.

```tsx
// Fix
className="... w-full max-w-[450px] ..."
```

---

## Section 5 — Critique Score (Nielsen Heuristics)

| # | Heuristic | Score | Finding |
|---|-----------|-------|---------|
| 1 | Visibility of System Status | 2/4 | No breadcrumb, no active-page indicator in nav |
| 2 | Match with Real World | 3/4 | Language is professional and appropriate for the audience |
| 3 | User Control & Freedom | 2/4 | No breadcrumb escape route, no anchor navigation on a 10-section page |
| 4 | Consistency & Standards | 1/4 | Ghost type classes break typographic consistency; stats layout differs from every other page |
| 5 | Error Prevention | 2/4 | No contextual guidance before external CTAs; external links unmarked |
| 6 | Recognition vs Recall | 3/4 | Section structure is predictable and follows wireframe order |
| 7 | Flexibility & Efficiency | 2/4 | No anchor navigation on a very long page |
| 8 | Aesthetic & Minimalist Design | 2/4 | Stats section wrong bg/layout; leadership shows wrong placeholder images |
| 9 | Error Recovery | 2/4 | External links lack `rel` attribute |
| 10 | Help & Documentation | 2/4 | "Visit arbitrateAD" CTA is vague about destination/outcome |
| **Total** | | **21/40** | **Acceptable — significant rework needed** |

---

## Section 6 — What's Working (don't break these)

| Area | Status | Note |
|------|--------|------|
| i18n parity | ✓ | All EN/AR keys match exactly — zero orphans |
| RTL logical properties | ✓ | No `ml-*`, `pl-*`, `left-*`, `right-*` found — all logical |
| Color tokens | ✓ | Zero hex codes, zero raw Tailwind named colors site-wide |
| Scan-line animations | ✓ | `animate-scan-h/v/left/bottom` all reference token values |
| Inline gradient styles | ✓ | Use `var(--color-brand)` + `var(--shadow-brand-glow)` — correct CSS variable pattern |
| Navbar logo | ✓ | Uses Next.js `<Image>` correctly (unlike page body images) |
| Wireframe section order | ✓ | hero → about → vision → offerings → process → strengths → stats → leadership → events → ecosystem → CTA → affiliates strip |

---

## Section 7 — Fix Priority Order

### P0 — Fix now (page is functionally broken)
- [ ] **DS-01** Replace `type-body-light` ghost class → `text-body-lg font-light text-foreground-muted`
- [ ] **DS-02** Replace `type-heading-md` ghost class → `text-display-1` (about h2); resolve hero token
- [ ] **C-01** Fix `arbitratead.hero.title` in `en.json` and `ar.json` → `"arbitrateAD"`
- [ ] **A-01** Replace every `<img>` with `<Image>` — hero bg needs `priority`

### P1 — Fix before PR
- [ ] **DS-03** Add `--text-display-jumbo: 56px` token to `globals.css`
- [ ] **DS-05** Replace raw `<button>` with `<Button>` at lines 69, 140, 321
- [ ] **DS-06** Replace stats section with `<StatsBar variant="brand">`
- [ ] **DS-07** Replace leadership section with `<LeadershipGrid>`
- [ ] **A-02** Add `<Breadcrumb>` to page
- [ ] **FIG-01** Navbar redesign to collapsed dropdown — **separate PR, affects all pages**

### P2 — Fix in next pass
- [ ] **FIG-02** Investigate glass rendering: remove `overflow-hidden` from hero section or use `arbAD-card-bg.svg`
- [ ] **DS-04** Add `@utility text-stats-value` to `globals.css`
- [ ] **A-03** Replace `↗`/`→` with `<IconArrow className="rtl:rotate-180">`
- [ ] **A-04** Add `rel="noopener noreferrer"` to external link line 143
- [ ] **A-05** Reduce about section from `min-h-screen`
- [ ] **A-06** Add `max-w-[450px] w-full` to hero card

### P3 — Fix when building next affiliate page
- [ ] **DS-08** `<Badge variant="default">` for tag pills
- [ ] **DS-09** Audit and convert arbitrary px dimensions
- [ ] **FIG-03** Star/diamond motif — pending Figma spec confirmation (`HUMAN-TASKS.md`)

---

## Section 8 — Pattern Rules for All Subsequent Affiliate Pages

These rules apply when building SKEA, ADYBC, ADBWC, EFA, ADSM, ADFBC pages.

| Rule | Wrong | Right |
|------|-------|-------|
| Hero CTAs over dark images | `<button className="border border-foreground/20 ...">` | `<Button variant="outline-light">` |
| Hero CTAs on white bg | `<button className="border border-foreground/20 ...">` | `<Button variant="outline-dark">` |
| Section headings | Inline `<p class="text-[13px] ..."><h2 class="text-[42px]...">` | `<SectionHeader eyebrow="..." title="...">` |
| Body copy | `type-body-light` (ghost), `text-[17px] font-light` | `text-body-lg font-light text-foreground-muted` |
| Stats bars | Hand-rolled rows | `<StatsBar variant="brand" stats={[...]} />` |
| Leadership grids | Raw `<img>` + manual markup | `<LeadershipGrid groups={[...]} />` |
| Tag pills | Raw `<span className="border rounded-pill ...">` | `<Badge variant="default">` or `<Badge className="rounded-pill">` |
| Images | `<img>` with `eslint-disable` | `<Image>` with `width`/`height`; hero bg gets `priority` |
| Breadcrumb | Absent | Required — `Home / Our Network / [Page Name]` |
| Arrow icons in links | `↗` `→` unicode | `<IconArrow className="rtl:rotate-180">` |
| Spacing grid | off-grid `gap-5`, `mb-3`, `mb-5`, `gap-7` | even Tailwind steps: `gap-4` `gap-6` `gap-8` `gap-10` `gap-12` `gap-16` `gap-20` `gap-24` |
| Section padding level | `section-y-md` on everything | feature/CTA sections → `section-y-lg`; utility strips → `section-y-sm` |
| 2-col split gap | `gap-10` (40px) | `gap-20` (80px) minimum for luxury 2-col layouts |
| Section h2 size | `text-display-1` (30px) | `text-display-0` (40px) once token is added — matches wireframe |

---

## Appendix — Token Quick Reference

Typography tokens used on this page:

```
text-display-1    30px / lh 33px / w 500   — section h2 titles
text-display-2    26px / lh 32px / w 500   — secondary titles
text-display-3    22px / lh 28px / w 400   — card titles
text-heading-1    15px / lh 20px / w 600   — small headings, card names
text-body-lg      15px / lh 24px / w 300   — lead body copy
text-body-md      14px / lh 22px / w 400   — standard body
text-body-sm      13px / lh 20px / w 400   — secondary/caption text
text-ui-md        12px / lh 16px / w 400   — UI labels, badges
text-ui-sm        11px / lh 14px / w 400   — eyebrow labels
text-badge        10px / lh 14px / w 500   — badge labels
```

Button variants:

```
outline-light   — over dark/image backgrounds (white border, white text)
outline-dark    — over white/light backgrounds (black border, black text)
brand           — primary action (blue fill)
solid-dark      — high-contrast dark fill
solid-light     — white fill
```

---

## Section 9 — Spacing, Density & Visual Breathing (Figma Delta)

> Added 2026-05-30 from full-page screenshot review. Focus: the page feels compressed, lacks luxury, borders are over-used as the primary section separator mechanism.

This section documents the delta between the **premium feel the Figma targets** and the **mechanical density the current build produces**. These are not token violations — they are composition and pacing decisions.

---

### SP-01 · About section has no vertical padding — relies solely on `min-h-screen` centering `P1`

**Line:** 78

```tsx
<section className="relative page-x flex flex-col justify-center min-h-screen">
```

There is no `section-y-*` class. At 1440px viewport height, `min-h-screen` with `justify-center` produces ~200–300px of unstyled dead space above and below the centered content block. This is not designed whitespace — it is accidental emptiness. If the viewport is short (laptop with browser chrome), the content may feel uncomfortably clipped.

**Fix:** Add `section-y-lg` and remove the `min-h-screen` dependency. Let the content define the section height.

```tsx
// Before
<section className="relative page-x flex flex-col justify-center min-h-screen">

// After
<section className="relative page-x section-y-lg flex flex-col">
```

---

### SP-02 · Stats section has zero outer padding `P1`

**Line:** 195

```tsx
<section className="page-x border-b border-divider">
```

No `section-y-*` class at all. The only vertical space comes from `py-8` (32px) on each individual stat row. The section bleeds directly into the section above it with only the `border-b` as a separator. On the full-page view this makes the stats rows look like they're floating unanchored between sections.

**This is doubly wrong** because the entire section should be replaced with `<StatsBar variant="brand">` which has `py-16` built in (see DS-06).

---

### SP-03 · Section heading scale is 29% smaller than wireframe `P1`

The wireframe used `text-[40px]`–`text-[42px]` for `<h2>` section titles. The token system caps at `text-display-1: 30px`. At 1280px viewport this means every section heading renders ~30% smaller than intended.

**The effect on perceived breathing room:** Large headings create visual spaciousness through contrast — they give the eye a clear landing point which makes surrounding whitespace feel intentional. Smaller headings compress this effect — even with the same pixel padding, the section feels denser because the type anchor is weaker.

| Location | Wireframe size | Current token | Delta |
|----------|---------------|---------------|-------|
| About h2 | `text-[40px]` | `text-display-1` (30px) | −25% |
| Process h2 | `text-[42px]` | `text-display-1` (30px) | −29% |
| Strengths h2 | `text-[42px]` | `text-display-1` (30px) | −29% |
| Leadership h2 | `text-[42px]` | `text-display-1` (30px) | −29% |
| CTA h2 | `text-[42px]` | `text-display-1` (30px) | −29% |

**Fix:** Add `--text-display-0` or `--text-section-title` at 40–42px to the token ramp and use it for all major `<h2>` section titles. Alternatively, remap `text-display-1` upward (audit impact on other usages first).

---

### SP-04 · Every section separated by identical `border-b border-divider` — creates table feel `P2`

**Lines:** 158, 195, 215, 260, 289, 337 — plus internal `border-t` rows in the stats section

Six consecutive sections all separated by the same `border-b border-divider` (#E1E1E1 on #FFFFFF). The wireframe differentiated sections using **alternating backgrounds** (`bg-black/[.02]` on vision/mission, strengths, and leadership sections), not just divider lines.

**Why borders-only feels mechanical:** When every vertical transition is a ruled line, the page reads like a data table — each section is a "row." Background contrast creates genuine section identity without needing any line at all.

**Fix for sections that had alternating backgrounds in the wireframe:**

| Section | Wireframe bg | Current bg | Fix |
|---------|-------------|-----------|-----|
| Vision & Mission (VisionMissionTab) | `bg-black/[.02]` | white (check component) | Add `bg-scrim-5` |
| Key Strengths (KeyStrengthsTab) | white | white | Keep |
| Leadership | `bg-black/[.02]` | white | Add `bg-scrim-5` to section |

Sections that use a different background can drop the `border-b` entirely — the background change is sufficient visual separation.

---

### SP-05 · Column gaps are uniform — no hierarchy of space `P2`

**Pattern throughout:** `gap-6` (24px) within columns, `gap-10` (40px) between columns, `gap-12` (48px) for major splits. These are fine values in isolation, but they're applied uniformly — there's no rhythm or hierarchy.

**The wireframe used `gap-20` (80px)** between the two-column splits in the about section. The current `gap-10` (40px) halves this, making the columns feel adjacent rather than comfortably separated.

```tsx
// About section currently
<div className="grid grid-cols-1 md:grid-cols-2 gap-10">

// Wireframe intent (gap-20 = 80px)
<div className="grid grid-cols-1 md:grid-cols-2 gap-20">
```

Also: the leadership section uses `gap-12` (48px) for the 2-col heading/content split. With a `text-display-1` (30px) heading sitting alone in the left column, the 48px gap makes the column feel crowded against the dense right column. Should be `gap-16` or `gap-20`.

---

### SP-06 · Decorative L-border uses `border-2` (2px) — too heavy `P3`

**Line:** 81

```tsx
className="absolute z-10 pointer-events-none ... border-2 border-divider"
```

`border-2` = 2px border width. For a decorative element this is double the standard `border` (1px). Decorative geometry should be thinner than structural UI borders, not the same weight or heavier.

```tsx
// Fix
className="absolute z-10 pointer-events-none ... border border-divider/60"
```

---

### SP-07 · About section center-aligned text block floats without visual anchoring `P2`

**Lines:** 105–108

```tsx
<div className="text-center max-w-[620px] mx-auto mb-14">
  <p className="type-body-light">{t('about.eyebrow')}</p>   {/* ghost class */}
  <h2 className="type-heading-md">{t('about.title')}</h2>   {/* ghost class */}
</div>
```

This centered block is the section's only heading. It sits above a 2-column image grid. Problems:
1. Both type classes are ghost classes (zero styling) — see DS-01/DS-02
2. The wireframe (section 04) did not center this heading — it was left-aligned in the right column of a 2-col layout (logo+image left, text right)
3. Centered text above a 2-col grid creates a visual ambiguity — is the heading for the left column, the right, or both?

The wireframe's layout was: image on the left, eyebrow+h2+body+tags+CTAs on the right — single-column text flow, no centering needed. The page restructured this into two equal image columns with the heading above both. If that restructuring is kept, the heading needs enough visual weight (larger type + more `mb`) to clearly serve as an overarching title for both columns.

---

### SP-08 · Ecosystem section: very narrow content in a wide section `P3`

**Lines:** 260–286

```tsx
<div className="max-w-[290px]">
```

The ecosystem section is full-width with a background image, but the text content is constrained to 290px — a very narrow column in a section that's `100vw`. At 1440px this means 79% of the section width is image and 21% is text. The whitespace is unintentional rather than luxurious — the small `max-w-[290px]` creates an asymmetric layout where the text block feels timid.

**Wireframe intent:** The `bg-surface` left panel covering 36% of width creates a deliberate half-panel split. But 290px within that panel is too narrow for `text-display-3 font-bold` (22px) headline + body text. Should be at minimum `max-w-[360px]` or `max-w-xs` + relaxed line lengths.

---

### SP-09 · Process section: step header to image gap too small `P3`

**Lines:** 168–189

Within each process step card, the spacing sequence is:
- Step number (`mb-5` = 20px)
- Rule line with dot (`mb-6` = 24px)
- Image (`mb-6` = 24px)
- Title (`mb-2` = 8px)
- Body

The `mb-2` between title and body (8px) is the tightest gap on the card. `text-heading-1` (15px) at `font-bold` as a step title is already small — the 8px gap below it makes title and body merge visually. Should be at minimum `mb-3` (12px).

---

### SP-10 · No use of `section-y-lg` anywhere on the page `P2`

Looking at all 8 section tags:
- Hero: custom `pb-40 min-h-screen`
- About: no padding (just `min-h-screen`)
- Process: `section-y-md`
- Stats: no padding
- Leadership: `section-y-md`
- Ecosystem: custom `py-16`
- CTA Banner: `section-y-md`
- Affiliates strip: `section-y-md`

`section-y-lg` (`clamp(96px, 12vw, 160px)`) is never used. The token exists specifically for feature sections that need "grand" treatment. On a premium affiliate page, at minimum the hero exit section (about) and the CTA banner should use `section-y-lg`.

---

### Spacing Fix Summary — 8-point grid approximations

All layout-level spacing values must be **even Tailwind steps** (multiples of 8px). The table below gives the exact 8pt-correct class to use for each fix. Component-internal padding (buttons, badges) may use 4pt sub-grid.

| ID | Priority | Current | 8pt-correct fix | px value |
|----|----------|---------|-----------------|---------|
| SP-01 | P1 | `min-h-screen justify-center` (no padding) | `section-y-lg flex flex-col` | `clamp(96–160px)` ✓ |
| SP-02 | P1 | no padding on stats section | `<StatsBar>` (has `py-16` = 64px built in) | 64px ✓ |
| SP-03 | P1 | `text-display-1` (30px) for section h2 | add `--text-display-0: 40px` token; use `text-display-0` for major h2s | 40px = 5×8 ✓ |
| SP-04 | P2 | `border-b border-divider` on every section | alternating `bg-scrim-5` on vision/leadership; drop `border-b` from those | — |
| SP-05 | P2 | `gap-10` (40px) about 2-col grid | `gap-20` (80px) | 80px = 10×8 ✓ |
| SP-06 | P3 | `border-2` on decorative L-border | `border border-divider/60` | 1px (decorative) |
| SP-07 | P2 | `mb-14` (56px) after about heading | `mb-16` (64px) — `mb-14` is on grid (7×8) but `mb-16` gives more luxury | 64px = 8×8 ✓ |
| SP-08 | P3 | `max-w-[290px]` ecosystem content | `max-w-[384px]` (= Tailwind `max-w-sm`, 384 = 48×8) | 384px = 48×8 ✓ |
| SP-09 | P3 | process card title `mb-2` (8px) | `mb-4` (16px) | 16px = 2×8 ✓ |
| SP-10 | P2 | CTA banner + about: `section-y-md` | `section-y-lg` | `clamp(96–160px)` ✓ |

**Off-grid values found in current page that need correcting:**

| Location | Current class | px | 8pt fix | Target px |
|----------|--------------|-----|---------|----------|
| page.tsx:105 | `mb-14` | 56px | keep — 56 = 7×8 ✓ | — |
| page.tsx:159 | `mb-16` | 64px | keep ✓ | — |
| page.tsx:173 | `gap-3` | 12px | component-level — acceptable | — |
| page.tsx:185 | `mb-2` title→body | 8px | `mb-4` (16px) | 16px ✓ |
| page.tsx:216 | `gap-12` leadership cols | 48px | keep ✓ → upgrade to `gap-16` (64px) for luxury | 64px ✓ |
| page.tsx:221 | `my-10` leadership divider | 40px | keep ✓ | — |
| page.tsx:270 | `py-16` ecosystem | 64px | keep ✓ | — |
| page.tsx:338 | `mb-10` affiliates header | 40px | keep ✓ | — |

**New token to add to `globals.css`:**

```css
@theme {
  /* Section title — larger than display-1, matches wireframe 40px h2s */
  --text-display-0: 40px;
  --text-display-0--line-height: 44px;
  --text-display-0--font-weight: 500;
}

/* Arabic line-height bump */
:lang(ar) .text-display-0 { line-height: 54px; }
```

---

## Section 10 — Component-level Figma Deltas

Source components used exclusively by the arbitrateAD page and not yet covered in Sections 1–9.
Each component was read and compared against the Figma screenshots shared in the audit session.

---

### FIG-04 · VisionMissionTab — `frontend/components/VisionMissionTab.tsx`

#### FIG-04 · Text color rendering failure — black on dark = WCAG contrast fail `P0`

The component correctly applies `text-surface` (CSS var `--color-surface: #FFFFFF` = white) to all text nodes and `text-surface/30` for inactive tab labels. However the running build renders **all text as black** on the dark blue-teal gradient background:

- Eyebrow "OUR DIRECTION" — renders black
- Tab labels "Vision" / "Mission" — render black
- Heading "To be the global leader..." — renders bold black

Black (`#000000`) on the approximate dark background (`#0D1B2A`) fails WCAG AA for large text. The contrast ratio is technically high, but the *intent* (white on dark, per Figma) is completely wrong.

Root cause candidates (in order of likelihood):
1. CSS variable `--color-surface` not in scope at the element — a Tailwind v4 `@theme` registration issue
2. A `color-scheme: light` rule or browser default overriding text color
3. Stale build cache from a pre-fix state

**Fix:** Verify `--color-surface` resolves to `#FFFFFF` at this element in browser DevTools. If the variable is not resolving, check that it is registered inside `@theme {}` in `globals.css` and that there is no conflicting `color-scheme` declaration on an ancestor.

---

#### FIG-04b · Tab indicator style diverges from Figma `P1`

| | Current build | Figma |
|---|---|---|
| Active tab | Rectangular border box around the label | Overline-style horizontal bar **above** the label; bold white text |
| Inactive tab | Plain unstyled text | Dimmer overline bar + `text-surface/30` muted text |

The component code's indicator track pattern matches Figma conceptually:

```tsx
<div className="flex mb-5 w-[300px]">
  <div className={`h-0.5 flex-1 ${active === 'vision' ? 'bg-surface' : 'bg-glass-22'}`} />
  <div className={`h-0.5 flex-1 ${active === 'mission' ? 'bg-surface' : 'bg-glass-22'}`} />
</div>
```

But the live render shows a border-box around the button. Likely cause: browser default `<button>` focus/active styles are not fully reset, or a CSS reset conflict applies a border. The indicator-track divs may be rendering but hidden behind the button styling.

**Fix:** Add explicit button reset to both tab `<button>` elements — `appearance-none border-0 bg-transparent p-0 outline-none` — and verify the indicator track divs are positioned above (not inside) the button elements.

---

#### FIG-04c · Tab labels don't match Figma `P2`

| | Current i18n value | Figma label |
|---|---|---|
| `arbitratead.visionMission.visionLabel` | `"Vision"` | `"Our Vision"` |
| `arbitratead.visionMission.missionLabel` | `"Mission"` | `"Our Mission"` |

**Fix:** Update both keys in `messages/en.json` and `messages/ar.json`.

---

#### FIG-04d · Eyebrow text too long `P3`

| | Current | Figma |
|---|---|---|
| `arbitratead.visionMission.eyebrow` | `"Our Direction"` | `"Direction"` |

The shorter single word reads more like an eyebrow label. "Our Direction" is a sentence fragment.

**Fix:** Update both EN and AR keys.

---

#### DS violations — VisionMissionTab

| ID | Violation | Location | Fix |
|----|-----------|----------|-----|
| VM-DS-01 | `text-[38px]` — arbitrary font size; 38px is off the 8pt grid (38 ≠ n×8) and bypasses token system | `<h2>` | Use `text-display-0` (40px) once token added; acceptable near-miss is `text-display-1` (30px) in the interim |
| VM-DS-02 | `duration-400` — not a valid Tailwind class (valid: 75/100/150/200/300/500/700/1000); silently ignored, no transition applied | indicator divs | `duration-300` or `duration-500` |
| VM-DS-03 | `style={{ background: "url(...) lightgray 50% / cover no-repeat" }}` — inline style bypasses token system (DS rule 5) | `<section>` | Move to `@utility vm-bg` in `globals.css` or a scoped CSS class |
| VM-DS-04 | Raw `<img>` for world map — no lazy load, no optimization | world map `<div>` | `<Image>` from `next/image` with `width`, `height`, `loading="lazy"` |
| VM-DS-05 | `w-[300px]` — arbitrary width on indicator track container | indicator `<div>` | `w-72` (288px, visually identical) or `max-w-xs` |

---

### FIG-05 · OfferingsTab — `frontend/components/OfferingsTab.tsx`

#### FIG-05a · Section h2 undersized vs Figma `P2`

`text-display-1` (30px) is used for the section heading. Figma (and the wireframe section 06 intent) uses 40–42px for section-level headings — 29–33% larger. At 30px, headings on this dark-bg section lose presence.

**Fix:** `text-display-0` once the token is added to `globals.css`.

---

#### DS violations — OfferingsTab

| ID | Violation | Location | Fix |
|----|-----------|----------|-----|
| OT-DS-01 | Raw `<img>` — no optimization | offerings image | `<Image>` with `width`, `height` |
| OT-DS-02 | Raw `<button>` for panel CTAs — design system `<Button>` component exists | panel CTA buttons | `<Button variant="outline-dark" size="sm">` |
| OT-DS-03 | `text-display-1` for section `<h2>` | section heading | `text-display-0` (once token added) |

**Positive findings:**
- Accordion pattern correctly uses `aria-expanded` ✓
- Tab labels use `text-heading-1` — consistent with scale ✓
- Feature icons use inline SVG matching Figma's dotted-circle bullets ✓
- `px-6 py-2.5` on the raw button — 4pt sub-grid values, acceptable for component internals ✓

---

### FIG-06 · KeyStrengthsTab — `frontend/components/KeyStrengthsTab.tsx`

#### FIG-06a · Section h2 undersized vs Figma `P2`

Same heading-scale issue as OfferingsTab. `text-display-1` (30px) for the primary section heading. Fix: `text-display-0`.

---

#### FIG-06b · Left panel uses `w-[38%]` — arbitrary percentage `P3`

The two-column layout (label panel left + accordion right) sets the left panel to `w-[38%]`. At narrow viewports this can create an unworkably tight text column. Tailwind's design system uses defined column-fraction utilities, not arbitrary percentages.

**Fix:** `w-full lg:w-[40%]` (still a percentage but with a mobile-first fallback) is acceptable, or a named `@utility ks-left-panel` with the responsive rules baked in.

---

#### DS violations — KeyStrengthsTab

| ID | Violation | Location | Fix |
|----|-----------|----------|-----|
| KS-DS-01 | `style={{ background: "..." }}` — inline background style (DS rule 5) | `<section>` | `@utility ks-bg` in `globals.css` |
| KS-DS-02 | 5× raw `<img>` — no optimization | strength images in map | `<Image>` with `width`, `height` |
| KS-DS-03 | `text-display-1` for section `<h2>` | heading | `text-display-0` (once token added) |
| KS-DS-04 | `w-[38%]` arbitrary percentage | left panel | `w-full lg:w-2/5` or named utility |

**Positive findings:**
- Uses `text-surface`, `text-surface/45`, `text-surface/30`, `text-surface/55` correctly for light-on-dark text hierarchy ✓
- `border-surface/10` and `border-surface/15` for dividers — correct token usage ✓
- `py-18` (72px = 9×8) and `px-12` (48px = 6×8) — both on 8pt grid ✓
- Left panel + right accordion structure matches wireframe section 08 intent ✓

---

### FIG-07 · EventsCarousel — `frontend/components/EventsCarousel.tsx`

#### FIG-07a · Wrong placeholder images — event context is broken `P1`

The `IMAGES` map reuses process-step photos (`/images/arbitrateAD/step1.png` etc.) as event thumbnails. A user landing on "Latest Events & News" sees conference-process diagrams, not event photography.

**Fix:** Replace hardcoded `IMAGES` map with `<ImagePlaceholder>` (the design system's correct pattern for missing photos). EventsCarousel should accept event data as props and use `ImagePlaceholder` until real photography is sourced.

---

#### FIG-07b · Missing "View All" link in section header `P2`

Wireframe section 10 includes a "View All →" link aligned to the end of the section header row. No such link exists in the component.

**Fix:** Add a `viewAllHref?: string` prop. When provided, render:
```tsx
<Button variant="outline-dark" size="sm" asChild>
  <Link href={viewAllHref}>{t('common.viewAll')}</Link>
</Button>
```
in the section header row, aligned `text-end`. The `common.viewAll` i18n key is already present.

---

#### FIG-07c · Event type badge missing from card image overlay `P2`

The wireframe event cards show a badge overlay on the image (e.g. "Conference", "Workshop"). The i18n keys `arbitratead.events.event0Type`, `event1Type` etc. exist and are populated, but EventsCarousel never renders them.

**Fix:**
```tsx
<div className="relative overflow-hidden rounded-t-card">
  <Image ... />
  <Badge variant="glass-light" className="absolute bottom-3 start-3">
    {t(`events.event${index}Type`)}
  </Badge>
</div>
```

---

#### FIG-07d · Unicode `→` arrow doesn't flip in RTL `P2`

Every event card ends with a `→` character as a "read more" visual cue. Unicode arrows are not affected by CSS `direction: rtl` — they stay left-pointing in Arabic.

**Fix:** Replace with `<IconArrow className="rtl:rotate-180" />` from the design system.

---

#### DS violations — EventsCarousel

| ID | Violation | Location | Fix |
|----|-----------|----------|-----|
| EC-DS-01 | `→` unicode arrow — does not flip RTL | card end link | `<IconArrow className="rtl:rotate-180">` |
| EC-DS-02 | 4× raw `<img>` — no optimization | IMAGES map usage | `<Image>` with `width`, `height` |
| EC-DS-03 | `<a href="#">` placeholder link on card | card wrapper | Real `href={event.href}` prop or `href="/"` pending routing |
| EC-DS-04 | Missing `aria-label` on card `<a>` | card | Not blocking (title text is present in DOM); P3 |

**Positive findings:**
- `mx-1.5` (6px) date separator — micro spacing between two inline text chars, acceptable ✓
- Event title uses `text-heading-1` — on token scale ✓
- Section heading uses `text-display-2` — on token scale ✓

---

### Section 10 — Fix Summary

| ID | Component | Priority | Issue | Fix |
|----|-----------|----------|-------|-----|
| FIG-04 | VisionMissionTab | P0 | Black text on dark background — contrast fail | Verify `--color-surface` resolves; check for `color-scheme` override |
| FIG-04b | VisionMissionTab | P1 | Active tab shows border-box instead of Figma overline | Reset `<button>` default styles; verify indicator track renders |
| VM-DS-03 | VisionMissionTab | P1 | Inline `style={{ background }}` — DS rule 5 violation | Move to `@utility vm-bg` |
| VM-DS-04 | VisionMissionTab | P1 | Raw `<img>` world map | `<Image>` |
| FIG-07a | EventsCarousel | P1 | Wrong placeholder images in events section | Use `<ImagePlaceholder>` |
| FIG-04c | VisionMissionTab | P2 | Labels "Vision"/"Mission" → Figma "Our Vision"/"Our Mission" | Update i18n keys |
| VM-DS-01 | VisionMissionTab | P2 | `text-[38px]` arbitrary off-grid font size | `text-display-0` once token added |
| FIG-05a | OfferingsTab | P2 | `text-display-1` (30px) h2 — undersized | `text-display-0` |
| OT-DS-01 | OfferingsTab | P2 | Raw `<img>` | `<Image>` |
| OT-DS-02 | OfferingsTab | P2 | Raw `<button>` for CTA — bypasses `<Button>` | `<Button variant="outline-dark" size="sm">` |
| FIG-06a | KeyStrengthsTab | P2 | `text-display-1` (30px) h2 — undersized | `text-display-0` |
| KS-DS-01 | KeyStrengthsTab | P2 | Inline `style={{ background }}` | `@utility ks-bg` |
| KS-DS-02 | KeyStrengthsTab | P2 | 5× raw `<img>` | `<Image>` |
| FIG-07b | EventsCarousel | P2 | Missing "View All" link | `viewAllHref` prop + `<Button>` |
| FIG-07c | EventsCarousel | P2 | Missing event type badge overlay | `<Badge>` in image wrapper |
| FIG-07d | EventsCarousel | P2 | `→` arrow doesn't flip RTL | `<IconArrow className="rtl:rotate-180">` |
| EC-DS-02 | EventsCarousel | P2 | 4× raw `<img>` | `<Image>` |
| FIG-04d | VisionMissionTab | P3 | Eyebrow "Our Direction" → Figma "Direction" | Update i18n key |
| VM-DS-02 | VisionMissionTab | P3 | `duration-400` invalid Tailwind class | `duration-300` |
| VM-DS-05 | VisionMissionTab | P3 | `w-[300px]` arbitrary width | `w-72` |
| FIG-06b | KeyStrengthsTab | P3 | `w-[38%]` arbitrary panel width | `w-full lg:w-2/5` |
| KS-DS-04 | KeyStrengthsTab | P3 | `w-[38%]` arbitrary percentage | `w-full lg:w-2/5` |
| EC-DS-03 | EventsCarousel | P3 | `<a href="#">` placeholder | Real event href prop |
| EC-DS-04 | EventsCarousel | P3 | Missing `aria-label` on card `<a>` | Add `aria-label` |
