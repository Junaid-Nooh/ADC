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
11. `<CTABanner variant="light">` — call-to-action banner
12. `<NetworkAffiliatesStrip>` — other affiliates strip
13. `<Footer />`

**Do not omit sections.** If content is TBC (e.g., leadership names), use placeholder values — never skip the section.

## Step-by-step build sequence

### 1. Read the wireframe
`docs/wireframes/{slug}.html` — note section order, image layouts, tab/accordion structure, CTA placements. The wireframe is the source of truth for information architecture.

### 2. Read the i18n content
Scan `frontend/messages/en.json` for the `{slug}` namespace. Know exactly which keys exist before writing the page. If keys are missing, add them to both `en.json` AND `ar.json` (with `[TRANSLATE]` prefix for AR) before writing any JSX.

### 3. Two `getTranslations` calls — always
```tsx
const t = await getTranslations({ locale, namespace: '{slug}' });
const tCommon = await getTranslations({ locale, namespace: 'common' });
```

Use `tCommon('carousel.prev')` and `tCommon('carousel.next')` for carousel aria-labels. Never use the page-namespaced `t()` for `common.*` keys — next-intl scopes `t` to one namespace per call.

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

### 6. Strength cards — always inline (3+2 layout)

There is no dedicated block for the Key Strengths section. Always build inline:
```tsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
  {([0, 1, 2] as const).map((i) => (
    <div key={i} className="border border-divider rounded-card p-8 bg-card">
      <h3 className="text-heading-1 font-medium text-foreground mb-4">{t(`strengths.card${i}Title`)}</h3>
      <p className="text-body-md font-light text-foreground-muted">{t(`strengths.card${i}Body`)}</p>
    </div>
  ))}
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
  {([3, 4] as const).map(...)}
</div>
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

## ProcessStepsSection — only when images exist

`ProcessStepsSection` takes `steps[].image` as a required string path. Skip this section entirely if per-page step images don't exist. The wireframe marks this section `badge-opt` (optional) on all current affiliate pages. Document the missing images in HUMAN-TASKS.md.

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

`CTABanner` (`dark`/`light`/`brand`) is reserved for global and campaign landing pages — never affiliate pages.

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
- **Calling `t('common.carousel.prev')` with a single namespaced `t`** — next-intl scopes to one namespace; use `tCommon` from a second `getTranslations` call.
- **Omitting `ariaLabel` from `StatsBar`** — accessibility requirement; always pass `ariaLabel={t('stats.sectionLabel')}`.
- **Using `section-y-md` wrapper around `LeadershipGrid`** — LeadershipGrid applies its own `section-y-md` internally; wrapping in another adds double padding.
- **Using physical direction classes in inline strength card grid** — `mb-4` on headings is structural; use only even Tailwind steps for layout spacing.
- **Passing `body` to `LeadershipGrid` header when no `description` key exists** — TypeScript won't catch this if you fabricate a key; check en.json first.
- **Baking `→` / `←` / `↗` into button label translation strings** — icons are opt-in JSX children; strip all arrows from strings used as `<Button>` label props.
- **`VisionMissionPanel` using a glass card layout** — the component must use the full-bleed dark layout (matching `VisionMissionTab`): 800px section, background image with dark overlay, tab switcher at top, `text-display-0` title + `text-body-md` body in a horizontal row at the bottom. No card, no `ImagePlaceholder`, no light text.
- **Inline 3+2 card grid for Key Strengths** — never build the strengths section as inline JSX. Use `<KeyStrengthsSection>` — the reusable block that matches the arbitrateAD accordion layout (dark full-bleed bg, left col title, right glass accordion panel with per-item image).
- **`StatsBar layout="grid" variant="brand"` on affiliate pages** — affiliate pages use `layout="editorial"` (light background, vertical rows). The brand-blue grid variant is for global/campaign pages only.
- **Using `CTABanner` on affiliate pages** — affiliate pages use `AsymmetricImageGrid` + `SectionHeader` + `Button` + `TextLink` inline (same as arbitrateAD). `CTABanner` is for global/campaign pages only.
- **Section order: Events before Leadership** — correct order is Stats → LeadershipGrid → GlobalLatestNewsEvents. Leadership always comes immediately after StatsBar, events carousel comes after leadership.
- **Using `LatestNewsEventsSection` directly on affiliate pages** — always use `GlobalLatestNewsEvents` instead. It pulls 8 canonical ADCCI events from `common.latestEvents`; pages must never rebuild the items array from scratch. Remove `tCommon` from the page when you do.
