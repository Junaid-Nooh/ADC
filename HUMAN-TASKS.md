# Human tasks — ADC

Items that need a person (not Claude) to act on, with enough context that the right person can pick them up.

---

## Design system — open decisions

### Confirm Arabic numeral system
- **What:** Decide whether the site renders numbers in Western (1,234) or Arabic-Indic (١٬٢٣٤).
- **Why it's blocking:** Affects every Stats, date, price, count, phone number across the site.
- **Owner:** ADCCI brand / content lead.
- **Once decided:** Add a `formatNumber()` util that branches on `locale` and update `StatsBar`, calendar, directory results, badges.

### Confirm Graphik Arabic font licence + obtain files
- **What:** Graphik Arabic is the spec font for both Latin and Arabic. Inter is the current placeholder (`globals.css --font-sans`, `layout.tsx Inter import`).
- **Why it's blocking:** Type ramp metrics will shift; line-height tuning in `globals.css :lang(ar)` was set against Figma values that assume Graphik Arabic.
- **Owner:** Procurement / brand.
- **Once obtained:** Replace Inter with self-hosted Graphik Arabic via `next/font/local`; re-verify type ramp.

### Standardise membership tier names — PARTIALLY RESOLVED (2026-06-14)
- **What:** Sitemap (`docs/sitemap/ia-proposed-v1.md`) lists `Essential / Elite / Elite Plus`; the old `join.html` wireframe showed `Sole Proprietor / SME / Corporate`; the current v2.2 wireframe shows `Standard / Advanced / Corporate`.
- **Resolution:** The membership-02 build adopted the **v2.2 wireframe set — Standard / Advanced / Corporate** (Advanced = recommended), defined once in `frontend/lib/membership-tiers.ts` and labelled under `messages/{en,ar}.json → membership.tiers.*`. The old `Sole Proprietor/SME/Corporate` names and their invented AED prices were removed.
- **Still needed:** Membership team to **confirm these are the canonical names** and reconcile the sitemap's `Essential/Elite/Elite Plus` (update or retire `docs/sitemap/ia-proposed-v1.md`). See "Confirm real membership tier pricing" below.
- **Owner:** Membership team / Ali Ahmad Mohssin.

### Decide coming-soon strategy for Phase 2 pages
- **What:** `coming-soon.html` template exists. Which of the 44 pages launch with it vs. real content?
- **Why it's blocking:** Affects sitemap, nav-active-state logic, SEO instructions, and Strapi content-type readiness.
- **Owner:** Content lead.
- **Once decided:** List Phase 1 vs Phase 2 in `docs/sitemap/` and wire `coming-soon` route shells for the Phase 2 set.

### Verify tiny type sizes on rendered Arabic
- **What:** `text-ui-sm` (11px) and `text-badge` (10px) come from `tokens.md` Figma raw / 2. They're below the WCAG comfort floor. May need to bump (12px / 11px).
- **Why it's blocking:** Affects nav, button labels, category badges, breadcrumbs — visible site-wide.
- **Owner:** Design + accessibility review.
- **Once verified:** Either confirm current values or update the `--text-ui-sm` / `--text-badge` size tokens in `frontend/app/globals.css` and re-test the showcase.

---

## Home hero ask zone — content sign-off

### Confirm placeholder copy for "I'm looking for" input
- **What:** The input placeholder is currently `"information on UAE corporate tax"` (a sentence completion for the "I'm looking for …" prefix). This is a suggested value, not approved copy.
- **Why it matters:** The placeholder sets the conversational register for the AI search feature. Content owner should confirm the final string (and provide 2–3 rotating alternatives if desired).
- **Files:** `frontend/messages/en.json` → `home.aiSearch.searchPlaceholder`
- **Owner:** Content lead / ADCCI communications.

### Confirm Arabic prefix "أبحث عن"
- **What:** Arabic "I'm looking for" prefix is `"أبحث عن"` — set without a native-speaker review.
- **Why it matters:** Formal vs informal register, gender agreement, and natural phrasing must be verified for a public-facing hero.
- **Files:** `frontend/messages/ar.json` → `home.aiSearch.prefix`
- **Owner:** Arabic content reviewer / translator.

---

## Affiliate pages — placeholder assets (feat/affiliate-pages-sprint)

### Supply per-affiliate hero background images
- **Affects:** SKEA, ADYBC, ADBWC, EFA pages — all currently using `/images/arbitratead-bg.png`
- **Path convention:** `/images/{slug}-bg.png` (e.g. `/images/skea-bg.png`)
- **Owner:** Design team

### [AFFILIATES HUB] Supply showcase background images (feat/affiliates-hub-redesign)
- **Affects:** `AffiliateShowcaseSection` on the Affiliates Hub (`/affiliates`) — 7 slides each need a full-bleed atmospheric photo. All 7 currently use arbitrateAD placeholder images.
- **Paths needed (one per affiliate, any dimensions ≥ 1920 × 1080):**
  - `/images/affiliates/arbitratead-showcase.jpg` (or reuse `/images/arbitratead-bg.png`)
  - `/images/affiliates/skea-showcase.jpg`
  - `/images/affiliates/adybc-showcase.jpg`
  - `/images/affiliates/adbwc-showcase.jpg`
  - `/images/affiliates/efa-showcase.jpg`
  - `/images/affiliates/adsm-showcase.jpg`
  - `/images/affiliates/adfbc-showcase.jpg`
- **Once supplied:** Update `bgImage` in each slide in `frontend/app/[locale]/affiliates/page.tsx`
- **Owner:** Design team

### Supply per-affiliate logo files
- **Affects:** SKEA, ADYBC, ADBWC, ADFBC — text name shown in both the Affiliates Hub marquee and showcase glass panel. Logo image would replace text.
- **Available:** arbitrateAD ✓, EFA ✓, ADSM ✓, UAE Academy ✓ (all in `/images/affiliates/`)
- **Missing:** `skea.png`, `adybc.png`, `adbwc.png`, `adfbc.png` → place in `/images/affiliates/`
- **Path convention:** `/images/affiliates/{slug}.png`
- **Once supplied:** Add `logoSrc` to the matching slide in `frontend/app/[locale]/affiliates/page.tsx` and to the marquee item.
- **Owner:** Design team / affiliate brand contacts

### Supply affiliate-specific about images
- **Affects:** SKEA, ADYBC, ADBWC, EFA `EditorialAboutSection` — currently using arbitrateAD about images
- **Paths needed:** `/images/{slug}/about-1.png` (landscape) and `/images/{slug}/about-2.png` (portrait)
- **Owner:** Design team

### Supply offerings section images
- **Affects:** All 4 `ImageAccordion` blocks — currently using `/images/arbitratead-offerings.png`
- **Paths needed:** `/images/{slug}/offering-{0..3}.png` (one per tab item)
- **Owner:** Design team

### Supply event card images
- **Affects:** `LatestNewsEventsSection` on all 4 pages — currently using arbitrateAD event images
- **Paths needed:** `/images/{slug}/events/event-{0..3}.png`
- **Owner:** Design team / marketing

### Supply leadership photos + confirm leadership names
- **Affects:** `LeadershipGrid` on all 4 pages — names are "TBC", photos are arbitrateAD placeholders
- **Arabic translations needed:** All `[TRANSLATE]` prefixed strings in `messages/ar.json` for skea, adybc, adbwc, efa namespaces
- **Owner:** HR / affiliate contact leads + translation team

### Supply affiliate website URLs
- **Affects:** CTA hrefs on ADYBC, ADBWC pages — currently `href="#"`
- **SKEA** is `https://skea.ae` (already set)
- **EFA** URL TBC
- **Owner:** Business development / affiliate contacts

---

## Wireframe content gaps (v2 audit, 2026-06-03)

Surfaced by the full audit of `docs/wireframes/v2/` against sitemap v2.1, the Rohit content doc, and the live site. Each item is currently marked with a visible `⚑ TBC` flag in the affected wireframe (122 flags total across the v2 set). These are content/data decisions Claude can't resolve.

### Confirm canonical member count
- **What:** Wireframes now say **150,000+** (Rohit doc precedence). Live site shows **158,000+**; earlier wireframes said 173,000+. One official figure needed.
- **Affects:** `home`, `about`, `membership`, `join-apply`, `partners` wireframes.
- **Owner:** ADCCI content lead.

