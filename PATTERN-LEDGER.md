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
| PageHero | `frontend/components/blocks/PageHero.tsx` | canonical | Home, all affiliate pages, all explore pages, all inner pages | Ken Burns media, word-stagger title (55ms/word), perspective-tilt entrance. Sizes: `sm` (listing/form), `md` (hub/detail), `full` (home/campaign). |
| SectionHeader | `frontend/components/blocks/SectionHeader.tsx` | canonical | Everywhere | Always `mb-12`. Eyebrow: `text-body-md font-light text-brand`. Never uppercase eyebrows. |
| AffiliateHeroSection | `frontend/components/blocks/AffiliateHeroSection.tsx` | canonical | All affiliate deep-dive pages | Glass panel (`backdrop-blur-heavy bg-glass-35 rounded-card`), logo above panel, CTA with `self-start` (never `w-full`). |
| EditorialAboutSection | `frontend/components/blocks/EditorialAboutSection.tsx` | canonical | arbitrateAD, all affiliate deep-dives | Two-col image cluster + body + optional tags + dual CTAs. |
| VisionMissionPanel | `frontend/components/blocks/VisionMissionPanel.tsx` | canonical | SKEA, ADYBC, ADBWC, EFA (all non-arbitrateAD affiliates) | Full-bleed dark, background image + overlay, tab switcher, `text-display-0` title + `text-body-md` body. Never use glass card variant. |
| VisionMissionTab | `frontend/components/blocks/VisionMissionTab.tsx` | canonical | arbitrateAD only | Hardcoded to arbitrateAD translation keys. Do not reuse on other pages. |
| ~~KeyStrengthsTab~~ | _(removed)_ | superseded | — | Removed. arbitrateAD now uses the props-driven `KeyStrengthsSection` (visually identical — same `why-arbitrate-bg.png`, same `accordionSwap` reveal). See Superseded patterns. |
| ImageAccordion | `frontend/components/blocks/ImageAccordion.tsx` | canonical | SKEA, ADYBC, ADBWC, EFA (offerings) | Two-col: left image crossfade + right accordion. Items require `image` path. |
| KeyStrengthsSection | `frontend/components/blocks/KeyStrengthsSection.tsx` | canonical | All affiliate deep-dive pages, Explore → Leadership (governance) + Partners (gov partners) | Dark full-bleed (`bg-section-dark`), glass accordion panel (`bg-glass-30 backdrop-blur-heavy`), per-item background image. Min-height: `section-h-ks` (620px). Never build inline JSX for this section. Accordion reveal uses `transitions.accordionSwap` (symmetric `easeInOut`, 0.4s) for both open and close; never use mismatched open/close timings (causes a snap-back artefact). This is now the single Key Strengths block (the arbitrateAD-only `KeyStrengthsTab` was folded into it). |
| StatsBar | `frontend/components/blocks/StatsBar.tsx` | canonical | All affiliate deep-dive pages, Home | `layout="editorial"` for affiliate pages (light bg, vertical label/value/desc rows). `layout="grid"` for campaign/global pages. `variant="brand"` only for closing/campaign contexts. Always pass `ariaLabel`. |
| LeadershipGrid | `frontend/components/blocks/LeadershipGrid.tsx` | canonical (team-section use superseded by PeopleGrid) | All affiliate deep-dive pages, About Us | Accordion-shell people block. Applies its own `section-y-md` internally. **Superseded by `PeopleGrid` for dedicated people/team sections** — affiliate pages and About Us level up to `PeopleGrid` during harmonization. Keep using it only where the accordion-group behaviour is specifically wanted. |
| PeopleGrid | `frontend/components/blocks/PeopleGrid.tsx` | canonical | Explore → Leadership; future Affiliates team sections | Refined editorial people-grid. `variant="tabbed"` (2+ groups, tab switch with `layoutId` indicator) or `"stacked"` (default). Cards: portrait, name, role, optional bio, `View profile` link, hover lift (`y` only). **Empty-state aware:** a person with no `name` renders a neutral silhouette + role only — never fabricate a name. A group `note` carries "to be announced" copy. Optional `ariaLabel` names the section/tablist without a visible heading. Supersedes `LeadershipGrid` for team/people sections. |
| TimelineSection | `frontend/components/blocks/TimelineSection.tsx` | canonical | Explore → History; any chronological/milestones page | Center vertical track with brand dot markers, alternating sides on desktop, start-edge track on mobile (RTL-safe via logical `ms-*` margins). Optional per-item `image` (degrades to text-only). Stagger reveal, `useReducedMotion()` guard. |
| GlobalLatestNewsEvents | `frontend/components/blocks/GlobalLatestNewsEvents.tsx` | canonical | All affiliate deep-dive pages, Home | Pulls 8 canonical ADCCI events from `common.latestEvents`. Never rebuild the items array inline. Never import `LatestNewsEventsSection` directly on a page. Handles its own `getTranslations` call — no `tCommon` needed on the page. |
| FullBleedGlassSection | `frontend/components/blocks/FullBleedGlassSection.tsx` | canonical | All affiliate deep-dive pages | Ecosystem/network narrative. Full-bleed background, glass content panel. |
| NetworkAffiliatesStrip | `frontend/components/blocks/NetworkAffiliatesStrip.tsx` | canonical | All affiliate deep-dive pages | Shows the OTHER 4 affiliates — not the current page's affiliate. Items accept `desc` (text) or `logoSrc`/`logoAlt`/`logoWidth`/`logoHeight` (logo). |
| CTABanner | `frontend/components/blocks/CTABanner.tsx` | canonical | Global and campaign pages only | `variant="dark"` or `variant="brand"`. Never on affiliate deep-dive pages — use the affiliate CTA inline pattern instead. |
| FAQSection | `frontend/components/blocks/FAQSection.tsx` | canonical | Services, Membership Join, and FAQ page | 2-col layout (5-col header+cta, 7-col accordion). |
| FeatureGrid | `frontend/components/blocks/FeatureGrid.tsx` | canonical | Membership Overview (benefits + how-it-works) | Restrained, **icon-free** grid of titled cards: optional ordinal (`numbered`) or eyebrow + title + body. `columns` 2/3/4. Covers feature/benefit grids **and** no-image numbered step flows — use this where `ProcessStepsSection` (which requires per-step images) does not fit. Token-only, staggered reveal. |
| TestimonialGrid | `frontend/components/blocks/TestimonialGrid.tsx` | canonical | Membership Overview | Quote grid with **honest monogram avatars** (derived initials) — never stock/AI faces. Optional `note` surfaces placeholder disclosure in-UI. Real member quotes/portraits are a HUMAN-TASK. |
| TierCard | `frontend/components/membership/TierCard.tsx` | canonical | Membership Overview, design-system | Membership tier card. Consumes the shared `lib/membership-tiers.ts` source. Pricing is an **honest "to be confirmed" placeholder — never a number**. Recommended tier → brand border + `Badge variant="brand"`; CTA preselects the tier on Join via `?tier=`. Supersedes the prior inline ad-hoc tier cards on the old `/membership` page (removed). |
| EconomicOutlookSection | `frontend/components/blocks/EconomicOutlookSection.tsx` | canonical | Home | Glass report icon carousel with SVG connector animation. |
| ProcessStepsSection | `frontend/components/blocks/ProcessStepsSection.tsx` | canonical | arbitrateAD, any page with step images | Requires `steps[].image` (real path). Skip entirely if step images don't exist. |
| ProgrammeStrip | `frontend/components/blocks/ProgrammeStrip.tsx` | canonical | Services, Membership | Repeating 2-col sections, alternating image side, features list. |
| AsymmetricImageGrid | `frontend/components/blocks/AsymmetricImageGrid.tsx` | canonical | Affiliate CTA inline section | 3-image asymmetric grid (left portrait + top-right landscape + bottom-right landscape). |
| TwoColumnBodySection | `frontend/components/blocks/TwoColumnBodySection.tsx` | canonical | About Us intro | Animated intro paragraph split, two columns. |
| OurJourneySection | `frontend/components/blocks/OurJourneySection.tsx` | canonical | About Us | Timeline/journey with dual images. |
| HomeAboutSection | `frontend/components/blocks/HomeAboutSection.tsx` | canonical | Home only | 6-tab feature section with image + text per tab, word-stagger title swap, image crossfade. |
| CardGrid | `frontend/components/blocks/CardGrid.tsx` | canonical | Services, Events, and any content listing | Variants: `service`, `event`, `news`, `person`, `affiliate`, `business`. Columns: 2, 3, or 4. |
| NewsletterBlock | `frontend/components/blocks/NewsletterBlock.tsx` | canonical | Any closing or mid-page newsletter capture | Variants: `dark`, `brand`, `light`. |
| BEIReportsSection | `frontend/components/blocks/BEIReportsSection.tsx` | canonical | Home, Grow Insights | 2-col sticky header + scrolling report cards with badges. |

