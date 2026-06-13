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

### Standardise membership tier names
- **What:** Sitemap (`docs/sitemap/ia-proposed-v1.md`) lists `Essential / Elite / Elite Plus`; `join.html` wireframe shows `Sole Proprietor / SME / Corporate`. They're not synonyms.
- **Why it's blocking:** `join` and `join/apply` pages can't be built until the canonical tier names exist.
- **Owner:** Membership team / Ali Ahmad Mohssin.
- **Once decided:** Add canonical labels to `messages/{en,ar}.json` under `membership.tiers.*`; remove the loser from the docs.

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

## Affiliate pages — placeholder assets (feat/affiliate-pages-sprint)

### Supply per-affiliate hero background images
- **Affects:** SKEA, ADYBC, ADBWC, EFA pages — all currently using `/images/arbitratead-bg.png`
- **Path convention:** `/images/{slug}-bg.png` (e.g. `/images/skea-bg.png`)
- **Owner:** Design team

### Supply per-affiliate logo files
- **Affects:** SKEA, ADYBC, ADBWC pages — currently using `/svg/logo.svg` (ADCCI placeholder)
- **EFA is done** — `/images/affiliates/emirates-franchise.png` already exists
- **Path convention:** `/svg/{slug}-logo.svg` or `/images/affiliates/{slug}.png`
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

## Explore pages — placeholder images & pending data (added 2026-06-11)

### [OUR HISTORY] Hero background image
- **What:** `/images/about/our-history-bg.png` does not exist. Currently using `/images/about/about-page-bg.png` as placeholder.
- **Affects:** `frontend/app/[locale]/about/our-history/page.tsx` — PageHero `imageSrc`.
- **Owner:** ADCCI design / brand.

### [OUR HISTORY] Timeline milestone images
- **What:** Each of the 7 timeline milestone entries uses `/images/about/about-page-02.png` as a placeholder. Needs 7 distinct historical images: 1969 foundation, 1999 SKEA, 2001 ADBWC, 2014 EFA, 2019 50th anniversary, 2024 arbitrateAD, 2024 ADFBC.
- **Affects:** `frontend/app/[locale]/about/our-history/page.tsx` — timeline Image `src` props.
- **Owner:** ADCCI archive / communications.

### [LEADERSHIP] Hero background image
- **What:** `/images/about/leadership-bg.png` does not exist. Currently using `/images/about/about-page-bg.png` as placeholder.
- **Affects:** `frontend/app/[locale]/about/leadership/page.tsx` — PageHero `imageSrc`.
- **Owner:** ADCCI design / brand.

### [LEADERSHIP] Board of Directors — names, titles, photos
- **What:** 8 board member cards show "Board Member" as both name and role. Real names, official titles, and portrait photos needed.
- **Affects:** `frontend/messages/en.json` keys `leadership.board.m1Name` – `m8Name` and corresponding `m1Role` – `m8Role`; also `ar.json` with official Arabic names.
- **Owner:** Abdullah Babakir / Corporate Affairs (per wireframe data note).

### [LEADERSHIP] Executive Team — Director General and department director names, titles, photos
- **What:** DG and 6 department director cards use placeholder names/roles. Confirmed names, approved titles, and photos needed.
- **Affects:** `frontend/messages/en.json` keys `leadership.executive.dgName`, `executive.m0Name`–`m5Name`; `executive.m0Role`–`m5Role`. Also `ar.json`.
- **Owner:** HR / Corporate Communications (per wireframe data note).

### [PARTNERS] Hero background image
- **What:** `/images/about/partners-bg.png` does not exist. Currently using `/images/about/about-page-bg.png` as placeholder.
- **Affects:** `frontend/app/[locale]/about/partners/page.tsx` — PageHero `imageSrc`.
- **Owner:** ADCCI design / brand.

### [PARTNERS] Partner logo images for marquee
- **What:** `LogoMarquee` on the Partners page shows placeholder tiles for 14 partner organisations (ADDED, ADIO, Khalifa Fund, Hub71, ADGM, FCSC, plus 8 international chamber logos). Once real SVG/PNG logos are provided, add them as `imageLabel` (or swap `LogoTile` to use `<Image>` by updating the marquee items with actual `imageSrc` paths).
- **Affects:** `frontend/app/[locale]/about/partners/page.tsx` — `marqueeItems` array; also update `frontend/components/blocks/LogoMarquee.tsx` if direct image rendering is needed.
- **Owner:** Muna Al Ghafri (per wireframe data note).

### [PARTNERS] Business Councils — full verified list by region
- **What:** The 5 regional lists in the Global Chamber Network section are sourced from the wireframe and may be incomplete. Full verified lists per region needed.
- **Affects:** `frontend/messages/en.json` and `ar.json` keys `partners.network.r0Body` – `r4Body`.
- **Owner:** International Relations team / ADCCI.

### [FOOTER] Social media URLs
- **What:** LinkedIn, X, and Instagram links in the footer use `href="#"` placeholders. Replace with real ADCCI social profile URLs.
- **Affects:** `frontend/components/Footer.tsx` — `SocialLink` for LinkedIn, X (Twitter), and Instagram.
- **Owner:** Communications / Social media team.

### [MEMBER PRIVILEGES] Partner catalogue table
- **What:** The partner offers catalogue section is a placeholder. A full interactive table/grid of partner benefits (similar in structure to Emirates Skywards partners) needs to be designed and populated with real partner data.
- **Affects:** `/en/grow/innovate/member-privileges` — catalogue section.
- **Owner:** Marketing / Partnerships team — needs partner list, offers, logos, and activation URLs.

### [MEMBER PRIVILEGES] Hero background image
- **What:** The page hero uses a generic image label only. A real hero background image for the Member Privileges page is needed.
- **Affects:** `frontend/app/[locale]/grow/innovate/member-privileges/page.tsx` — `<PageHero imageLabel="Member Privileges" />`.
- **Owner:** Design / Brand team.

### [MEMBER PRIVILEGES] Intro section right-column image
- **What:** The intro section has a placeholder `img-ph` div (h-440). A real image representing the Member Privileges programme is needed.
- **Affects:** `frontend/app/[locale]/grow/innovate/member-privileges/page.tsx` — intro section.
- **Owner:** Design / Brand team.

### [MEMBER PRIVILEGES] Member Portal link
- **What:** The "Browse Partner Offers" and "Confirm Your Membership" step refer to a Member Portal. The actual Member Portal URL needs to be wired into the browse CTAs.
- **Affects:** `frontend/app/[locale]/grow/innovate/member-privileges/page.tsx` — intro and catalogue Browse buttons (`href="/membership"` is a placeholder).
- **Owner:** IT / Membership team.

### [HOME / SECTOR REPORTS] Real sector-report URLs for BEI carousel
- **What:** The three sector-report cards on the home page Economic Outlook carousel use `href="#"` as a placeholder. Each card should link to the published report PDF or detail page.
- **Affects:** `frontend/app/[locale]/page.tsx` — `slides` array passed to `<EconomicOutlookSection>` (slide0, slide1, slide2 `href` props).
- **Owner:** Content / Research team — needs the published PDF URLs or report detail page paths for the three BEI sector reports.