### Supply real member testimonials
- **What:** Fabricated names flagged TBC — Khalid Al Marzouqi, Fatima Hassan Al Nuaimi, James Thornton. Need verified quotes + names + companies + sectors.
- **Affects:** `home.html`, `membership.html`.
- **Owner:** BC&S team.

### Confirm Chamber Boost partner names + counts
- **What:** Generic "Partner One–Five" placeholders and "5 active / 15 coming in 2026" figures all flagged TBC. Need real partner names and confirmed counts.
- **Affects:** `chamber-boost.html`.
- **Owner:** Innovate / partnerships team.

### Confirm ADBWC + EFA website URLs
- **What:** "Visit Website" links marked `[URL to be confirmed]`.
- **Affects:** `affiliates-hub.html`.
- **Owner:** Affiliate brand contacts.

### Resolve Innovate contact mismatch
- **What:** Contact name "Muna Ali Al Ghafri" vs email "m.alshain@adcci.gov.ae" don't match (originates sitemap row 99). Confirm correct name + email.
- **Affects:** `innovate.html`.
- **Owner:** BC&S / Innovate.

### Supply full ADCCI office list
- **What:** Wireframe shows 3 offices; live site lists 9 (adds Zayed City, Qawe, Marina, Goods, Ghiathy, Liwa beyond HQ/Al Ain/Al Dhafra). Need the 6 missing addresses.
- **Affects:** `contact.html`.
- **Owner:** ADCCI admin / facilities.

### Verify contact-page office coordinates
- **What:** Map marker coordinates in `OFFICE_COORDS` (`app/[locale]/contact/page.tsx`) are approximate (HQ Corniche, Al Ain Jimi area, Al Dhafra/Zayed City). Confirm exact pin locations for each regional office.
- **Affects:** `app/[locale]/contact/page.tsx`.
- **Owner:** ADCCI admin / facilities.

### Confirm corrected contact details + response-time copy
- **What:** The contact i18n (`messages/en.json → contact`) was corrected against the live site `abudhabichamber.ae/en/contacts`: phone **+971 800555**, email **contact.us@adcci.gov.ae**, hours **Mon–Thu 7:30 AM–3:30 PM · Fri 7:30 AM–12:00 PM**, HQ **Abu Dhabi Chamber Tower, Corniche Rd, P.O. Box 662**, Eastern Region (Al Ain) `alain@adcci.gov.ae`. The prior values (`+971 2 621 4000`, `info@abudhabi-chamber.ae`, Sun–Thu) were wrong. Also confirm the soft response-time line ("We typically reply within two business days").
- **Affects:** `messages/en.json`, `messages/ar.json` (`contact` namespace).
- **Owner:** ADCCI content lead.

### Wire contact-form submission endpoint
- **What:** The contact form (`frontend/components/contact/ContactForm.tsx`) currently shows an in-page success state with no backend (same pattern as the membership form). Connect it to a real handler / inbox / CRM.
- **Affects:** `frontend/components/contact/ContactForm.tsx`.
- **Owner:** Web / BC&S.

### Translate the contact namespace into Arabic
- **What:** Every key under `contact` in `messages/ar.json` is `[TRANSLATE]`-prefixed (header, form labels, validation, success, info, locations). Supply Arabic copy.
- **Affects:** `messages/ar.json` (`contact` namespace).
- **Owner:** ADCCI content / translation.

### Confirm Working Groups count + names
- **What:** Wireframe claims "17 Active Working Groups" (flagged TBC); live site lists only 9; wireframe itself flagged 7 of 17 as TBC. Confirm actual number and final names.
- **Affects:** `working-groups.html`.
- **Owner:** Policy / Advocacy sector.

### Confirm UAE Academy vs Emirates Academy naming
- **What:** Wireframe says "UAE Academy" (flagged TBC); live site uses "Emirates Academy". Confirm canonical name.
- **Affects:** `affiliates-hub.html`.
- **Owner:** ADCCI content lead.

### Decide on placeholder CMS content for wireframe sign-off
- **What:** Across ~10 wireframes, placeholder CMS content (news articles, reports, publications, gallery captions, event names/dates, archive stats) is flagged `⚑ TBC`. Confirm whether placeholders are acceptable for sign-off or whether real CMS-fed content is needed before frontend build.
- **Affects:** `home`, `news-and-insights`, `reports`, `publications`, `gallery`, `events-calendar`, `upcoming-events`, `past-events`, `business-councils`, `policy-agenda`.
- **Owner:** ADCCI content lead.

### [SITE HEADER] Member portal login URL
- **What:** The login link in the site header points to `/member-portal` as a placeholder. Replace with the real member portal URL once the portal is live.
- **Affects:** `frontend/components/nav/DesktopNav.tsx` (login link href), `frontend/components/nav/MobileMenu.tsx` (login link href).
- **Owner:** ADCCI IT / portal team.

### [SITE HEADER] "What We Offer" sub-navigation children
- **What:** The "What We Offer" dropdown currently only shows "Services Overview" and "Browse all services". Product has not yet defined the service sub-categories.
- **Affects:** `frontend/components/nav/NavConfig.ts` (services group links).
- **Owner:** ADCCI product / content lead.

### [SITE HEADER] Full affiliate list in "Our Network" dropdown
- **What:** The "Our Network" dropdown shows arbitrateAD, SKEA, and Affiliates Hub. The remaining affiliates (ADYBC, ADBWC, EFA, ADSM, ADFBC) should be added once UX confirms how many to surface in the nav vs. linking to the hub.
- **Affects:** `frontend/components/nav/NavConfig.ts` (network group links).
- **Owner:** ADCCI product lead.

### [SITE HEADER] Business Councils route
- **What:** The "Grow Your Business" mega panel links Business Councils to `/grow` as a fallback — no dedicated route exists yet.
- **Affects:** `frontend/components/nav/NavConfig.ts` (grow.businessCouncils href).
- **Owner:** ADCCI content lead.

### [SITE HEADER] Hero image contrast validation
- **What:** Verify that the hero image + scrim combination provides WCAG 4.5:1 contrast for the white nav text in the transparent header state.
- **Affects:** `frontend/app/[locale]/home/page.tsx` hero section.
- **Owner:** ADCCI design lead + accessibility reviewer.

### [NAV] Create `/grow/shape-policy` page route
- **What:** The "Shape Policy" heading in the Grow mega panel links to `/${locale}/grow/shape-policy`. This route does not exist yet. The v2 wireframe is `policy-overview.html` and the CSV section is "Shape Policy". Scaffold the page.
- **Owner:** Frontend dev.

### [NAV] Create `/grow/business-councils` page route
- **What:** The "Business Councils" heading in the Grow mega panel links to `/${locale}/grow/business-councils`. This route does not exist yet. The v2 wireframe is `business-councils.html`. Scaffold the page.
- **Owner:** Frontend dev.

---

## Explore pages — placeholder images & pending data (added 2026-06-11; revised 2026-06-13)

> Routes corrected: these pages live under `frontend/app/[locale]/explore/*`, not `about/*`.
> The Explore section now renders honest **empty states** for missing data (no fabricated
> names/figures); supplying the real assets below is what flips them to full content.

### [OUR HISTORY] Hero background image
- **What:** `/images/about/our-history-bg.png` does not exist. Currently using `/images/about/about-page-bg.png` as placeholder.
- **Affects:** `frontend/app/[locale]/explore/history/page.tsx` — PageHero `imageSrc`.
- **Owner:** ADCCI design / brand.

### [OUR HISTORY] Timeline milestone images
- **What:** The timeline (now the `TimelineSection` block) renders **text-only** because no milestone images exist. Supplying 7 distinct historical images (1969 foundation, 1999 SKEA, 2001 ADBWC, 2014 EFA, 2019 50th anniversary, 2024 arbitrateAD, 2024 ADFBC) and adding an `image` field to each item in the `items` array will make the block render them automatically (the image slot is already supported).
- **Affects:** `frontend/app/[locale]/explore/history/page.tsx` — the `items.map(...)` passed to `<TimelineSection>`.
- **Owner:** ADCCI archive / communications.

