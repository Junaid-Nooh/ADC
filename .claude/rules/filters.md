# Filter Layout Rules

**Applies to:** every listing/index that filters on facets (What's On media + events surface, any future filtered grid).

## The one rule

**Two filter axes → a left rail + a pill row. Never two stacked pill rows.**

When a listing filters on **two or more facets**, the *primary* facet becomes a vertical **left rail** (`FilterRail`); the *secondary* facet stays a horizontal pill row (`FilterBar`) in the content column. Stacking two `FilterBar` pill rows on top of each other is the wireframe tell this rule exists to kill.

```
✓ two axes                              ✗ two axes
┌──────────┬─────────────────────┐      [All][Type A][Type B][Type C]
│ Type A   │ [All][Topic][Topic] │      [All][Topic 1][Topic 2]
│ Type B   │ ┌────┐ ┌────┐ ┌────┐│      ┌────┐ ┌────┐ ┌────┐
│ Type C   │ │card│ │card│ │card││      │card│ │card│ │card│
└──────────┴─────────────────────┘
```

- **One axis** → a single pill row above the index. No rail.
- **Two+ axes** → first facet (as ordered in `facetDefs`) is the rail; the rest are pill rows in the column. Order `facetDefs` so the primary categorisation is first.
- A facet that resolves to ≤1 value collapses (`deriveFacets`), so a page that *declares* two facets but only has one real axis at runtime correctly falls back to a single pill row.

`FilteredListing` implements this automatically — pages just pass `facetDefs`; they never choose rail vs pills. `ArchiveIndex` is the same pattern with the year axis as its rail (`YearSpine`).

## The rail components

| Component | Axis | Semantics |
|---|---|---|
| `FilterRail` (`components/blocks/FilterRail.tsx`) | any facet (type, sector, …) | toggle filter — multi-select OR within the facet, "All" clears |
| `YearSpine` (`components/blocks/YearSpine.tsx`) | year | scroll-spy navigator — anchors + `aria-current`, highlights the year in view |

Both share one visual treatment: **`text-display-1`, sticky (`lg:sticky lg:top-28`), active = `text-foreground font-semibold`, inactive recedes (`font-light`, muted/subtle)**, vertical on desktop, wrapping horizontal row on mobile, 44px hit areas, focus-visible rings. Keep them in lockstep — if you change one's type/weight/sticky offset, change the other.

## The rail is the heading — don't repeat it

When a rail names the active value, **the content column must not repeat it as a heading.** The selected pill/year in the rail already tells the user what they're looking at; a duplicate `<h2>` in the column is noise.

```
✓ rail shows "2025" highlighted → year groups carry only an sr-only <h2> for AT
✗ rail shows "2025" highlighted → each group also renders a visible <h2>2025</h2>
```

Keep an `sr-only` heading (or `aria-label`) on the group/region so document structure survives for assistive tech — just don't render it visibly.
