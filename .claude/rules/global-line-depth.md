# Global Line Depth Rule

**Applies to:** Every page except the home page.

## The rule

The global vertical line track renders at `z-[15]`. On all non-home pages, **every section after the hero must paint over it** — i.e., sit at `z-[20]` or higher with `relative` positioning.

## How to apply — one wrapper per page

Wrap all post-hero content in a single `<div className="relative z-[20] bg-surface">` in the page file.

The `bg-surface` is required — without it the wrapper is transparent and the z-15 line bleeds through sections that have no explicit background (e.g. `TwoColumnBodySection`). Dark or tinted sections inside the wrapper have their own `bg-*` that visually overrides `bg-surface`, so they are unaffected.

```tsx
<>
  <Navbar />
  <HeroSection ... />

  {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
  <div className="relative z-[20] bg-surface">
    <AboutSection ... />
    <VisionMissionPanel ... />
    <StatsBar ... />
    <Footer />
  </div>
</>
```

- `<Navbar />` and the hero stay **outside** the wrapper — they handle their own stacking.
- `<Footer />` goes **inside** the wrapper.
- Blocks that already carry `relative z-[20]` on their root element (`CTABanner`, `NetworkAffiliatesStrip`, `AISearchSection`) are harmless inside the wrapper — they form their own stacking context.

## Intentional exception — letting the line bleed through

When you deliberately want the global line to paint over a specific section, break it out of the wrapper as a sibling and mark it:

```tsx
  {/* Post-hero: z-[20] paints over the global line */}
  <div className="relative z-[20]">
    <AboutSection ... />
    <StatsBar ... />
  </div>

  {/* line-bleed: intentional — line should show through this section */}
  <SpecialSection ... />

  <div className="relative z-[20]">
    <Footer />
  </div>
```

The `{/* line-bleed: intentional */}` comment is **required** on every exception. A section outside the wrapper without this comment is a bug.

## Home page exception

The home page manages depth section-by-section (each hero/tab/impact section has its own `z-[20]`). Do not apply this rule to `frontend/app/[locale]/home/`.

## Z-index ladder (reference)

| Layer | z | What lives here |
|---|---|---|
| Global line track | `z-[15]` | `GlobalLineTrack` beams |
| Page sections | `z-[20]` | All post-hero content |
| Sticky nav | `z-[50]` | `<Navbar />` |
| Overlays / modals | `z-[100]+` | Drawers, dialogs |