### [LEADERSHIP] Hero background image
- **What:** `/images/about/leadership-bg.png` does not exist. Currently using `/images/about/about-page-bg.png` as placeholder.
- **Affects:** `frontend/app/[locale]/explore/leadership/page.tsx` — PageHero `imageSrc`.
- **Owner:** ADCCI design / brand.

### [LEADERSHIP] Board of Directors — names, titles, photos
- **What:** Only the confirmed Chairman renders. The 8 remaining board seats currently show as a "Further board appointments to be announced." note (no fabricated cards). When real names/titles/photos arrive, re-add the members to `boardGroup.people` and populate `leadership.board.m1Name`–`m8Name` / `m1Role`–`m8Role` (en + ar) plus portrait images.
- **Affects:** `frontend/app/[locale]/explore/leadership/page.tsx` (`boardGroup`); `frontend/messages/en.json` + `ar.json`.
- **Owner:** Abdullah Babakir / Corporate Affairs (per wireframe data note).

### [LEADERSHIP] Executive Team — Director General and department director names, titles, photos
- **What:** Each executive card renders **role-only** with a neutral silhouette — the department portfolios are real, but no names/photos are confirmed (DG is `[Pending]`). When confirmed, add `name`/`imageSrc` to each person in `executiveGroup.people` and set `leadership.executive.dgName` + `m0Name`–`m5Name` (en + ar). _Note: the previously leaked `leadership.executive.dgRole` key has been added and now resolves to "Director General"._
- **Affects:** `frontend/app/[locale]/explore/leadership/page.tsx` (`executiveGroup`); `frontend/messages/en.json` + `ar.json`.
- **Owner:** HR / Corporate Communications (per wireframe data note).

### [PARTNERS] Hero background image
- **What:** `/images/about/partners-bg.png` does not exist. Currently using `/images/about/about-page-bg.png` as placeholder.
- **Affects:** `frontend/app/[locale]/explore/partners/page.tsx` — PageHero `imageSrc`.
- **Owner:** ADCCI design / brand.

### [PARTNERS] Partner logo images for logo wall
- **What:** `PartnerLogoWall` shows text-label tiles for all 17 partner organisations (10 bilateral council partners + 7 financial & trade bodies). Real SVG/PNG logos needed for each tile. Once delivered, add `logoSrc` to the tile items in `partners/page.tsx` (`bilateralItems` and `financialItems` arrays).
- **Affects:** `frontend/app/[locale]/explore/partners/page.tsx`; `frontend/components/blocks/PartnerLogoWall.tsx`.
- **Owner:** Muna Al Ghafri.

### [PARTNERS] Ecosystem background image
- **What:** `EcosystemSection` uses `/images/about/about-page-bg.png` as placeholder. Replace with a licensed Abu Dhabi institutional atmospheric image.
- **Affects:** `frontend/app/[locale]/explore/partners/page.tsx` — `EcosystemSection bgImage`.
- **Owner:** ADCCI design / brand.

### [PARTNERS] ClosingCTASection — network atmospheric images
- **What:** `ClosingCTASection` uses default arbitrateAD images. Replace with 3 network-specific Abu Dhabi atmospheric images via the `images` prop.
- **Affects:** `frontend/app/[locale]/explore/partners/page.tsx` — `ClosingCTASection images` prop.
- **Owner:** ADCCI design / brand.

### [PARTNERS] Affiliate logo images for affiliates grid
- **What:** SKEA, ADYBC, ADBWC, ADFBC have no logo files in `/images/affiliates/`. Text monogram placeholders are shown until real logos are provided. Add to `AFFILIATE_LOGOS` map in `partners/page.tsx`.
- **Affects:** `frontend/app/[locale]/explore/partners/page.tsx`.
- **Owner:** ADCCI design / brand.

### [PARTNERS] ADFBC affiliate page
- **What:** No internal `/affiliates/adfbc/` page exists. The ADFBC card on the Partners page links to the affiliates hub as a fallback. Create a dedicated affiliate page or supply the ADFBC website URL for an external link.
- **Affects:** `frontend/app/[locale]/explore/partners/page.tsx` (`affiliateItems` href for adfbc).
- **Owner:** ADCCI digital team.

### [PARTNERS] Canonical member count — reconcile across surfaces
- **What:** `partners.stats.s3Value` was "173K+" (wireframe), home hero body says "150,000+". Temporarily set to "150K+" to match home hero. Official authoritative figure needed — update `en.json` + `ar.json` `partners.stats.s3Value` and `home.hero.body` to use the same number.
- **Affects:** `frontend/messages/en.json`, `frontend/messages/ar.json`.
- **Owner:** ADCCI communications / membership team.

### [PARTNERS] Business Councils — full verified list by region
- **What:** The 5 regional lists in the Global Chamber Network section (now a numbered editorial list) are sourced from the wireframe and may be incomplete. Full verified lists per region needed.
- **Affects:** `frontend/messages/en.json` and `ar.json` keys `partners.network.r0Body` – `r4Body`.
- **Owner:** International Relations team / ADCCI.

### [LEADERSHIP / GOVERNANCE] Board committee images
- **What:** The governance `KeyStrengthsSection` cycles through `about/` placeholder images for its 5 committees. Distinct imagery (or an icon treatment) would elevate the section.
- **Affects:** `frontend/app/[locale]/explore/leadership/page.tsx` — `COMMITTEE_IMAGES`.
- **Owner:** ADCCI design / brand.

### [FOOTER] Social media URLs
- **What:** LinkedIn, X, and Instagram links in the footer use `href="#"` placeholders. Replace with real ADCCI social profile URLs.
- **Affects:** `frontend/components/Footer.tsx` — `SocialLink` for LinkedIn, X (Twitter), and Instagram.
- **Owner:** Communications / Social media team.

### [MEMBER PRIVILEGES] Partner catalogue table
- **What:** The partner offers catalogue section is a placeholder. A full interactive table/grid of partner benefits (similar in structure to Emirates Skywards partners) needs to be designed and populated with real partner data.
- **Affects:** `/en/grow/innovate/member-privileges` — catalogue section.
- **Owner:** Marketing / Partnerships team — needs partner list, offers, logos, and activation URLs.

### [MEMBER PRIVILEGES] Hero background image
- **What:** The page hero now uses an **interim atmospheric stand-in** (`/images/placeholders/membership-hero.png`). A real, on-brand hero image for the Member Privileges page is needed.
- **Affects:** `frontend/app/[locale]/grow/innovate/member-privileges/page.tsx` — `DetailPageTemplate` hero `imageSrc`.
- **Owner:** Design / Brand team.

### [MEMBER PRIVILEGES] About + catalogue imagery
- **What:** **Interim atmospheric stand-ins** are wired throughout: the about section (`EditorialAboutSection`) uses two membership placeholders; the partner-catalogue glass accordion (`KeyStrengthsSection`) uses a background (`membership-apply-hero.png`) + five per-category placeholder images. Real programme + per-category imagery is needed.
- **Affects:** `frontend/app/[locale]/grow/innovate/member-privileges/page.tsx` — `EditorialAboutSection` left/right images, `KeyStrengthsSection` `bgImage` + `CATALOGUE_IMAGES`.
- **Owner:** Design / Brand team.

### [MEMBER PRIVILEGES] Member Portal link
- **What:** The "Browse Partner Offers" and "Confirm Your Membership" step refer to a Member Portal. The actual Member Portal URL needs to be wired into the browse CTAs.
- **Affects:** `frontend/app/[locale]/grow/innovate/member-privileges/page.tsx` — intro and catalogue Browse buttons (`href="/membership"` is a placeholder).
- **Owner:** IT / Membership team.

### [HOME / SECTOR REPORTS] Real sector-report URLs for BEI carousel
- **What:** The three sector-report cards on the home page Economic Outlook carousel use `href="#"` as a placeholder. Each card should link to the published report PDF or detail page.
- **Affects:** `frontend/app/[locale]/page.tsx` — `slides` array passed to `<EconomicOutlookSection>` (slide0, slide1, slide2 `href` props).
- **Owner:** Content / Research team — needs the published PDF URLs or report detail page paths for the three BEI sector reports.

---

## Grow → Innovate leaves (feat/grow-03c-innovate-leaves, added 2026-06-15)

