# TRIAGE.md — Page Status Registry

Every public route classified. Updated as sections are polished.

**Status legend:**
- `polished` — production-quality, reference-grade
- `half-baked` — wired but content-thin, design not fully elevated, or template-only scaffold
- `stub` — minimal scaffold (< ~50 lines or hero+about+CTA only), not yet built out

All page files live under `frontend/app/[locale]/`. All wireframes live under `docs/wireframes/v2.2/` (fall back to `v2/` if a v2.2 file is missing).

---

## Polished

| Page file | URL | Template | Notes |
|---|---|---|---|
| `page.tsx` | `/` | None (direct composition) | Reference page. 12 sections. Full i18n, animated. |
| `affiliates/page.tsx` | `/affiliates` | None (direct composition) | Affiliates hub. 7 spotlight sections, sticky anchor nav. |
| `affiliates/arbitratead/page.tsx` | `/affiliates/arbitratead` | None (direct composition) | Reference page. Canonical affiliate deep-dive pattern. |
| `affiliates/skea/page.tsx` | `/affiliates/skea` | None (direct composition) | Full affiliate deep-dive. Uses VisionMissionPanel, ImageAccordion. |
| `affiliates/adybc/page.tsx` | `/affiliates/adybc` | None (direct composition) | Full affiliate deep-dive. |
| `affiliates/adbwc/page.tsx` | `/affiliates/adbwc` | None (direct composition) | Full affiliate deep-dive. |
| `affiliates/efa/page.tsx` | `/affiliates/efa` | None (direct composition) | Full affiliate deep-dive. |
| `explore/about-us/page.tsx` | `/explore/about-us` | None (direct composition) | Reference page. Chairman section, Vision block, Journey, Leadership. |
| `explore/history/page.tsx` | `/explore/history` | None (direct composition) | Elevated (section 01). `TimelineSection` block (signature moment); EditorialAbout, glass CTA, stats. Milestone images pending (text-only). |
| `explore/leadership/page.tsx` | `/explore/leadership` | None (direct composition) | Elevated (section 01). Tabbed `PeopleGrid` (Board/Executive) with honest empty states; governance committees; CTA. Names/photos pending. |
| `explore/partners/page.tsx` | `/explore/partners` | None (direct composition) | Elevated (section 01). Numbered editorial Global Chamber Network; marquee, gov partners, stats. Logos/imagery pending. |

---

## Half-baked

Pages that are wired and render but need design elevation, content depth, or block-level refinement.