---

## Templates

| Template | File | Status | Use when |
|---|---|---|---|
| DetailPageTemplate | `frontend/components/templates/DetailPageTemplate.tsx` | canonical | Single-focus inner pages with optional closing CTA (Services, Join, event detail) |
| ListingPageTemplate | `frontend/components/templates/ListingPageTemplate.tsx` | canonical | Filter + cards + pagination pages (Events, News, Directory, Reports) |
| HubPageTemplate | `frontend/components/templates/HubPageTemplate.tsx` | canonical | Multi-section hub pages with optional sticky anchor nav (Grow, Membership, Affiliates hub) |
| FormPageTemplate | `frontend/components/templates/FormPageTemplate.tsx` | canonical | Form + optional side panel pages (Contact, Application). Now also accepts `children` rendered full-width below the form, before the footer (FAQ, CTA). Live cross-column state (form ↔ side panel) is shared via a page-level client context provider wrapping the template — template stays generic. Demo: `/design-system/templates/membership-application`. |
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

---

## Composition rules (pattern rules, not components)

| Rule | Defined in | Status | Description |
|---|---|---|---|
| Affiliate CTA inline | `.claude/rules/page-building-process.md` | canonical | `AsymmetricImageGrid` + `SectionHeader` + `Button variant="outline-dark"` + `TextLink direction="start"`. Used on all affiliate pages instead of `CTABanner`. |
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
