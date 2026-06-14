# Affiliate Page Building Process

**Applies to:** Every new affiliate page under `frontend/app/[locale]/network/{slug}/page.tsx`.

## Reference implementation

Before writing any page, read: `frontend/app/[locale]/network/arbitratead/page.tsx`

That file is the canonical template. Every new page follows the same structural skeleton — only the namespace, logo, and content differ.

## Canonical block sequence

In order, every affiliate page contains:

1. `<Navbar />`
2. `<AffiliateHeroSection>` — full-bleed hero with logo + glass panel
3. `<EditorialAboutSection>` — two-column about with image + body + optional tags
4. `<VisionMissionPanel>` — full-bleed section with interactive vision/mission tab switch
5. `<section page-x section-y-md>` wrapping `<SectionHeader>` + `<ImageAccordion>` — core offerings
6. `<KeyStrengthsSection>` — full-bleed dark section with left col title + right glass accordion (one item open at a time, image per item)
7. `<StatsBar layout="editorial">` — light editorial stats list (label left / large value / desc, row-separated)
8. `<div bg-scrim-5>` wrapping `<LeadershipGrid>` — team section
9. `<GlobalLatestNewsEvents locale={locale} eyebrow={t('events.eyebrow')}>` — global 8-item ADCCI event carousel
10. `<FullBleedGlassSection>` — ecosystem/role section with full-bleed background
11. `<section page-x section-y-lg>` with `<AsymmetricImageGrid>` + `<SectionHeader>` + `<Button>` + `<TextLink>` — inline CTA (never `CTABanner`)
12. `<NetworkAffiliatesStrip>` — other affiliates strip
13. `<Footer />`

**Do not omit sections.** If content is TBC (e.g., leadership names), use placeholder values — never skip the section.

## Step-by-step build sequence

### 1. Read the wireframe
`docs/wireframes/{slug}.html` — note section order, image layouts, tab/accordion structure, CTA placements. The wireframe is the source of truth for information architecture.

### 2. Read the i18n content
Scan `frontend/messages/en.json` for the `{slug}` namespace. Know exactly which keys exist before writing the page. If keys are missing, add them to both `en.json` AND `ar.json` (with `[TRANSLATE]` prefix for AR) before writing any JSX.

### 3. One `getTranslations` call per page
```tsx
const t = await getTranslations({ locale, namespace: '{slug}' });
```

`GlobalLatestNewsEvents` handles its own `common` namespace internally — do not add a `tCommon` call to the page. If you ever need `common.*` keys directly on a page for another reason, add a second call only then. Never call `t('common.carousel.prev')` with the page-namespaced `t` — next-intl scopes to one namespace per call.

### 4. Block mapping — check props before writing

Always read the block's TypeScript interface before using it. The contract changes:
- `VisionMissionPanel` takes `vision: {title, body}` and `mission: {title, body}` — not flat strings.
- `ImageAccordion` items require `image` (a real path) as a required field.
- `LeadershipGrid` `header.body` is optional — omit it when the namespace has no `description` key.
- `NetworkAffiliatesStrip` items accept either `desc` (text) or `logoSrc`/`logoAlt`/`logoWidth`/`logoHeight` (logo).

### 5. Images — use placeholders explicitly

If per-page images don't exist yet, use arbitrateAD assets. Document every placeholder in HUMAN-TASKS.md. Placeholder paths that are safe to reuse:
- Hero bg: `/images/arbitratead-bg.png`
- About left: `/images/arbitrateAD/arbitrate-about-1.png`
- About right: `/images/arbitrateAD/arbitrate-about-2.png`
- Offerings: `/images/arbitratead-offerings.png`
- Ecosystem bg: `/images/arbitrateAD/ab-role-bg.png`
- Events (4 available): `/images/arbitrateAD/events/event-*.png`
- Leadership: `/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png`

**Never create 0-byte placeholder files.** Next.js `<Image>` will fail silently if the file is empty.

### 6. Strength cards — always `<KeyStrengthsSection>`

Always use the `KeyStrengthsSection` block. Never build inline JSX for this section:
```tsx
<KeyStrengthsSection
  eyebrow={t('strengths.eyebrow')}
  title={t('strengths.title')}
  items={[
    { title: t('strengths.card0Title'), body: t('strengths.card0Body'), image: '/images/arbitrateAD/arbitrate-about-1.png' },
    { title: t('strengths.card1Title'), body: t('strengths.card1Body'), image: '/images/arbitratead-about-right.png' },
    { title: t('strengths.card2Title'), body: t('strengths.card2Body'), image: '/images/arbitratead-process-02.png' },
    { title: t('strengths.card3Title'), body: t('strengths.card3Body'), image: '/images/arbitrateAD/arbitrate-about-2.png' },
    { title: t('strengths.card4Title'), body: t('strengths.card4Body'), image: '/images/arbitratead-process-03.png' },
  ]}
/>
```