### [SUSTAINABILITY LABEL] Hero + about + benefit imagery
- **What:** **Interim atmospheric stand-ins** are wired throughout: hero (`about-page-bg.png`), the about/eligibility editorial section (`EditorialAboutSection`, two `about-page` images), the "Why Get Certified" glass accordion (`KeyStrengthsSection`, `economic-outlook-bg` background + five `home/*` per-benefit images), and the closing collage. Real, sustainability/ESG-register imagery is needed.
- **Affects:** `frontend/app/[locale]/grow/innovate/sustainability-label/page.tsx` — hero `imageSrc`, `EditorialAboutSection` images, `KeyStrengthsSection` `bgImage` + `BENEFIT_IMAGES`, `closingCta.images`.
- **Owner:** Design / Brand team.

### [SUSTAINABILITY LABEL] Certification seal asset (optional bold move)
- **What:** No certification-seal/badge graphic exists. The wireframe shows a circular credential seal in the hero; if wanted, a designed seal mark (identity, not a fake logo) would strengthen the credential framing.
- **Affects:** `frontend/app/[locale]/grow/innovate/sustainability-label/page.tsx`.
- **Owner:** Design / Brand team.

### [SUSTAINABILITY LABEL] Certified-business logos for the network strip
- **What:** The "Certified Network" `LogoMarquee` now loops the **ADCCI affiliate logos as interim stand-ins** (`AFFILIATE_LOGOS` / `NETWORK_LOGOS` in the page) — these are NOT certified businesses. Replace with real certified-business wordmarks once a certified cohort exists — never fabricate logos.
- **Affects:** `frontend/app/[locale]/grow/innovate/sustainability-label/page.tsx` — `AFFILIATE_LOGOS` / `NETWORK_LOGOS` arrays.
- **Owner:** Sustainability / Partnerships team.

### [SUSTAINABILITY LABEL] Application link
- **What:** The hero CTA, "Apply for the Label", "Apply Now", and "Talk to our team" CTAs all link to `/contact` as a placeholder. Wire the real Sustainability Label application route once it exists. (The earlier "Download Guide" CTA was removed — no such asset exists in the source content; if a certification guide PDF is later produced, re-add it as a secondary CTA.)
- **Affects:** `frontend/app/[locale]/grow/innovate/sustainability-label/page.tsx` — hero/about/closing CTAs.
- **Owner:** Sustainability team.

---

## Grow → Shape Policy + Ecosystem + Insights (feat/grow-3de, added 2026-06-15)

### [CONTENT] Business Councils — confirm the full list of 23 international councils
- **What:** The current i18n previously listed 23 **sector** councils (Energy, Construction, Financial Services… + Women/Youth/Family). This was **fabricated** — ADCCI's actual content (source docs + live `abudhabichamber.ae/en/policy-advocacy/business-councils`) describes the 23 as **international/foreign** business councils (e.g. British, Canadian, American/AmCham) that give foreign companies in Abu Dhabi a space to collaborate and attract FDI, spanning Asia, Europe, the Americas, Africa, and the GCC. The page is now reframed accordingly, but **ADCCI does not publish the full named list** — only British / Canadian / American are publicly verifiable and seeded into the `DirectoryGrid`. Supply the authoritative list of all 23 councils (and, ideally, their logos) to complete the directory.
- **Affects:** `frontend/messages/{en,ar}.json` (`businessCouncils.councils.*`), `frontend/app/[locale]/grow/ecosystem/business-councils/page.tsx` (`DirectoryGrid` items + `directory.note`).
- **Owner:** ADCCI Policy / Advocacy (Business Councils).

### [CONTENT] Working Groups — confirm exact count + full named list
- **What:** The page frames "17 active advocacy working groups" (per the ADCCI source doc) and shows 8 **real sector groups** drawn from the live site (industry, real estate, automotive, education, healthcare, tourism, banking, trade & logistics) as a representative selection, rendered as a masonry card grid (matching the trade-missions calendar). The exact current count varies across sources (the live site lists ~13 sector areas; a 2024 release cited 54 created in the Advocacy Hub) and the complete named list isn't published. Confirm the authoritative current count and full list.
- **Affects:** `frontend/messages/{en,ar}.json` (`workingGroups.groups.*`, `workingGroups.intro.body`), `frontend/app/[locale]/grow/shape-policy/working-groups/page.tsx`.
- **Owner:** ADCCI Policy / Advocacy (Business Advocacy Sector).

### [AR] Arabic translations for all four namespaces
- **What:** `policyAgenda`, `workingGroups`, `businessCouncils`, and `insights` carry full EN copy; every AR value is the visible `[TRANSLATE] …` placeholder (parity maintained). Supply professional Arabic translations.
- **Affects:** `frontend/messages/ar.json` (the four namespaces).
- **Owner:** ADCCI content / translation.

### [IMAGERY] Atmospheric stand-ins across the four pages
- **What:** All four pages use **interim atmospheric stand-ins** (no grey heroes): heroes (`about-page-bg.png`, `home/support-bg.png`, `home/economic-outlook-bg.png`), `EditorialAboutSection` images (`about-page-01/02.png`), `KeyStrengthsSection` backgrounds + per-item images (`economic-outlook-bg` + `home/*`, `placeholders/membership-*`), and the closing collages. Swap in bespoke Gulf-register photography. Real council logos belong to the Business Councils content task above.
- **Affects:** `frontend/app/[locale]/grow/shape-policy/agenda/page.tsx`, `…/working-groups/page.tsx`, `…/grow/ecosystem/business-councils/page.tsx`, `…/grow/insights/page.tsx` (image constants + hero/closing `images`).
- **Owner:** Design / Brand team.

### [CONTENT] Insights — confirm BEI figures & offering names
- **What:** The about copy cites "364 economic reports" (from the ADCCI source doc) and the four offerings are named per the sitemap (sector briefings, economic outlooks, member reports, custom research). Confirm the current report count and the canonical offering names/scope with the Business & Economic Intelligence (BEI) Unit.
- **Affects:** `frontend/messages/{en,ar}.json` (`insights.about`, `insights.offerings.*`).
- **Owner:** ADCCI BEI Unit.

---

## Membership section (feat/membership-02, added 2026-06-14)

### Confirm real membership tier pricing
- **What:** All three tiers (Standard / Advanced / Corporate) currently render an honest "Pricing — to be confirmed" placeholder. No prices are stored anywhere (`frontend/lib/membership-tiers.ts` deliberately holds no numbers; the old invented AED 800/1,500/5,000 figures were removed).
- **Why it's blocking:** Tier cards on `/membership` and the Join summary panel show TBC until real annual fees exist. Launch-blocking for the membership pages.
- **Owner:** Membership team / finance.
- **Once decided:** Add the fee strings to `messages/{en,ar}.json` and surface them in `TierCard` + `MembershipSummaryPanel` (replace the `membership.tiers.priceTbc` label with a real price field).

### Wire the membership application submit endpoint
- **What:** `MembershipApplicationForm` validates and shows an **in-page success state only** — it does not POST anywhere, and selected document files are held client-side (never uploaded).
- **Why it's blocking:** No application is actually received. Launch-blocking.
- **Owner:** Backend / integrations.
- **Once available:** Add a server action / API route, wire it into `submit()` in `frontend/components/membership/MembershipApplicationForm.tsx`, and implement real document upload (size/type limits already hinted in the UI).

### Arabic translations for the `membership` namespace
- **What:** Every `membership.*` key in `messages/ar.json` is a `[TRANSLATE]` placeholder (203 keys).
- **Why it's blocking:** `/ar/membership` and `/ar/membership/join` render English-with-prefix text.
- **Owner:** Arabic content / translation.
- **Once available:** Replace each `[TRANSLATE] …` value with the real Arabic; run `/i18n-check`.

### Supply real membership tier preselect / shared-state backend (if needed)
- **What:** Selecting a tier on `/membership` preselects it on `/membership/join` via `?tier=` (server-read, no backend needed today). If membership state must persist across sessions or tie to an account, that needs a backend.
- **Owner:** Product / backend — only if cross-session persistence is required.