| Page file | URL | Template | Wireframe | Key gaps |
|---|---|---|---|---|
| `services/page.tsx` | `/services` | `DetailPageTemplate.tsx` | (check v2.2) | ServicesFilterSection, testimonials, FAQs present — needs design elevation |
| `membership/join/page.tsx` | `/membership/join` | `DetailPageTemplate.tsx` | (check v2.2) | Benefits, tiers, process, FAQs present — needs design elevation |
| `whats-on/events/page.tsx` | `/whats-on/events` | `HubPageTemplate.tsx` | `v2.2/whats-on-events.html` | **Refactored 2026-06-15 → editorial template family.** Reclassified as a **hub** (`HubPageTemplate` + sticky anchors: Upcoming/Past/By the numbers). `LeadStory` headline + upcoming `EditorialCardGrid` + dark `StatsBar` + past `EditorialIndex` agenda + template `closingCta`. Variant-driven via `lib/editorial-variants.ts`. Atmospheric event imagery + real feed/filtering are HUMAN-TASKs. |
| `whats-on/events/upcoming/page.tsx` | `/whats-on/events/upcoming` | `ListingPageTemplate.tsx` | `v2.2/whats-on-events-upcoming.html` | **Refactored 2026-06-15 → editorial template family.** Full upcoming calendar via `EditorialCardGrid` (events variant: date/type/location). Imagery + feed are HUMAN-TASKs. |
| `whats-on/events/past/page.tsx` | `/whats-on/events/past` | `ListingPageTemplate.tsx` | `v2.2/whats-on-events-past.html` | Elevated (Slice 04); **family-aligned 2026-06-15** — retains `EditorialIndex` as the events variant's date-led archive agenda (year-grouped; a content-driven module, not a fork). Imagery + feed are HUMAN-TASKs. |
| `whats-on/events/abu-dhabi-business-week/page.tsx` | `/whats-on/events/abu-dhabi-business-week` | `DetailPageTemplate.tsx` | — | New (Slice 04). Representative event detail: recap prose + sticky `EventDetailMeta` (upcoming variant). Real registration URL + per-event content are HUMAN-TASKs. |
| `whats-on/news/adcci-singapore-mou/page.tsx` | `/whats-on/news/adcci-singapore-mou` | `DetailPageTemplate.tsx` | — | New (Slice 04). Representative news article via `ArticleBody`. Sample article copy + imagery are HUMAN-TASKs. |
| `grow/page.tsx` | `/grow` | — (redirect) | — | Nav parent only; redirects to `/grow/connect` (the merged Connect & Grow landing). |
| `grow/innovate/member-privileges/page.tsx` | `/grow/innovate/member-privileges` | `DetailPageTemplate.tsx` | `v2.2/grow-innovate-chamber-boost.html` (closest) | Elevated (sub-run 3c). Programme-detail composition: `EditorialAboutSection` programme intro (two-image, fact tags) + `KeyStrengthsSection` partner catalogue (glass accordion, honest "Coming Soon" tags) + `ProcessStepsSection` access steps + "For Organisations" audience-pivot close. Imagery + live partner catalogue are HUMAN-TASKs. |
| `grow/connect/trade-missions/page.tsx` | `/grow/connect/trade-missions` | `ListingPageTemplate.tsx` | `v2.2/grow-connect.html` | Elevated (sub-run 3b). Missions calendar via `OpportunityListing` (image `OpportunityCard`s, status filter) + `ProcessFlow` what-to-expect + `RequestInterestForm`. Illustrative samples (no confirmed dates) behind `IllustrativeNotice`; mission imagery + real calendar are HUMAN-TASKs. |
| `grow/ecosystem/business-councils/page.tsx` | `/grow/ecosystem/business-councils` | `DetailPageTemplate.tsx` | `v2.2/grow-ecosystem-business-councils.html` | Elevated (sub-run 3e). **Content corrected** — reframed to the 23 *international/foreign* business councils (FDI bridges, by region), replacing the fabricated sector list (verified vs ADCCI live site). `EditorialAboutSection` + editorial `StatsBar` + `KeyStrengthsSection` (5 regions) + new `DirectoryGrid` (verified councils + monogram placeholders). Full 23-name list, real logos, hero/region imagery are HUMAN-TASKs. |
| `grow/shape-policy/page.tsx` | `/grow/shape-policy` | `HubPageTemplate.tsx` | `v2.2/grow-shape-policy.html` | Elevated (sub-run 3a). `ProgrammeCluster` (Agenda lead + Working Groups + Councils) + `EditorialIndex` "our role". Hero/lead imagery are atmospheric placeholders (HUMAN-TASK). |
| `grow/shape-policy/working-groups/page.tsx` | `/grow/shape-policy/working-groups` | `DetailPageTemplate.tsx` | `v2.2/grow-shape-policy-working-groups.html` | Elevated (sub-run 3e). Programme-detail composition: `EditorialAboutSection` + `KeyStrengthsSection` (real sector groups from ADCCI live site, framed as 17 active) + `ProcessStepsSection` how-to-join. Confirmed count + full named list, imagery are HUMAN-TASKs. |
| `grow/connect/page.tsx` | `/grow/connect` | `HubPageTemplate.tsx` | `v2.2/grow-connect.html` | Elevated (sub-run 3a). The merged **Connect & Grow landing** (absorbed the former `/grow` section overview; `/grow` now redirects here). `ProgrammeCluster` (Connect services → leaves) + `EditorialIndex` who-it's-for + editorial `StatsBar`. Full star-motif crosshair hero (H+V beams). Hero/lead imagery + stats are placeholders (HUMAN-TASK). |
| `grow/connect/matchmaking/page.tsx` | `/grow/connect/matchmaking` | `DetailPageTemplate.tsx` | `v2.2/grow-connect-matchmaking.html` | Elevated (sub-run 3b). Editorial `ProcessFlow` how-matchmaking-works + `RequestInterestForm` request-a-match (no listing — doesn't fit). Form backend is a HUMAN-TASK. |
| `grow/connect/global-tenders/page.tsx` | `/grow/connect/global-tenders` | `ListingPageTemplate.tsx` | `v2.2/grow-connect-global-tenders.html` | Elevated (sub-run 3b). Tender `OpportunityListing` (issuer filter + search) + `ProcessFlow` how-to-bid + `RequestInterestForm` tender alerts. Illustrative samples behind `IllustrativeNotice`; real feed + hero imagery are HUMAN-TASKs. |
| `grow/connect/international-opportunities/page.tsx` | `/grow/connect/international-opportunities` | `ListingPageTemplate.tsx` | `v2.2/grow-connect-international-opportunities.html` | Elevated (sub-run 3b). Opportunity `OpportunityListing` (type filter + search) + `ProcessFlow` how-matching-works + `RequestInterestForm` register-interest. Illustrative samples behind `IllustrativeNotice`; real feed + hero imagery are HUMAN-TASKs. |
| `grow/innovate/sustainability-label/page.tsx` | `/grow/innovate/sustainability-label` | `DetailPageTemplate.tsx` | `v2.2/grow-innovate-sustainability-label.html` | Elevated (sub-run 3c). Programme-detail composition (credential framing): `EditorialAboutSection` clubbing about + eligibility (two-image) + `KeyStrengthsSection` "Why Get Certified" benefits (glass accordion) + `ProcessStepsSection` 6-step certification journey + `LogoMarquee` certified-network + `ClosingCTASection`. Imagery + real certified-business logos are HUMAN-TASKs. |
| `grow/shape-policy/agenda/page.tsx` | `/grow/shape-policy/agenda` | `DetailPageTemplate.tsx` | `v2.2/grow-shape-policy-agenda.html` | Elevated (sub-run 3e). Programme-detail composition: `EditorialAboutSection` "your voice in policy" + `KeyStrengthsSection` 4 priority areas (glass accordion) + `ProcessStepsSection` priority-to-submission. Imagery is a HUMAN-TASK. |
| `grow/insights/page.tsx` | `/grow/insights` | `DetailPageTemplate.tsx` | `v2.2/grow-insights.html` | Elevated (sub-run 3e). BEI framing (364 reports): `EditorialAboutSection` + `HubOfferingsSection` (4 offerings: sector briefings, economic outlooks, member reports, custom research) + `ProcessStepsSection` how-to-access. Imagery is a HUMAN-TASK. |

---

## Stub / wireframe-state

Pages that exist as route scaffolding only (hero + minimal content, or ~36–42 lines).

| Page file | URL | Target template | Wireframe | Notes |
|---|---|---|---|---|
| `affiliates/adsm/page.tsx` | `/affiliates/adsm` | None (direct, full affiliate pattern) | (check v2) | Hero + about + stats + CTABanner only — needs full 13-block affiliate deep-dive |
| `affiliates/adfbc/page.tsx` | `/affiliates/adfbc` | None (direct, full affiliate pattern) | (check v2) | Same stub pattern as ADSM |
| `grow/innovate/page.tsx` | `/grow/innovate` | `HubPageTemplate.tsx` | `v2.2/grow-innovate.html` | Elevated (sub-run 3a). `ProgrammeCluster` (Member Privileges lead + Sustainability Label + Upskilling + Advisory) + `EditorialIndex` business-case. Hero/lead imagery are atmospheric placeholders (HUMAN-TASK). |
| `whats-on/news/page.tsx` | `/whats-on/news` | `ListingPageTemplate.tsx` | `v2.2/whats-on-news.html` | **Refactored 2026-06-15 → editorial template family** (reference page). `LeadStory` featured + secondary `EditorialCardGrid` (date/author/type/excerpt/readTime) + dark `StatsBar` + `ClosingCTASection`. Variant-driven via `lib/editorial-variants.ts`. Real newsroom imagery + feed/filtering are HUMAN-TASKs. |
| `whats-on/gallery/page.tsx` | `/whats-on/gallery` | `ListingPageTemplate.tsx` | `v2.2/whats-on-gallery.html` | Elevated (Slice 05). New **`MediaGallery`** block (real-photo masonry + accessible lightbox) + `RequestInterestForm` media-enquiry section + `ClosingCTASection`. Title-only hero. Atmospheric stand-in photography + real captioned event photos are HUMAN-TASKs. |
| `whats-on/publications/page.tsx` | `/whats-on/publications` | `ListingPageTemplate.tsx` | `v2.2/whats-on-publications.html` | **Refactored 2026-06-15 → editorial template family.** `LeadStory` flagship + `EditorialCardGrid` (date/type/excerpt) + `NewsletterBlock` (brand) + `ClosingCTASection`. Variant-driven. Cover art + live feed/filtering are HUMAN-TASKs. |
| `whats-on/reports/page.tsx` | `/whats-on/reports` | `ListingPageTemplate.tsx` | `v2.2/whats-on-reports.html` | Elevated (Slice 05); **family-wired 2026-06-15** — reports variant `usesCardGrid:false`; modules composed via config (intro + `StatsBar editorial` + signature `SectorReportsSection` carousel) + `ClosingCTASection`. Real figures + cover art + live feed are HUMAN-TASKs. |
| `whats-on/resources/page.tsx` | `/whats-on/resources` | `ListingPageTemplate.tsx` | `v2.2/whats-on-resources.html` | **Refactored 2026-06-15 → editorial template family.** `HubOfferingsSection` (3 resource types) + featured `EditorialCardGrid` three-up (type/excerpt) + `ClosingCTASection`. Variant-driven. Cover art + live feed are HUMAN-TASKs. |
| `membership/page.tsx` | `/membership` | `HubPageTemplate.tsx` | (check v2.2) | Hub scaffold — membership join flow exists but hub landing minimal |
| `contact/page.tsx` | `/contact` | `FormPageTemplate.tsx` | `v2.2/contact.html` | Not yet built |
| `directory/page.tsx` | `/directory` | `ListingPageTemplate.tsx` | (check v2.2) | Not yet built |
| `faq/page.tsx` | `/faq` | `ContentPageTemplate.tsx` | `v2.2/faq.html` | Not yet built |
| `search/page.tsx` | `/search` | `ListingPageTemplate.tsx` | (check v2.2) | Not yet built |
| `coming-soon/page.tsx` | `/coming-soon` | None | — | Utility holding page |

---

## Section build order

| # | Section label | Pages in scope | Priority rationale |
|---|---|---|---|
| 01 | Explore cluster | `explore/history`, `explore/leadership`, `explore/partners` | Share blocks with About Us reference; high-value narrative pages; most gaps are content/asset, not component |
| 02 | Affiliates stubs | `affiliates/adsm`, `affiliates/adfbc` | Blocks already exist; mechanical lift to full 13-block affiliate pattern |
| 03 | Services + Events | `services`, `whats-on/events` | Template-based inner pages close to polished; good early template validation |
| 04 | Grow hub + Connect | `grow`, `grow/connect`, all connect sub-pages | Structural cluster with shared hub+listing pattern |
| 05 | Grow Innovate | `grow/innovate`, `grow/innovate/member-privileges`, `grow/innovate/sustainability-label` | Benefits from refined patterns from 04 |
| 06 | Grow Shape Policy | `grow/shape-policy`, `grow/shape-policy/agenda`, `grow/shape-policy/working-groups` | Small cluster, policy content type |
| 07 | Grow Insights | `grow/insights` | BEI/reports listing; shares EconomicOutlookSection language |
| 08 | What's On cluster | `whats-on/news`, `whats-on/gallery`, `whats-on/publications`, `whats-on/reports`, `whats-on/resources` | Listing template; content-heavy |
| 09 | Membership | `membership`, `membership/join` | HubPageTemplate; completes the membership flow |
| 10 | Utilities | `faq`, `contact`, `directory`, `search` | Simplest pages; form + listing templates |
| 11 | Grow Ecosystem | `grow/ecosystem/business-councils` | Least wireframe coverage; smallest audience |
