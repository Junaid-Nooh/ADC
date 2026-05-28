# Blocks — ADC Design System

Blocks are **named compositions** of components designed to drop into a wireframe slot. Pick the block that matches the wireframe's section before composing components ad hoc.

All blocks are:
- Token-aware (no hardcoded colors / type sizes / direction classes).
- RTL-correct in both LTR (`en`) and RTL (`ar`) layouts.
- Documented live at `/design-system/blocks` in dev.

---

## Where to find them

| File | Block |
|---|---|
| `frontend/components/PageHero.tsx` | `PageHero` |
| `frontend/components/SectionHeader.tsx` | `SectionHeader` |
| `frontend/components/StatsBar.tsx` | `StatsBar` |
| `frontend/components/CTABanner.tsx` | `CTABanner` |
| `frontend/components/StickySubNav.tsx` | `StickySubNav` |
| `frontend/components/blocks/NewsletterBlock.tsx` | `NewsletterBlock` |
| `frontend/components/blocks/FAQSection.tsx` | `FAQSection` |
| `frontend/components/blocks/LogoMarquee.tsx` | `LogoMarquee` |
| `frontend/components/blocks/CardGrid.tsx` | `CardGrid` |
| `frontend/components/blocks/SearchAndFilters.tsx` | `SearchAndFilters` |
| `frontend/components/blocks/CalendarGrid.tsx` | `CalendarGrid` |
| `frontend/components/blocks/LeadershipGrid.tsx` | `LeadershipGrid` |
| `frontend/components/blocks/VisionMissionPanel.tsx` | `VisionMissionPanel` |
| `frontend/components/blocks/ProgrammeStrip.tsx` | `ProgrammeStrip` |

The barrel export is `frontend/components/blocks/index.ts` — import like:

```ts
import { CardGrid, FAQSection, ProgrammeStrip } from '@/components/blocks';
```

---

## Block catalogue

### `PageHero`

Full-bleed hero used at the top of every inner page.

Props: `eyebrow`, `title`, `body`, `cta`, `secondaryCta`, `breadcrumb`, `size: 'sm' | 'md' | 'full'`, `imageLabel`, `dark`.

Wireframe: every inner page (about.html, join.html, events-calendar.html, …).

### `SectionHeader`

Eyebrow + heading + body, left-aligned. The opener for nearly every section.

Props: `eyebrow`, `title`, `body`, `light`, `size: 'lg' | 'md'`.

### `StatsBar`

Dark / brand / light horizontal stat band, 3-4 stats divided by borders.

Props: `stats: { label, value, desc? }[]`, `variant: 'dark' | 'brand' | 'light'`.

### `CTABanner`

Two-column dark/brand/light banner with heading + optional CTAs.

Props: `eyebrow`, `title`, `body`, `primaryCta`, `secondaryCta`, `variant`.

### `NewsletterBlock`

Heading + inline email input + submit. Dark, brand, or light surface.

Wireframe: every page footer area; events-calendar; home.

### `FAQSection`

Two-column layout: section header + optional "All FAQs" link on the left, accordion on the right.

Wireframe: faqs.html; join.html (lower section).

### `LogoMarquee`

Horizontal logo strip with optional auto-scroll and fading edges.

Wireframe: home.html; about.html; arbitratead.html (Affiliates strip).

### `CardGrid`

Section header + responsive 2/3/4-col grid of `<Card>` (variant: service, event, news, person, affiliate, business).

Wireframe: services.html; events-*.html; news-and-insights.html; directory.html; leadership listings.

### `SearchAndFilters`

Search input + filter chips + sort dropdown + results summary. Client component.

Wireframe: directory.html; events-calendar.html; search.html.

### `CalendarGrid`

Month-view calendar with color-coded `event-type` badges.

Wireframe: events-calendar.html (calendar view).

### `LeadershipGrid`

Person card grid with optional `Board / Executive` tab switcher.

Wireframe: leadership.html; about.html (Board section).

### `VisionMissionPanel`

Full-bleed image + frosted overlay panel + Vision/Mission switcher.

Wireframe: about.html (Vision/Mission section); vision-and-mission.html.

### `ProgrammeStrip`

Alternating two-column image+text sections.

Wireframe: affiliates-hub.html; programme overview pages (chamber-boost.html, market-expansion.html, …).

### `StickySubNav`

Sticky anchor tabs that sit just below the main nav. Used on multi-section pages.

Wireframe: events-calendar.html (Calendar | Upcoming | Past); affiliates-hub.html (anchor jumps).

---

## When wireframes call for something not here

Don't drop to ad-hoc JSX. Either:

1. **Compose** an existing block with a new prop variant, or
2. **Add a new block** with a name that describes the slot (`PartnersGrid`, `DownloadList`, …), under `frontend/components/blocks/`.

Both options should land a demo in `/design-system/blocks` in the same PR.