### Atmospheric imagery for the membership pages — UPDATED (2026-06-14, curated set)
- **What:** All membership atmospheric imagery now points at a **single curated placeholder folder** `frontend/public/images/placeholders/` (copies of existing arbitrateAD/about assets, consistently renamed so real photography is a one-folder swap). The 12-image set:
  - Overview hero → `membership-hero.png`; Join hero → `membership-apply-hero.png`
  - "What Membership Gives You" benefits accordion (5 merged items) → reuses `membership-outcome-{1..3}.png` + `membership-step-{2,3}.png` (two benefit rows borrow step imagery until bespoke shots exist)
  - "How to Join" steps → `membership-step-{1..4}.png`
  - Closing-CTA collage (both pages) → `membership-closing-{1..3}.png`
- **Why:** Per the imagery doctrine these *atmospheric* surfaces want real, licensed, on-brand Gulf/Abu Dhabi photography in one consistent grade — the reused arbitrateAD copies are a stopgap, not final.
- **Owner:** Brand / content.
- **Once available:** Drop bespoke membership photography into `frontend/public/images/placeholders/` under the same filenames — no code change needed. (Paths are referenced in `membership/page.tsx` and `join/page.tsx`.)
- **⚠ File weight (added 2026-06-14):** the curated set is **~20 MB committed** (e.g. `membership-apply-hero.png` 3.7 MB, `membership-step-{1,4}.png` ~2 MB each) — these are full-res source copies, heavier than they need to be for the repo. When real photography is dropped in, deliver each asset **compressed to < 300 KB** (and ideally as WebP/AVIF). Until then they're a stopgap; `next/image` optimises delivery at request time, but the raw weight lives in git permanently.

### ~~Review the membership benefit-card icons~~ — RESOLVED (2026-06-14)
- **What:** The light numbered "What Membership Gives You" list (`EditorialIndex` + `MembershipIcons`) was **merged into the dark "What Members Gain" accordion** (`KeyStrengthsSection`), deduped to 5 items, under the single heading "What Membership Gives You". The accordion shows imagery per item, not icons, so the placeholder line-icons are no longer rendered on the page.
- **Note:** `MembershipIcons.tsx` and `EditorialIndex.tsx` remain in the codebase as unused reusable library assets — no brand review needed unless they're adopted elsewhere.

### Real member testimonials for the Overview
- **What:** The Overview testimonials block renders **honest monogram placeholders** + bracketed placeholder quotes (names/roles marked "TBC"). See also "Supply real member testimonials" above.
- **Why:** Identity content must never be stock/AI faces or invented quotes.
- **Owner:** Membership / marketing.
- **Once available:** Replace `membership.overview.testimonials.*` quotes/names/roles; supply optional real portraits (else the monogram stays).

### Confirm membership processing-time / SLA figures
- **What:** Several copy points say "a few business days (timeframe to be confirmed)" and the wireframe flagged ack/activation/renewal windows as TBC (e.g. acknowledgement within 1 hour, activation 24h, renewal reminder 30 days).
- **Owner:** Membership team.
- **Once confirmed:** Update `membership.apply.*` / `membership.faqs.*` / `membership.overview.howItWorks.*` with the real SLAs.

---

## Project-wide — pages still shipping the grey hero placeholder (audit 2026-06-14)

### Closing-CTA imagery is shared across pages (added 2026-06-14)
- **What:** The new `ClosingCTASection` (now the standard end-of-page CTA site-wide) renders a 3-image collage. ~24 pages migrated from the flat-black `CTABanner` currently fall back to the **default reused arbitrateAD trio** (`arbitratead-about-left`, `arbitrateAD/arbitrate-about-2`, `arbitratead-process-01`), so every footer CTA looks identical.
- **Why:** Repetition reads as unfinished. Each page wants its own on-brand trio.
- **Owner:** Design / brand (imagery) + frontend (pass `images={[...]}` per page).
- **Once available:** Pass a per-page `images` trio to each `<ClosingCTASection>` (or `closingCta.images` via the template).

### Membership "How to Join" + "What Membership Gives You" real photography (added 2026-06-14)
- **What:** Folded into the curated-set task above — the `ProcessStepsSection` steps and the merged `KeyStrengthsSection` benefits accordion (5 items) read from `frontend/public/images/placeholders/membership-step-{1..4}.png` and `membership-outcome-{1..3}.png` (two benefit rows also reuse `membership-step-{2,3}.png`).
- **Owner:** Brand / content.
- **Once available:** Swap the files in place (same filenames) — see "Atmospheric imagery for the membership pages" above.

### Services "Access Services in 3 Steps" imagery (added 2026-06-16)
- **What:** The services `ProcessStepsSection` is now the **image variant** (each step shows a photo). All three steps currently reuse arbitrateAD process shots as placeholders: `arbitratead-process-01.png`, `arbitratead-process-02.png`, `arbitratead-process-03.png`.
- **Why:** The steps (Log in / Select service / Receive & track) want their own on-brand imagery; the arbitrateAD shots are a consistent interim stand-in, not final art.
- **Owner:** Design/brand (photography) + Frontend dev (swap).
- **Once available:** Replace the `processImages` paths in `frontend/app/[locale]/services/page.tsx`.


