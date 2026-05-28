# Page templates — ADC Design System

Templates are the highest layer of the design system. Each is a **page-level shell** that wraps `Navbar` + `Footer` around a hero + slot for blocks/content, designed to match a recurring page type from the sitemap.

When you're building a new page from a wireframe, **start here**. If a template fits, your page file should be ~20-30 lines of content props + slotted blocks.

---

## Where they live

`frontend/components/templates/` with a barrel export at `frontend/components/templates/index.ts`:

```ts
import {
  DetailPageTemplate,
  ListingPageTemplate,
  HubPageTemplate,
  FormPageTemplate,
  ContentPageTemplate,
} from '@/components/templates';
```

Live demos: `/design-system/templates/{detail,listing,hub,form,content}` in dev.

---

## Template catalogue

### `DetailPageTemplate`

Pattern: `Navbar → PageHero → main slot → optional closing CTABanner → Footer`.

Use for: affiliate detail (arbitratead.html, skea.html, …), programme detail (chamber-boost.html, market-expansion.html, …), news article pages.

### `ListingPageTemplate`

Pattern: `Navbar → PageHero (size=sm) → optional filters slot → main slot → optional pagination slot → Footer`.

Use for: events-calendar.html, upcoming-events.html, past-events.html, news-and-insights.html, publications.html, reports.html, directory.html, search.html.

### `HubPageTemplate`

Pattern: `Navbar → PageHero → optional StickySubNav → main slot → optional closing CTABanner → Footer`.

Use for: affiliates-hub.html, connect-and-grow.html, programmes overview, events-calendar.html (when sub-navigated).

### `FormPageTemplate`

Pattern: `Navbar → PageHero (size=sm) → 2-col (form slot + optional side panel slot) → Footer`.

Use for: contact.html, join-apply.html, sponsorship-opportunities.html.

### `ContentPageTemplate`

Pattern: `Navbar → PageHero → main slot → Footer`.

Use for: about.html, chairmans-message.html, our-history.html, vision-and-mission.html, leadership.html, partners.html.

---

## Hero props (shared across templates)

```ts
interface HeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href?: string };           // (DetailPageTemplate / HubPageTemplate)
  secondaryCta?: { label: string; href?: string };  // PageHero supports this directly
  breadcrumb?: { label: string; href?: string }[];
  imageLabel?: string;
}
```

All values must come from `t('key')` — never hardcode strings.

---

## Adding a new template

Templates should be additive only — adding a new page type rather than replacing an existing one. New templates need:

1. A page type from the sitemap that doesn't fit an existing template.
2. A name that describes the page-type, not the implementation (`MagazinePageTemplate`, not `TwoColWithSidebarTemplate`).
3. A demo route under `/design-system/templates/<slug>`.
4. An entry in `templates/index.ts` and this catalogue.

The point of templates is that **they are few**. Five templates cover 44 pages; resist creating a sixth unless it's truly a new page type.
