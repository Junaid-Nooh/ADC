# Breakpoints — ADChamber Website Redesign

Defines the four viewport tiers used across the redesign. Names are Tailwind-compatible so this spec translates directly to implementation without renaming.

**Source design:** 2560px canvas @ 2x Retina = 1280px viewport. All component measurements in `tokens.md` and `components.md` are at the 1280px (desktop) tier.

---

## Breakpoint tiers

| Tier | Tailwind prefix | Min-width | Max-width | Primary device |
|------|----------------|-----------|-----------|----------------|
| Mobile | _(base)_ | 0px | 767px | Phone portrait, small phone landscape |
| Tablet | `md:` | 768px | 1023px | Tablet portrait, large phone landscape |
| Desktop | `lg:` | 1024px | 1279px | Laptop, tablet landscape |
| Wide | `xl:` | 1280px | — | Desktop monitor (Figma reference viewport) |

### Why these boundaries

- **768px** is the iPad portrait breakpoint and the natural inflection where single-column layouts can gain a second column.
- **1024px** is iPad landscape / laptop minimum. Navigation, multi-column grids, and the glass nav bar switch to their full desktop treatment here.
- **1280px** matches the Figma reference viewport exactly. Designs above 1280px simply expand the background; content width is capped.

---

## Tailwind config

```js
// tailwind.config.js
theme: {
  screens: {
    md: '768px',   // tablet
    lg: '1024px',  // desktop
    xl: '1280px',  // wide (Figma reference)
  },
}
```

> The base (mobile) styles require no prefix — write mobile-first.

---

## Content width cap

The page content area is capped at **1280px** and centred. On `xl:` and above, the content column stays at 1280px while backgrounds (hero images, section fills) remain full-bleed.

```css
.container {
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: var(--space-page-margin); /* scales per breakpoint — see grid.md */
}
```

---

## Navigation mode switch

| Tier | Nav treatment |
|------|--------------|
| Mobile + Tablet | Hamburger menu, off-canvas drawer |
| Desktop + Wide | Full horizontal nav bar (glass, sticky) |

Switch point: **1024px (`lg:`)**.

---

## Typography scale shifts

The Figma type tokens (`text-display-1` at 30px, etc.) are desktop values. Mobile reduces large display sizes to prevent overflow on narrow viewports. See `grid.md` for the full per-tier type scale.

| Token | Mobile | Tablet | Desktop / Wide |
|-------|--------|--------|----------------|
| `text-display-1` | 22px | 26px | 30px |
| `text-display-2` | 18px | 22px | 26px |
| `text-display-3` | 16px | 18px | 22–23px |
| `text-heading-1` | 14px | 14px | 15px |
| `text-body-lg` | 14px | 14px | 14–15px |
| `text-body-md` | 13px | 14px | 14px |
| `text-body-sm` | 12px | 13px | 13px |
| `text-ui-md` | 12px ⚠️ | 12px ⚠️ | 10px ⚠️ |
| `text-ui-sm` | 11px ⚠️ | 11px ⚠️ | 9px ⚠️ |

> ⚠️ `text-ui-md` and `text-ui-sm` are bumped upward on mobile/tablet because their Figma values (10px / 9px) are illegible at small sizes. The Figma values remain flagged pending designer sign-off (see `tokens.md` open flag).

---

## RTL note

Breakpoints and container logic apply identically in both LTR and RTL. Use `padding-inline` (not `padding-left`/`padding-right`) so page margins are symmetric regardless of `dir`. See `bilingual.md`.