### Wire real hero imagery on the remaining grey-hero pages
- **What:** Surfaced while fixing membership (the canary). These pages render `PageHero` / a template hero **without** an `imageSrc` or `videoSrc`, so they fall back to the grey diagonal-stripe placeholder — the prime wireframe signal (see the cookbook's wireframe test). Fix per page by passing a real `imageSrc` (reuse an existing atmospheric asset as a placeholder + log it here, exactly like membership):
  - `affiliates/adfbc`, `affiliates/adsm`
  - `contact`, `directory`, `faq`, `search`, `services`
  - `grow/connect` + `connect/{global-tenders,international-opportunities,matchmaking,trade-missions}`
  - `grow/ecosystem/business-councils`
  - `grow/innovate` + `innovate/sustainability-label` (`innovate/member-privileges` already logged above)
  - `grow/insights`
  - `grow/shape-policy` + `shape-policy/{agenda,working-groups}`
  - `whats-on/{events, events/past, events/upcoming, gallery, news, publications, reports, resources}`
- **Why:** Same root cause as membership — a grey hero passes `tsc`/HTTP 200 and fails the eyes test. Each is a small change (the template `HeroProps` already accept `imageSrc`).
- **Owner:** Frontend dev (wiring) + Design/brand (real photography). Dev-only `design-system/*` demo pages are exempt (404 in prod).
- **Note:** Bespoke photography for each is a brand task; the immediate dev fix is to stop shipping the grey placeholder.

### Grow hub imagery — placeholders wired in sub-run 3a (added 2026-06-14; revised 2026-06-14)
- **What:** The Grow hubs ship with **real, licensed atmospheric placeholders** (no grey heroes) pending bespoke Grow photography. Pages: `/grow/connect` (merged Connect & Grow landing — `/grow` redirects here), `/grow/innovate`, `/grow/shape-policy`, `/grow/insights`.
  - **Heroes:** `connect`/`innovate`/`shape-policy` use `/images/placeholders/membership-hero.png` (shared neutral interim hub hero); `insights` uses the grey `PageHero` fallback (logged under "Wire real hero imagery…" above).
  - **`HubOfferingsSection` accordion images (one per service item):** the "ways we help" section now uses `ImageAccordion` (image-left / accordion-right, matching arbitrateAD) instead of `ProgrammeCluster`, so **each** item needs its own image. All four hubs currently reuse the arbitrateAD set: `arbitratead-offerings.png`, `arbitrateAD/arbitrate-about-1.png`, `arbitrateAD/arbitrate-about-2.png`, `arbitratead-about-right.png` (+ `arbitratead-process-01.png` on `innovate`).
- **Why:** Atmospheric stand-ins assert no fact (cookbook imagery doctrine) and keep the pages reading as designed; the arbitrateAD/membership assets are a consistent interim set, not final Grow art.
- **Once available:** Swap in bespoke Gulf-register Grow photography — one hero per hub + **one atmospheric image per accordion item** (4 for connect/innovate/insights, 3 for shape-policy). Replace the `image:` values in each `frontend/app/[locale]/grow/**/page.tsx`.
- **Owner:** Design/brand (photography) + Frontend dev (swap).

### Grow hub `KeyStrengthsSection` imagery — placeholders wired (added 2026-06-14)
- **What:** The secondary section on `connect` ("Who it's for"), `innovate` ("Why innovation pays"), and `shape-policy` ("Our role") now uses the dark glass-accordion `KeyStrengthsSection` (replacing the light `EditorialIndex` numbered rows). Each requires a **background image** + **one image per accordion item** (3 items × 3 hubs).
  - **Background (all three):** `arbitrateAD/why-arbitrate-bg.png` (component default).
  - **Per-item images (all three reuse the same trio):** `arbitrateAD/arbitrate-about-1.png`, `arbitrateAD/arbitrate-about-2.png`, `arbitratead-offerings.png`.
- **Why:** Interim arbitrateAD stand-ins, not final Grow art.
- **Once available:** Replace the `image:` values (and pass a per-hub `bgImage`) in each `frontend/app/[locale]/grow/{connect,innovate,shape-policy}/page.tsx`.
- **Owner:** Design/brand (photography) + Frontend dev (swap).

### Grow hub stats — confirm or supply real figures (added 2026-06-14)
- **What:** `/grow/connect` renders a `StatsBar` whose values are honest `000+` / `00+` placeholders (the wireframe marked these `[TBC]`; prior JSON values like `2,400+` were unconfirmed and removed per content-honesty rules).
- **Affects:** `frontend/messages/{en,ar}.json` → `connect.stats.*`.
- **Once available:** Replace the placeholder values with confirmed figures (members connected, supply chains, B2B meetings, countries reached / trade missions, introductions, priority markets).
- **Owner:** ADCCI Business Connect & Services (data) + Frontend dev (wiring).

---

## Grow → Connect leaves — sub-run 3b (added 2026-06-14)

### Connect listings — wire the real feeds (no live data exists)
- **What:** `/grow/connect/global-tenders`, `/grow/connect/international-opportunities`, and `/grow/connect/trade-missions` render **illustrative sample items**. There is no real tender / opportunity / mission feed behind them.
- **Note (2026-06-15):** The `IllustrativeNotice` banner was **removed from all three Connect listings** at the client's request — `international-opportunities` (reworked into a hub), `trade-missions`, and now `global-tenders` (`globalTendersHub.notice.*` keys deleted too). No illustrative banner remains; the "sample data, not a live feed" caveat now lives only here in HUMAN-TASKS.
- **Trade Missions (2026-06-15):** Rebuilt to merge the **Chamber Corridors** + **Trade Missions** content briefs onto one page (client decision — the docs list them as two pages, the wireframe and the live route combine them). The fake markets (Germany/Singapore/India) were replaced with the brief's real 2026 destinations — **China, Korea, United States, United Kingdom** (`tradeMissions.markets.*`) — but **sector focus and dates are still "TBC"** and the calendar is not wired to a feed. Mission contact `bd@adcci.gov.ae` is rendered as **plain text** in `tradeMissions.calendar.body` — make it a real `mailto:` link when the section is productionised.
- **Masonry redesign (2026-06-15):** `trade-missions` (calendar) and `global-tenders` (listing) now render a 3-column Pinterest **`MasonryCardGrid`** (left-rail header + mixed borderless image cards / brand-blue accent cards) instead of the `OpportunityListing` card grid. **`global-tenders` lost its search + issuer filter bar** in the swap (the masonry has no filtering) — restore filtering (or reintroduce `OpportunityListing`/`variant="ledger"`) when the live feed lands. The `globalTendersHub.listing.{searchPlaceholder,searchAria,filters*,filter*,empty*,sampleBody}` and `samples.s*Tag0`/`s*Category` keys are now **unused but retained** for that return. Card imagery uses placeholder arbitrateAD assets (`MISSION_IMAGES` / `TENDER_IMAGES` in each page) — see the imagery task below.
- **Why it's blocking:** The sample deadlines, authorities, and mission dates are plausible-looking placeholders. They must be replaced by a real source before launch — a fake deadline can mislead a business into acting. On the page that still shows the notice, it must stay until the feed is live.
- **Where:** Sample text lives in `frontend/messages/{en,ar}.json` → `globalTendersHub.samples.*`, `internationalOpportunities.samples.*`, `tradeMissions.{markets,calendar}.*`. The pages build `MasonryCard[]` (tenders, trade-missions) / `OpportunityItem[]` (international-opportunities) in `frontend/app/[locale]/grow/connect/**/page.tsx`.
- **Once available:** Feed the grid from the real data source (CMS/API), drop the `IllustrativeNotice`, give each item a real `href` to a detail page, and translate the AR (`[TRANSLATE]` markers).
- **Owner:** ADCCI Business Connect & Services (data/feed) + Frontend dev (wiring).

### Connect leaves — hero + mission imagery (atmospheric placeholders)
- **What:** The four leaves ship with **real, licensed atmospheric placeholders** (no grey heroes), pending bespoke Grow photography.
  - Heroes: `global-tenders` → `/images/arbitratead-bg.png`; `international-opportunities` → `/images/placeholders/membership-apply-hero.png`; `trade-missions` → `/images/arbitrateAD/why-arbitrate-bg.png`; `matchmaking` → `/images/placeholders/membership-hero.png`.
  - Mission cards (`trade-missions` calendar) + the Chamber Corridors `ImageAccordion` reuse `MISSION_IMAGES` — `arbitratead-about-left.png`, `arbitratead-about-right.png`, `arbitrateAD/arbitrate-about-1.png`, `arbitrateAD/arbitrate-about-2.png`.
  - **Past Mission Highlights** now renders through `SectorReportsSection` (the international-opportunities carousel). Cards use **interim Lucide icons** (`Handshake`, `Users`, `LineChart`) over the glass `icon-bg`, **placeholder summary copy** (`tradeMissions.highlights.*`), and the "Read summary" CTA has **no detail/gallery link yet**. Swap for real post-mission summaries + a highlights gallery/destination once published.
  - Process steps (all leaves): every "How it works / How to participate / What to expect" section uses `ProcessStepsSection` in **image-carousel mode**, reusing `arbitratead-process-01..04.png` as step images — `matchmaking` (4), `international-opportunities` (3), `global-tenders` (3), `trade-missions` (4).
- **Once available:** Swap in Gulf-register Grow photography — one hero per page + one image per mission card + per-leaf process-step images.
- **Owner:** Design/brand (photography) + Frontend dev (swap).

### Connect forms — backend wiring
- **What:** The tender-alerts / register-interest / request-a-match forms (`RequestInterestForm`) are **UI + client validation only** with an in-page success state ("Demo only — no data is sent"). No submission is persisted or emailed.
- **Once available:** Wire each form to the real endpoint (CRM / mailing list / matchmaking intake) and remove the "Demo only" note from the success copy (`*.successBody` keys).
- **Owner:** Backend / integrations + Frontend dev.

### International Opportunities hub — spotlight images, success story, AR translation (added 2026-06-15)
- **What:** `/grow/connect/international-opportunities` was rebuilt as a sub-hub (per `docs/wireframes/v2.2/grow-connect-international-opportunities.html` + the `Business Connect.docx` brief, p6). New sections ship with placeholders:
  - **Spotlight images** (`SpotlightLinkSection`): Trade Missions → `/images/arbitrateAD/arbitrate-about-2.png`; Global Tenders → `/images/arbitratead-offerings.png`. Need bespoke imagery for each programme.
  - **Opportunity card icons** (`SectorReportsSection`): the curated-opportunities carousel now uses **interim flat Lucide icons** (`Cpu`, `Factory`, `Truck`, `Leaf`, `Ship`, `HeartPulse` — one per opportunity, via the new `icon` slot on `SectorReportSlide`). These are placeholders. **Source the bespoke isometric line-icon set** (the box/basket+arrow style in Figma, matching the home page's 3D glass icons) from IconScout / Streamline / the designer, drop the SVGs in `/public`, and swap them onto the slides' `icon` (or `iconSrc`). The flat Lucide set does not match the isometric house style.
  - **Member success story** (`TestimonialSpotlight`): the quote/name/role (`story.*` keys) is a **placeholder** drawn from the wireframe's sample (Korea trade-mission). Needs a real, attributable member testimonial — see also "Supply real member testimonials" above.
- **Translation:** the whole `internationalOpportunities` namespace in `messages/ar.json` is `[TRANSLATE]` (124 keys) — needs Arabic.
- **Once available:** Swap the two spotlight images, replace the success-story quote with a real one, translate AR.
- **Owner:** Design/brand (imagery) + ADCCI Business Connect (testimonial) + translation vendor.

## Home page (feat/carousel-report-card, added 2026-06-15)

### Sector Reports carousel — Arabic body copy (now visible)
- **What:** `home.bei.slide0Body` / `slide1Body` / `slide2Body` in `frontend/messages/ar.json` are still `[TRANSLATE]` placeholders. The `ReportCard` refactor now renders the report `body` on the desktop carousel card (it was dead/unrendered before), so the placeholder text is **visible on the Arabic home page** until translated.
- **Once available:** Translate the three `slideNBody` strings; drop the `[TRANSLATE]` markers.

## What's On — Slice 04 (events + news editorial elevation) (added 2026-06-15)

### What's On filtering — wire `FilterTabs` to a live feed
- **What:** Events and News ship a quiet `FilterTabs` row (the editorial replacement for the old `text-[13px]`/`bg-white/90` pill bars). It is **presentational only** — selecting a category moves the underline but does not filter content, because no content feed exists yet.
- **Once available:** Wire the active filter to the real CMS/API query (server search params or client filter over the feed) and add an empty state for zero results. A single-value category collapses automatically (the component renders nothing for ≤1 option).
- **Owner:** ADCCI content/CMS (feed) + Frontend dev (wiring).

### Events & News content — real CMS data (dates, venues, registration, articles)
- **What:** All event and news content is **visibly-sample placeholder** drawn from i18n (`events.e0–e3`, `events.pe0–pe5`, `events.detail.*`, `news.n0–n3`, `news.article.*`). Event dates, times, venues, and registration are **not real** — a plausible-fake event date can send a member to the wrong venue on the wrong day.
- **Specifically:** the event-detail register **and** add-to-calendar CTAs both link to `/contact` as an **interim** — there is no real registration URL or ICS feed yet. The two detail pages (`abu-dhabi-business-week`, `adcci-singapore-mou`) are **single representative static pages**, not one-per-item.
- **Once available:** Replace placeholder copy with real CMS-fed events/articles, wire real registration links, and generate per-item detail routes from the feed.
- **Owner:** ADCCI content/CMS + Marketing/Events.

### What's On imagery — real event & newsroom photography
- **What:** Events, event detail, and news pages use **real, licensed atmospheric stand-ins** (no grey tiles) reused from the arbitrateAD set — `/images/arbitrateAD/events/event-*.png`, `world-map.png`, `arbitrate-about-1/2.png`, `ab-role-bg.png`. These are atmospheric only; none depict the specific events or stories named.
- **Once available:** Swap in real ADCCI event photography (per event) and newsroom imagery (per article). Where an image would depict a **specific named event or person**, supply a real photo or keep an honest captioned placeholder — never fabricate.
- **Owner:** Design/brand (photography) + Frontend dev (swap).

### Arabic translations — What's On Slice 04 additions
- **What:** New/changed keys in `messages/ar.json` are `[TRANSLATE]`: `events.featured.*`, `events.past.body`, `events.pe0–pe5*`, `events.detail.*`, `events.filter.aria`, `news.featured.*`, `news.article.*`, `news.filter.aria`.
- **Owner:** Translation vendor.

## What's On — Slice 04b (editorial elevation pass) (added 2026-06-15)

### Programme, stats, and related rails — fabricated placeholder content
- **What:** The editorial elevation added three content areas backed by **plausible-fake placeholder copy**, all via i18n:
  - **Event-detail programme** (`events.programme.d0–d3*`) — a four-day Business Week agenda. The day titles, times, and descriptions are invented.
  - **Dark "by the numbers" stat bands** on the Events and News landings (`events.stats.s0–s3*`, `news.stats.s0–s3*`) — delegate counts, sectors, agreements, story totals etc. are **invented metrics**, not measured.
  - **"Related" / "More" carousels** on both detail pages reuse the other sample events/articles (`e1–e3`, `n1–n3`) — they are **not** an editorially curated related set.
- **Once available:** Replace with real programme schedules, real published figures (verified by ADCCI), and a real related-content query from the CMS.
- **Owner:** ADCCI content/CMS + Marketing/Events.

### Article/event share links — placeholder canonical URL + share metadata
- **What:** The share row on both detail pages (`*.share.linkedin/x/email`) builds LinkedIn/X/email share-intent URLs from a hardcoded placeholder canonical `https://www.adcci.gov.ae` (`SHARE_URL` const in each detail page). There is no per-page canonical URL or OG/share metadata yet.
- **Once available:** Wire the real per-article/per-event canonical URL and add Open Graph / Twitter-card metadata so shared links render rich previews.
- **Owner:** Frontend dev + Marketing.

### Arabic translations — editorial elevation additions
- **What:** Further `[TRANSLATE]` keys in `messages/ar.json`: `events.agenda.*`, `events.archive.*`, `events.recap.*`, `events.stats.*`, `events.programme.*`, `events.related.*`, `events.detail.share.*`, `news.more.*`, `news.stats.*`, `news.related.*`, `news.article.share.*`.
- **Owner:** Translation vendor.

## What's On — Slice 05 (media pages: gallery, publications, reports, resources) (added 2026-06-15)

### Media-page imagery — real gallery photos, publication/report covers
- **What:** Gallery, Publications, Reports, and Resources use **real, licensed atmospheric stand-ins** (no grey tiles) reused from the arbitrateAD / home / about sets. The Gallery's 12 images are atmospheric only — captions (`gallery.items.g0–g11`) describe generic scenes and do **not** assert the photo is from a specific named event. Publication/report/resource cards use stand-in cover art.
- **Once available:** Swap in real captioned ADCCI event photography for the gallery and real publication/report cover art. Where a caption would name a specific event, supply the matching real photo or keep an honest generic caption — never fabricate the tie.
- **Owner:** Design/brand (photography) + Frontend dev (swap).

### Reports "by the numbers" — placeholder figures
- **What:** The Reports intro `StatsBar` uses **visibly-fake** figures (`reports.stats.s0–s3Value` = `00+` / `000+`) because no measured numbers exist yet.
- **Once available:** Replace with real, ADCCI-verified figures (reports published, businesses surveyed, sectors tracked, years of data).
- **Owner:** ADCCI content/BEI.

### Media pages content — real CMS data + live feed/filtering
- **What:** Publications (`p0–p2`), Reports (`r0–r2`), Resources featured (`featured.f0–f2`), and the Gallery items are **representative sample content** via i18n, not a live feed. Download CTAs link to in-site pages as an interim — there are no real PDF/asset URLs yet. The old wireframe filter strips and pagination were intentionally dropped (the in-page-nav-style tab rows); restore real filtering/pagination when the feed lands.
- **Specifically:** the Gallery media-enquiry form (`RequestInterestForm`) has **no backend** — submit flips to an in-page success state only.
- **Once available:** Wire real CMS-fed listings + asset download URLs, reinstate filtering/pagination/empty states over the live feed, and connect the media-enquiry form to a real endpoint/inbox.
- **Owner:** ADCCI content/CMS + Frontend dev.

### Arabic translations — What's On Slice 05 additions
- **What:** New/rewritten keys in `messages/ar.json` are `[TRANSLATE]`: the full `gallery.*` (grid, lightbox, items g0–g11, press, cta), `publications.*` (hero, featured, more, newsletter, cta), `reports.*` (hero, intro, stats, library, r0–r2 Type, cta), and `resources.*` (hero, types incl. CTAs, featured f0–f2, cta).
- **Owner:** Translation vendor.

## Editorial template-family refactor (2026-06-15)

### Arabic translations — editorial card-family additions
- **What:** New `[TRANSLATE]` keys in `messages/ar.json`: `card.byLabel` / `card.readLink` (news, events, publications, resources), `filters.*` facet labels (all 6 What's On namespaces), `news.nXAuthor` / `news.nXReadTime` (n1–n3), and `events.anchors.*` (Upcoming / Past / By the Numbers).
- **Owner:** Translation vendor.

### Editorial filter UI — ✅ DONE (live, in-column) — superseded by What's On Slice 06
- **What:** The filter bar is now **built and live** — `FilterBar` + `useFacetFilter` (`frontend/components/blocks/FilterBar.tsx`) filter the in-page item set client-side (no Apply button), driven by each variant's `taxonomy[]`. Pills derive from the localized values present, so single-value facets collapse. Live on news, upcoming, publications, reports, resources, gallery, and the past-events archive (type pills + year spine).
- **Remaining (live CMS feed):** swap the static i18n-keyed item sets for real CMS-fed listings + sort + pagination; the filter UI drops in unchanged over the feed.
- **Owner:** ADCCI content/CMS (feed) — UI done.

### Net-new editorial use cases — scoped OUT of the template family
These are **separate builds** (different interaction, not just different fields) — do NOT cram into the listing/detail/hub family:
- **Event registration flow** — transactional; reuse the membership `FormPageTemplate` form family.
- **Gallery lightbox** — already built as the `MediaGallery` block (distinct overlay interaction); no further family work.
- **Interactive report / data viewer** — embedded data viz for reports.
- **Search results** — distinct results surface (a `search` namespace already exists in messages).
- **Owner:** Frontend dev + ADCCI (scope/priority).

## What's On & Media surface — full build (Slice 06, 2026-06-15)

### Route move — media children now live under `/whats-on/media/*`
- **What:** News, Gallery, Publications, Reports, Resources moved from `/whats-on/<x>` to `/whats-on/media/<x>` under the new **Media Room hub** (`/whats-on/media`). All internal links (nav, footer, home, grow/insights, cross-page CTAs) were updated.
- **Action:** Add 301 redirects from the old `/whats-on/{news,gallery,publications,reports,resources}` paths to the new `/whats-on/media/...` paths (and update any external/printed links, sitemaps, analytics).
- **Owner:** Infra / SEO.

### Real imagery — events, covers, gallery, hero atmospherics
- **What:** Every image on the surface is a curated **placeholder** reused from existing assets (events, about, home). No image repeats within any single list, but assets are shared across pages.
- **Action:** Supply real Gulf-register photography for event recaps + hub heroes, and **bespoke cover art** for each publication and report (portrait `3:4`). Replace per page.
- **Owner:** ADCCI brand / content + design.

### Real content honesty — dates, venues, page counts, stats
- **What:** Event dates/venues (`eN`, `peN`), publication/report dates + **page counts** (`pNPages`, `rNPages`), resource formats, and the Reports "by the numbers" stats (still placeholder `00+` / `000+`) are **representative/visibly-fake sample content** in i18n.
- **Action:** Replace with real, verified figures before launch — a plausible-but-wrong event date or report stat misleads members.
- **Owner:** ADCCI content / BEI / events team.

### Download assets + per-item detail pages
- **What:** Publication + Report detail pages exist as **single representative pages** (`abu-dhabi-economic-bulletin-q1-2025`, `adcci-annual-report-2024`); all listing covers + resource rows link to them or to in-site pages. Download CTAs point to `adcci.gov.ae` as a placeholder — there are **no real PDF/asset URLs**, and **no per-item detail page per publication/report**.
- **Action:** Wire real PDF/asset download URLs and generate a detail page per item (CMS-fed). The `DetailPageTemplate` + `ArticleBody` + sticky meta/download panel pattern is ready.
- **Owner:** ADCCI content/CMS + Frontend dev.

### Arabic translations — Slice 06 additions
- **What:** New `[TRANSLATE]` keys in `messages/ar.json`: the whole `media.*` hub namespace; `common.filters.*` (all / empty); `events.*` (hero.cta, featured.label, archive.spineAria, upcoming events e4–e7, past events pe6–pe11); `news.*` (n4–n7); `publications.*` (list, sectors/pages pN, p3–p5, detail); `reports.*` (featured, grid, filters.typeLabel, rN pages, r3–r4, detail); `resources.*` (download/open labels, list, res0–res7).
- **Owner:** Translation vendor.

---

## Services page (editorial rebuild — 2026-06-16)

### Confirm/replace service-card external destinations
- **What:** Each service card on `/services` opens an **external portal link in a new tab**. Exact deep links are unknown, so cards point at best-known public roots: arbitrateAD → `https://www.arbitratead.ae`, TAMM Services → `https://www.tamm.abudhabi`, all other seven services → `https://www.adcci.gov.ae`.
- **Action:** Supply the real per-service portal/application URLs (Certificate of Origin, Commercial Attestation, Document Legalisations, Chamber Membership, Business Advisory, Sustainability Label, Market Access) and replace the `href`s in `frontend/app/[locale]/services/page.tsx` (`SERVICES` array).
- **Owner:** ADCCI digital / portal team.

### Bespoke services hero image
- **What:** The `/services` hero reuses `/images/home/services-bg.png` (the home services-section image) — real atmospheric imagery, not grey, but shared.
- **Action:** Supply a bespoke Gulf-register hero photograph for the Services page and swap `imageSrc` in `frontend/app/[locale]/services/page.tsx`.
- **Owner:** ADCCI brand / content + design.

### Verify processing-time claim ("most within 24–48 hours")
- **What:** The featured Certificate-of-Origin treatment and `services.howItWorks.s1Body` state most services are processed "within 24–48 hours"; `services.faqs.a1` separately says "1–2 business days" (and 4-hour urgent). These are real promises to businesses and must be consistent + accurate.
- **Action:** Confirm the true SLA per service and reconcile the two copy lines (`messages/{en,ar}.json → services.howItWorks.s1Body` and `services.faqs.a1`).
- **Owner:** ADCCI services / operations.

### Real member testimonials (Services)
- **What:** The three member quotes on `/services` (`services.testimonials.t0–t2`) are pre-existing **placeholder** quotes with plausible names — not verified, attributed members.
- **Action:** Replace with real, attributed member testimonials (with consent), or mark the section as illustrative. Never invent quotes.
- **Owner:** ADCCI marketing / content.

### Arabic translations — Services additions
- **What:** New `[TRANSLATE]` keys in `messages/ar.json`: `services.catalogue.categoryLabel`, `services.catalogue.featuredTag`, `services.catalogue.applyCta`, `services.catalogue.s0Cat–s8Cat`, `services.testimonials.title`, and `common.opensNewTab`. Note: each `s{i}Cat` value must stay **identical** to its matching category label (`catTrade`/`catMembership`/`catLegal`/`catBusiness`) in Arabic, or the live category filter won't match.
- **Owner:** Translation vendor.

## Nav refactor — outstanding routes (added 2026-06-15)

### Wire up missing routes referenced by the nav overlay

The nav overlay links to the following routes that do not yet exist (IA pass will create them):

- `/find-businesses` — "Find Businesses" in the top-bar cluster and overlay quick links
- `/login` — Login action in cluster and quick links
- `/explore/about` — About the Chamber hub landing page
- `/grow/insights` — Access Market Insights hub landing page (slim for now)
- `/services/directory` — Browse All Services full directory
- `/whats-on/media` — Media Room hub landing page

Until the IA pass creates these, links resolve to 404. No redirects should be added here; the IA pass handles route creation.
- **Owner:** Frontend dev (IA pass).

### Supply A–Z Index route

The overlay quick links include an "A–Z Index" entry (`nav.overlay.quickAZ`) currently pointing to `href="#"`.
- **Once available:** Replace `href: "#"` in `frontend/components/nav/nav.config.ts` `quickLinks` array with the real route slug.
- **Owner:** Frontend dev (IA pass) + content team (A–Z page content).

## FAQ page rebuild (new-branch-faq-page-snappy-badger, 2026-06-16)

### Verify FAQ service processing-time claims
- **What:** `faqs.services.a0` states "Standard processing is 1–2 business days. Urgent processing (within 4 hours) is available for members at an additional fee." These are real promises to real businesses — confirm they match current portal SLAs before launch.
- **Where:** `frontend/messages/en.json` → `faqs.services.a0`.
- **Owner:** ADCCI Services / operations team.

### Arabic translations — FAQ rebuild additions
- **What:** New key `faqs.cats.filterLabel` added in this sprint. Currently marked `[TRANSLATE] Filter by topic` in `ar.json`.
- **Where:** `frontend/messages/ar.json` → `faqs.cats.filterLabel`.
- **Owner:** Translation team.
