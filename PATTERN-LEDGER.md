# PATTERN-LEDGER.md — Shared Patterns, Blocks, and Elevations

A living registry of canonical patterns, reusable blocks, and proposed elevations. Every section appends to this file. New patterns are added when a section creates a block or codifies a composition rule. Supersession flags mark when a new entry replaces or improves on an older one.

**Statuses:**
- `canonical` — production-grade, used in reference pages, do not deviate without a new ledger entry
- `proposed` — not yet implemented; first section to need it should implement and flip to canonical
- `superseded` — an older pattern replaced by a better one (kept for history)

---

## Blocks

| Pattern | File | Status | Used in | Notes |
|---|---|---|---|---|
| PageHero | `frontend/components/blocks/PageHero.tsx` | canonical | Home, all affiliate pages, all explore pages, all inner pages | Ken Burns media, word-stagger title (55ms/word), perspective-tilt entrance. Sizes: `sm` (listing/form), `md` (hub/detail), `full` (home/campaign). **Always pass a real `imageSrc` (or `videoSrc`)** — without one it falls back to the grey hatch placeholder (the prime wireframe signal). On a dark hero the primary CTA auto-renders solid (`brand`) and the secondary `outline-light` (never ghost-on-dark). `HubPageTemplate`/`FormPageTemplate` `HeroProps` pass `imageSrc` through. |
| SectionHeader | `frontend/components/blocks/SectionHeader.tsx` | canonical | Everywhere | Always `mb-12`. Eyebrow: `text-body-md font-light text-brand`. Never uppercase eyebrows. |
| AffiliateHeroSection | `frontend/components/blocks/AffiliateHeroSection.tsx` | canonical | All affiliate deep-dive pages | Glass panel (`backdrop-blur-heavy bg-glass-35 rounded-card`), logo above panel, CTA with `self-start` (never `w-full`). |
| EditorialAboutSection | `frontend/components/blocks/EditorialAboutSection.tsx` | canonical | arbitrateAD, all affiliate deep-dives | Two-col image cluster + body + optional tags + dual CTAs. |
| VisionMissionPanel | `frontend/components/blocks/VisionMissionPanel.tsx` | canonical | SKEA, ADYBC, ADBWC, EFA (all non-arbitrateAD affiliates) | Full-bleed dark, background image + overlay, tab switcher, `text-display-0` title + `text-body-md` body. Never use glass card variant. |
| VisionMissionTab | `frontend/components/blocks/VisionMissionTab.tsx` | canonical | arbitrateAD only | Hardcoded to arbitrateAD translation keys. Do not reuse on other pages. |
| ~~KeyStrengthsTab~~ | _(removed)_ | superseded | — | Removed. arbitrateAD now uses the props-driven `KeyStrengthsSection` (visually identical — same `why-arbitrate-bg.png`, same `accordionSwap` reveal). See Superseded patterns. |
| ImageAccordion | `frontend/components/blocks/ImageAccordion.tsx` | canonical | SKEA, ADYBC, ADBWC, EFA (offerings) | Two-col: left image crossfade + right accordion. Items require `image` path. |
| KeyStrengthsSection | `frontend/components/blocks/KeyStrengthsSection.tsx` | canonical | All affiliate deep-dive pages, Explore → Leadership (governance) + Partners (gov partners) | Dark full-bleed (`bg-section-dark`), glass accordion panel (`bg-glass-30 backdrop-blur-heavy`), per-item background image. Min-height: `section-h-ks` (620px). Never build inline JSX for this section. Accordion reveal uses `transitions.accordionSwap` (symmetric `easeInOut`, 0.4s) for both open and close; never use mismatched open/close timings (causes a snap-back artefact). This is now the single Key Strengths block (the arbitrateAD-only `KeyStrengthsTab` was folded into it). |
| StatsBar | `frontend/components/blocks/StatsBar.tsx` | canonical | All affiliate deep-dive pages, Home, Membership | `layout="editorial"` (light bg, vertical label/value/desc rows). `layout="centered"` — oversized `text-display-jumbo` numbers centered with label beneath, count-up-on-scroll (reduced-motion → static); the world-class treatment for a small set of punchy headline stats (use on Membership). `layout="grid"` for campaign/global pages. Avoid the grey `grid`+`light` band as a SaaS tell. `variant="brand"` only for closing/campaign contexts. Always pass `ariaLabel`. |
| LeadershipGrid | `frontend/components/blocks/LeadershipGrid.tsx` | canonical (team-section use superseded by PeopleGrid) | All affiliate deep-dive pages, About Us | Accordion-shell people block. Applies its own `section-y-md` internally. **Superseded by `PeopleGrid` for dedicated people/team sections** — affiliate pages and About Us level up to `PeopleGrid` during harmonization. Keep using it only where the accordion-group behaviour is specifically wanted. |
| PeopleGrid | `frontend/components/blocks/PeopleGrid.tsx` | canonical | Explore → Leadership; future Affiliates team sections | Refined editorial people-grid. `variant="tabbed"` (2+ groups, tab switch with `layoutId` indicator) or `"stacked"` (default). Cards: portrait, name, role, optional bio, `View profile` link, hover lift (`y` only). **Empty-state aware:** a person with no `name` renders a neutral silhouette + role only — never fabricate a name. A group `note` carries "to be announced" copy. Optional `ariaLabel` names the section/tablist without a visible heading. Supersedes `LeadershipGrid` for team/people sections. |
| TimelineSection | `frontend/components/blocks/TimelineSection.tsx` | canonical | Explore → History; any chronological/milestones page | Center vertical track with brand dot markers, alternating sides on desktop, start-edge track on mobile (RTL-safe via logical `ms-*` margins). Optional per-item `image` (degrades to text-only). Stagger reveal, `useReducedMotion()` guard. |
| GlobalLatestNewsEvents | `frontend/components/blocks/GlobalLatestNewsEvents.tsx` | canonical | All affiliate deep-dive pages, Home | Pulls 8 canonical ADCCI events from `common.latestEvents`. Never rebuild the items array inline. Never import `LatestNewsEventsSection` directly on a page. Handles its own `getTranslations` call — no `tCommon` needed on the page. |
| FullBleedGlassSection | `frontend/components/blocks/FullBleedGlassSection.tsx` | canonical | All affiliate deep-dive pages | Ecosystem/network narrative. Full-bleed background, glass content panel. |
| NetworkAffiliatesStrip | `frontend/components/blocks/NetworkAffiliatesStrip.tsx` | canonical | All affiliate deep-dive pages | Shows the OTHER 4 affiliates — not the current page's affiliate. Items accept `desc` (text) or `logoSrc`/`logoAlt`/`logoWidth`/`logoHeight` (logo). |
| ClosingCTASection | `frontend/components/blocks/ClosingCTASection.tsx` | canonical | **Standard closing CTA, site-wide** (Membership, Grow + all sub-pages, What's On, Contact, …) | The editorial end-of-page CTA: `AsymmetricImageGrid` (image collage) + `SectionHeader size="xl"` + a `solid-dark` primary `<Button>` + a secondary `<TextLink>` (`direction="end"`) in a `gap-4` group — never two equal-weight buttons — `section-y-lg`, `z-[20] bg-surface`. Props mirror `CTABanner` minus `variant`, plus optional `images: [string,string,string]` (defaults to a reused trio — override per page; bespoke imagery is a HUMAN-TASK). Templates render `closingCta` through this. Promotes the previously hand-built affiliate inline CTA to a real block. |
| CTABanner | `frontend/components/blocks/CTABanner.tsx` | canonical (dark variant retired) | `light` / `brand` colored bands only (directory, faq, services) | **Do not use the flat-black `dark` variant for closing CTAs — use `ClosingCTASection`.** `variant="brand"`/`"light"` remain valid as deliberate colored accent moments. The `dark` default is retired site-wide (migrated 2026-06-14). |
| FAQSection | `frontend/components/blocks/FAQSection.tsx` | canonical | Services, Membership Join, and FAQ page | 2-col layout (5-col header+cta, 7-col accordion). |
| FeatureGrid | `frontend/components/blocks/FeatureGrid.tsx` | canonical | (no-image numbered step flows) | Restrained grid of titled cards: optional ordinal (`numbered`) or eyebrow + title + body, plus an optional per-item `icon` (a single brand-tinted line-icon `text-brand` above the title; ignored when `numbered`). `columns` 2/3/4. Cards now lift via `bg-surface shadow-card` (no hairline). **Per the anti-SaaS composition rule, a 4-equal-box benefit grid is no longer the first reach — prefer `EditorialIndex`.** Still canonical for genuine grids and no-image numbered step flows where `ProcessStepsSection` (which requires per-step images) does not fit. Token-only, staggered reveal. |
| EditorialIndex | `frontend/components/blocks/EditorialIndex.tsx` | canonical | Membership Overview (benefits) | The anti-SaaS editorial alternative to a 4-box benefit grid: full-width rows separated by internal hairline rules, each pairing an oversized faint ordinal + a single brand-tinted `icon` with a `text-display-3` title and a body column. Borderless by design (the only lines are row rules, which are allowed). `header` + `items: {title, body, icon?}` + `numbered` (default true). Token-only, RTL-safe, staggered reveal, reduced-motion guarded. Does **not** supersede `FeatureGrid` (grids still win for some content). |
| TestimonialGrid | `frontend/components/blocks/TestimonialGrid.tsx` | canonical | Membership Overview | Quote grid with **honest monogram avatars** (derived initials) — never stock/AI faces. Cards lift via `bg-surface shadow-card` (no hairline). Optional `note` surfaces placeholder disclosure in-UI. Real member quotes/portraits are a HUMAN-TASK. |
| TierCard | `frontend/components/membership/TierCard.tsx` | canonical | Membership Overview, design-system | Membership tier card. Consumes the shared `lib/membership-tiers.ts` source. Pricing is an **honest "to be confirmed" placeholder — never a number**, rendered as a **quiet caption**, never a filled slab — the tier name + feature list lead. Cards lift via surface + shadow: standard → `bg-surface shadow-card`; recommended → `bg-surface-raised border-brand ring-1 ring-brand/20 shadow-card-hover` (the brand border is accent/identity, not a hairline) + `Badge variant="brand"`. CTA preselects the tier on Join via `?tier=`. The `#tiers` section no longer carries a `bg-scrim-5` band (cards lift against the `bg-page` floor). |
| ReceiptPanel | `frontend/components/blocks/ReceiptPanel.tsx` | canonical | Membership Join (summary side panel) | The anti-SaaS alternative to a "card-in-a-card dashboard sidebar": one calm `bg-surface-raised shadow-card-hover` ticket surface — monogram chip + selection above a dashed tear-line (notch punch-outs use `bg-page`), then a connected vertical "what to expect" sequence, then a `footerSlot`. Props: `eyebrow`, `title`, `badge`, `caption`, `stepsTitle`, `steps`, `footerSlot`, `perforated`. Assumes a `bg-page` floor (for the notch effect). `MembershipSummaryPanel` is the membership data wrapper that composes it. |
| EconomicOutlookSection | `frontend/components/blocks/EconomicOutlookSection.tsx` | canonical | Home | Glass report icon carousel with SVG connector animation. |
| ProcessStepsSection | `frontend/components/blocks/ProcessStepsSection.tsx` | canonical | arbitrateAD, Membership "How to Join", any page with step images | Requires `steps[].image` (real path). Big ordinal + dot-line + image + title + body. Built on the shared `Carousel`, so it renders **bottom-start nav arrows** automatically (later steps are always reachable — no more cut-off-with-no-affordance). Self-fetches nav aria-labels via `useTranslations('common').carousel.*` — pages pass only eyebrow/title/steps. Skip the section if step images don't exist. |
| ProgrammeStrip | `frontend/components/blocks/ProgrammeStrip.tsx` | canonical | Services, Membership | Repeating 2-col sections, alternating image side, features list. |
| AsymmetricImageGrid | `frontend/components/blocks/AsymmetricImageGrid.tsx` | canonical | Affiliate CTA inline section | 3-image asymmetric grid (left portrait + top-right landscape + bottom-right landscape). |
| TwoColumnBodySection | `frontend/components/blocks/TwoColumnBodySection.tsx` | canonical | About Us intro | Animated intro paragraph split, two columns. |
| OurJourneySection | `frontend/components/blocks/OurJourneySection.tsx` | canonical | About Us | Timeline/journey with dual images. |
| HomeAboutSection | `frontend/components/blocks/HomeAboutSection.tsx` | canonical | Home only | 6-tab feature section with image + text per tab, word-stagger title swap, image crossfade. |
| CardGrid | `frontend/components/blocks/CardGrid.tsx` | canonical | Services, Events, and any content listing | Variants: `service`, `event`, `news`, `person`, `affiliate`, `business`. Columns: 2, 3, or 4. Underlying `Card` cards lift via `bg-card shadow-card hover:shadow-card-hover` (no hairline edge). Items accept `imageSrc` — `Card` renders `next/image` when set, else the labelled hatch placeholder. On a finished page every card carries a real `imageSrc` (or, for a non-listing benefit grid, use `FeatureGrid` with an `icon`). |
| NewsletterBlock | `frontend/components/blocks/NewsletterBlock.tsx` | canonical | Any closing or mid-page newsletter capture | Variants: `dark`, `brand`, `light`. |
| BEIReportsSection | `frontend/components/blocks/BEIReportsSection.tsx` | canonical | Home, Grow Insights | 2-col sticky header + scrolling report cards with badges. |

---

## Templates

| Template | File | Status | Use when |
|---|---|---|---|
| DetailPageTemplate | `frontend/components/templates/DetailPageTemplate.tsx` | canonical | Single-focus inner pages. `closingCta` renders via `ClosingCTASection` (no `variant`; optional `images`). |
| ListingPageTemplate | `frontend/components/templates/ListingPageTemplate.tsx` | canonical | Filter + cards + pagination pages (Events, News, Directory, Reports) |
| HubPageTemplate | `frontend/components/templates/HubPageTemplate.tsx` | canonical | Multi-section hub pages with optional sticky anchor nav (Grow, Membership, Affiliates hub). Optional `heroSize` (`sm`/`md`/`full`, default `md`) — use `full` for an immersive landing hero. `closingCta` renders via `ClosingCTASection`. |
| FormPageTemplate | `frontend/components/templates/FormPageTemplate.tsx` | canonical | Form + optional side panel pages (Contact, Application). Optional `heroSize` (default `sm`; `md` for a more immersive form-page hero). Now also accepts `children` rendered full-width below the form, before the footer (FAQ, CTA). Live cross-column state (form ↔ side panel) is shared via a page-level client context provider wrapping the template — template stays generic. Demo: `/design-system/templates/membership-application`. |
| ContentPageTemplate | `frontend/components/templates/ContentPageTemplate.tsx` | canonical + proposed elevation | Minimal Navbar + PageHero + children + Footer. **Proposed:** add optional `closingCta?: CTABannerProps` prop to match `DetailPageTemplate`. |

---

## Primitives

| Primitive | File | Status | Notes |
|---|---|---|---|
| FadeUp | `frontend/components/primitives/FadeUp.tsx` | canonical | Default scroll-reveal for single elements. Uses `transitions.modal`. Respects `useReducedMotion()`. Viewport: `{ once: true, margin: '-80px 0px' }`. |
| Stepper | `frontend/components/form/Stepper.tsx` | canonical | Generic multi-step progress indicator. Animated `layoutId` active fill (`spring`; instant under reduced-motion). Visited steps clickable via `onStepClick`. RTL-safe (logical spacing only), `aria-current="step"`, 44px hit areas. Reused by the membership application form; ready for Contact. |
| FormField | `frontend/components/form/FormField.tsx` | canonical | Hook-free label + control + error/hint composite. Render-prop wires `id`/`aria-invalid`/`aria-describedby` onto any control (`Input`/`Select`/`Textarea`/custom upload). Server- or client-safe. |
| useMultiStepForm | `frontend/components/form/useMultiStepForm.ts` | canonical | Generic config-driven step state machine (`useReducer`): step index, values, per-field errors (i18n keys), touched, submitted. `next()` validates only the current step and gates advance; `back()`/`goTo()` move among visited steps. Domain-agnostic — pass a step/field/validator config. |
| form-validation | `frontend/lib/form-validation.ts` | canonical | Dependency-free validators (`required`, `email`, `phone`, `fileRequired`, `firstError`). Each returns an **i18n key** or `undefined`, never a literal message — the form resolves the key with `t()`. No zod. |
| membership-tiers | `frontend/lib/membership-tiers.ts` | canonical | Single source of truth for the 3 membership tiers (ids/order/recommended/feature keys). Holds no prices and no labels — pricing is TBC; labels are i18n keys resolved at render. Consumed by the Overview `TierCard`s and the Join form's tier select + summary. |
| CarouselNav | `frontend/components/primitives/CarouselNav.tsx` | canonical | Always bottom-start of carousel section, in its own row after the content. View-all CTA always top-end of the header row. Never in a header row or gutter column. |
| Container | `frontend/components/primitives/Container.tsx` | canonical | `size="default"` (page-x), `"narrow"` (max-w-3xl), `"wide"` (max-w-1440px), `"full"`. |
| Section | `frontend/components/primitives/Section.tsx` | canonical | `padding="sm|md|lg|none"`, `background="none|surface|muted|dark|brand"`. |
| Stack | `frontend/components/primitives/Stack.tsx` | canonical | Flexbox layout primitive. |
| Grid | `frontend/components/primitives/Grid.tsx` | canonical | CSS Grid layout primitive with responsive cols. |
| MembershipIcons | `frontend/components/icons/MembershipIcons.tsx` | canonical | Restrained line-icon set for benefit cards (`PolicyAdvocacyIcon`, `MarketAccessIcon`, `NetworkingIcon`, `ExclusiveServicesIcon`). `currentColor` stroke (parent sets colour, e.g. `text-brand`), `aria-hidden` (decorative — no i18n), symmetric (no RTL handling), `size` prop (default 28). The home for any future system icons. |

---

## Composition rules (pattern rules, not components)

| Rule | Defined in | Status | Description |
|---|---|---|---|
| Standard closing CTA | `frontend/components/blocks/ClosingCTASection.tsx` | canonical | Every page's end-of-page CTA uses `ClosingCTASection` (image collage + heading + buttons). The flat-black `CTABanner` dark variant is retired for this purpose. `CTABanner` `brand`/`light` survive only as deliberate colored accent bands. |
| Affiliate CTA inline | `.claude/rules/page-building-process.md` | superseded by `ClosingCTASection` | Was hand-built `AsymmetricImageGrid` + `SectionHeader` + `Button` + `TextLink` inline. Now codified as the `ClosingCTASection` block — affiliate pages may migrate to it. |
| Post-hero z-[20] wrapper | `.claude/rules/global-line-depth.md` | canonical | All post-hero content on non-home pages wraps in `<div className="relative z-[20] bg-surface">`. Footer goes inside. Hero and Navbar stay outside. |
| SectionHeader mb-12 | `.claude/rules/design-system.md` | canonical | Every `SectionHeader` carries `mb-12` unless it is in a side-by-side grid column (where column gap defines the rhythm). |
| Button group gap-4 | `.claude/rules/design-system.md` | canonical | Any `flex` row of two or more `Button`/`TextLink` elements uses `gap-4`. No other value. |
| Carousel section layout | `.claude/rules/design-system.md` | canonical | Three zones: header row (title start, view-all end), content row (full-width carousel), footer row (`CarouselNav` start). Never put nav in header row. |
| Stagger container viewport | `.claude/rules/animation.md` | canonical | All scroll-triggered `motion.div` use `viewport: { once: true, margin: '-80px 0px' }`. |
| No section border dividers | `.claude/rules/design-system.md` | canonical | Never `border-b` or `border-t` on `<section>` or wrapper `<div>`. Rhythm via spacing + background contrast only. |
| Affiliate NetworkAffiliatesStrip exclusion | `.claude/rules/page-building-process.md` | canonical | Strip shows OTHER affiliates, not the current page's. Each affiliate explicitly lists the 4 others. |
| One getTranslations per page | `.claude/rules/page-building-process.md` | canonical | Affiliate pages make a single `getTranslations({ locale, namespace: '{slug}' })` call. `GlobalLatestNewsEvents` handles its own. No `tCommon` on page unless explicitly needed for non-carousel keys. |
| No arrows in button label strings | `.claude/rules/page-building-process.md` | canonical | Button label translation keys are plain text. `→`, `←`, `↗` are JSX children, not string content. |
| Cross-slot form state via page provider | `frontend/components/membership/MembershipFormProvider.tsx` | canonical | When a form and a live summary live in separate template slots (`formSlot`/`sidePanelSlot`), share state via a client context provider at the **page** level wrapping the template. The template never sees the context. Tier preselect is read from `searchParams` on the **server** and seeded into the provider — never `useSearchParams` (avoids the Suspense/static-prerender bailout). |
| Imagery & iconography finish | `docs/design-system/page-generation-cookbook.md` | canonical | Every hero gets a real `imageSrc`/`videoSrc` (never the grey placeholder); every feature/benefit/outcome card carries a real image or a single brand-tinted icon (never a bare text box); metadata (pricing/fees) is a quiet caption, not a slab; hero CTAs legible on the image (solid primary, `outline-light` secondary on dark). Enforced by the cookbook's wireframe test + Definition of Done. |
| Surface hierarchy / elevation | `.claude/rules/design-system.md`, `DESIGN-LANGUAGE.md` | canonical | Cards lift via **surface contrast + soft token shadow, not hairline borders** (the prime wireframe tell). Floor `bg-page` (#F7F7F8) on template `<main>`; cards `bg-surface` (#FFF); featured `bg-surface-raised` (#FCFCFD); `shadow-card` resting / `shadow-card-hover` hover. Hairlines stay only on form inputs + internal separators (row rules, `divide-y`, accordion dividers); accent `border-brand` is identity, not a hairline. `bg-scrim-5` retired as a card-lift band (grey-on-offwhite reads SaaS). Tokens added 2026-06-14 in `globals.css`: `--color-page`, `--color-surface-raised`. |

---

## Proposed elevations (not yet implemented)

| Pattern | File to modify | Status | Description |
|---|---|---|---|
| ContentPageTemplate closingCta | `frontend/components/templates/ContentPageTemplate.tsx` | proposed | Add optional `closingCta?: CTABannerProps` prop to match `DetailPageTemplate`. Implement in whichever section first needs a closing CTA on a ContentPageTemplate page. |

---

## Superseded patterns

| Pattern | Superseded by | Status | Notes |
|---|---|---|---|
| LeadershipGrid (for people/team sections) | `PeopleGrid` | partial | `PeopleGrid` is the refined editorial people-grid (tabbed/stacked, empty-state aware). `LeadershipGrid` stays canonical only where its accordion-group shell is specifically wanted. Harmonization should migrate affiliate team sections and About Us leadership to `PeopleGrid`. |
| KeyStrengthsTab (arbitrateAD-only, hardcoded keys) | `KeyStrengthsSection` | complete | Removed 2026-06-13. arbitrateAD migrated to the props-driven `KeyStrengthsSection`; visually identical (same background image and `accordionSwap` reveal), one fewer near-duplicate block. |