### 7. i18n key naming conventions for affiliate pages

Stats: `sectionLabel`, `s0Label`, `s0Value`, `s0Desc` (not `stat0*`).
Events: `event0Type`, `event0Title`, `event0Date`, `event0Location`.
Leadership: `member0Name`, `member0Role`, `member0Bio` (no `description` on the section header — only `eyebrow` and `title`).
Offerings: `item0Title`, `item0Body`, `item0Feature0`–`Feature2`, `item0Cta`.
Strengths: `card0Title`, `card0Body`.

### 8. Quality checks before committing

Run in order:
- `/i18n-check` — key parity EN↔AR, no hardcoded strings, no orphan keys
- `/rtl-check` — no physical direction classes (`ml-`, `mr-`, `pl-`, `pr-`, `left-`, `right-`)
- `/ds-check` — no raw Tailwind, no off-grid spacing, no border-b/border-t section dividers
- TypeScript: `node_modules/.bin/tsc --noEmit` from `frontend/`

All must pass before committing.

## VisionMissionTab vs VisionMissionPanel

| Component | Use when |
|---|---|
| `VisionMissionTab` | **arbitrateAD only** — hardcoded translation keys, not reusable |
| `VisionMissionPanel` | **All other affiliate pages** — accepts vision/mission as props |

**Never use `VisionMissionTab` on a non-arbitrateAD page.**

## ProcessStepsSection — the single "how it works" block

`ProcessStepsSection` is the one "how it works / what to expect" block — always a **horizontal numbered carousel** (ordinal → dot-line divider → optional image → title → body), never a vertical text list. `steps[].image` is **optional**: text-only steps render the identical card minus the media, so a flow looks the same whether or not per-step images exist. (The former `ProcessFlow` block is retired/merged in; don't reach for it.) When images are still placeholders, document them in HUMAN-TASKS.md.

## GlobalLatestNewsEvents — never rebuild inline

All affiliate pages use `<GlobalLatestNewsEvents locale={locale} eyebrow={t('events.eyebrow')} />`. This server component reads 8 global ADCCI events from `common.latestEvents` and wraps `LatestNewsEventsSection` — pages never re-construct items, never pass `prevAriaLabel`/`nextAriaLabel`, and never import `LatestNewsEventsSection` directly.

The `tCommon` call is not needed on pages that use `GlobalLatestNewsEvents`; the component handles its own `getTranslations` call internally.

## NetworkAffiliatesStrip — other affiliates only

The strip shows the other affiliates, not the current page's affiliate. Each page explicitly sets the 4 other affiliates:
- SKEA page: arbitrateAD, ADYBC, ADBWC, EFA
- ADYBC page: arbitrateAD, SKEA, ADBWC, EFA
- ADBWC page: arbitrateAD, SKEA, ADYBC, EFA
- EFA page: arbitrateAD, SKEA, ADYBC, ADBWC

## CTA section — always `AsymmetricImageGrid` + `SectionHeader` inline

Affiliate pages never use `CTABanner`. The "Get Started" section is always built inline:

```tsx
<section className="page-x section-y-lg">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
    <AsymmetricImageGrid
      images={[
        '/images/arbitratead-about-left.png',       // placeholder — left portrait
        '/images/arbitrateAD/arbitrate-about-2.png', // placeholder — top landscape
        '/images/arbitratead-process-01.png',        // placeholder — bottom landscape
      ]}
    />
    <div className="flex flex-col gap-8">
      <SectionHeader eyebrow={t('ctaBanner.eyebrow')} title={t('ctaBanner.title')} body={t('ctaBanner.description')} size="xl" />
      <div className="flex items-center gap-4 flex-wrap">
        <Button variant="outline-dark" size="sm" href="…" target="_blank" rel="noopener noreferrer">
          {t('ctaBanner.visitCta')}
        </Button>
        <TextLink href={`/${locale}/affiliates-hub`} size="sm" direction="end">
          {t('ctaBanner.backCta')}
        </TextLink>
      </div>
    </div>
  </div>
</section>
```

This inline pattern is now codified as the **`ClosingCTASection`** block (`frontend/components/blocks/ClosingCTASection.tsx`) — the **standard closing CTA for every page** (templates render `closingCta` through it). Prefer the block over hand-built JSX. The flat-black `CTABanner` `dark` variant is **retired** for closing CTAs; `CTABanner` `brand`/`light` survive only as deliberate colored accent bands.

## Button label strings — no arrows

Button label translation keys must be plain text. Never bake `→`, `←`, or `↗` into a string used as a `<Button>` label. Icons are opt-in via JSX children:

```tsx
// ✓ plain label — icon added in JSX if wanted
<Button variant="outline-dark" size="lg" href={ctaHref}>
  {ctaLabel}
  <IconArrow direction="end" size={12} />
</Button>

// ✗ arrow baked into the string
ctaLabel = 'Apply for SKEA →'
```

This applies to: `hero.learnCta`, `about.visitCta`, `about.joinCta`, `ctaBanner.visitCta`, and any other key that feeds a `<Button>` child. External-link `↗` suffixes on text link labels (TextLink, anchor text) are separately acceptable when the design calls for them.

## Common mistakes (updated from review)

_(This section grows after each PR review. Run `/reflect` after corrections to add entries.)_

- **Using `VisionMissionTab` instead of `VisionMissionPanel`** — Tab is hardcoded to arbitrateAD keys.
- **Calling `t('common.carousel.*')` with a page-namespaced `t`** — the solution is not `tCommon`. Use `GlobalLatestNewsEvents` which handles carousel aria-labels internally. Affiliate pages need only one `getTranslations` call.
- **Omitting `ariaLabel` from `StatsBar`** — accessibility requirement; always pass `ariaLabel={t('stats.sectionLabel')}`.
- **Using `section-y-md` wrapper around `LeadershipGrid`** — LeadershipGrid applies its own `section-y-md` internally; wrapping in another adds double padding.
- **Building any affiliate section as ad-hoc inline JSX when a block exists** — always reach for the block first. `KeyStrengthsSection`, `VisionMissionPanel`, `GlobalLatestNewsEvents`, and the CTA inline pattern all exist precisely so pages don't build their own variants.
- **Passing `body` to `LeadershipGrid` header when no `description` key exists** — TypeScript won't catch this if you fabricate a key; check en.json first.
- **Baking `→` / `←` / `↗` into button label translation strings** — icons are opt-in JSX children; strip all arrows from strings used as `<Button>` label props.
- **`VisionMissionPanel` using a glass card layout** — the component must use the full-bleed dark layout (matching `VisionMissionTab`): 800px section, background image with dark overlay, tab switcher at top, `text-display-0` title + `text-body-md` body in a horizontal row at the bottom. No card, no `ImagePlaceholder`, no light text.
- **Inline 3+2 card grid for Key Strengths** — never build the strengths section as inline JSX. Use `<KeyStrengthsSection>` — the reusable block that matches the arbitrateAD accordion layout (dark full-bleed bg, left col title, right glass accordion panel with per-item image).
- **`StatsBar layout="grid" variant="brand"` on affiliate pages** — affiliate pages use `layout="editorial"` (light background, vertical rows). The brand-blue grid variant is for global/campaign pages only.
- **Using `CTABanner` on affiliate pages** — affiliate pages use `AsymmetricImageGrid` + `SectionHeader` + `Button` + `TextLink` inline (same as arbitrateAD). `CTABanner` is for global/campaign pages only.
- **Section order: Events before Leadership** — correct order is Stats → LeadershipGrid → GlobalLatestNewsEvents. Leadership always comes immediately after StatsBar, events carousel comes after leadership.
- **Using `LatestNewsEventsSection` directly on affiliate pages** — always use `GlobalLatestNewsEvents` instead. It pulls 8 canonical ADCCI events from `common.latestEvents`; pages must never rebuild the items array from scratch. Remove `tCommon` from the page when you do.
- **`AffiliateHeroSection` CTA button filling the glass card width** — the hero button uses `self-start` so it sizes to its label. Never pass `className="w-full"` or any width override to the hero CTA button.
- **Closing CTA button/text-link rendered at `size="lg"`** — `ClosingCTASection` is fixed at `size="sm"` (outline-dark button + sm text link), matching arbitrateAD. The `lg` text-link token is `text-heading-1`, which reads as a heading, not a link. Only `PageHero` CTAs use `size="lg"`.
