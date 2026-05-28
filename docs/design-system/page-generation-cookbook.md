# Page generation cookbook

How to build a finished Next.js page from a wireframe + content doc using only the design system. Worked example: building `chamber-boost.html` into `frontend/app/[locale]/grow/chamber-boost/page.tsx`.

---

## The loop

1. **Identify the page type.** Open the wireframe; look at the sitemap entry; pick the right template.
2. **Match wireframe sections to blocks.** Walk top-to-bottom; for each section identify the closest block.
3. **Pull content into translations.** Add EN + AR keys to `frontend/messages/en.json` and `ar.json` simultaneously.
4. **Wire it up.** Render the template with hero props and slotted blocks.
5. **Verify in both locales** at `/<locale>/<your-route>` and again on `/design-system/blocks` if anything looks off.

If you find yourself reaching for raw Tailwind utilities a lot, **stop**. That section probably needs a new block — propose it.

---

## Worked example — `chamber-boost.html`

### Step 1 — Page type and template

`chamber-boost.html` is a programme detail page: hero, intro/about, programme phases, eligibility, application steps, related programmes, closing CTA.

**Template:** `DetailPageTemplate` (programme detail = same shape as affiliate detail).

### Step 2 — Match sections to blocks

| Wireframe section | Block / pattern |
|---|---|
| Top hero + breadcrumb | `PageHero` (built into template) |
| "About the programme" intro | `SectionHeader` |
| 3-col phase cards | `CardGrid` (variant=`service`, columns=3) |
| Eligibility checklist | Custom (none yet) — propose `Checklist` block if it reappears |
| Application steps | `ProgrammeStrip` |
| Related programmes | `CardGrid` (variant=`affiliate`, columns=3) |
| Closing CTA | `CTABanner` (passed via `closingCta` prop) |

Eligibility checklist is the one slot without a block. If it shows up on more programme pages → new block (`Checklist`). If only here → small inline composition is fine.

### Step 3 — Translations

Add keys to `frontend/messages/en.json` and `frontend/messages/ar.json` under the same namespace:

```json
{
  "chamberBoost": {
    "breadcrumb.home": "Home",
    "breadcrumb.grow": "Grow Your Business",
    "breadcrumb.current": "Chamber Boost",
    "hero.eyebrow": "Programme",
    "hero.title": "Chamber Boost",
    "hero.body": "A growth accelerator for high-potential SMEs.",
    "hero.cta": "Apply now",
    "about.title": "What is Chamber Boost?",
    "about.body": "…",
    "phases.title": "Programme phases",
    "phases.body": "Twelve weeks across four focused phases.",
    "phase0.title": "Discover",
    "phase0.body": "…",
    "phase1.title": "Develop",
    "phase1.body": "…",
    "...": "..."
  }
}
```

Until Arabic translation is ready, use `"[TRANSLATE] english text"` as the AR value — `/i18n-check` will flag those as outstanding.

### Step 4 — Page file

```tsx
import { getTranslations } from 'next-intl/server';
import { DetailPageTemplate } from '@/components/templates';
import SectionHeader from '@/components/SectionHeader';
import { CardGrid, ProgrammeStrip } from '@/components/blocks';

export default async function ChamberBoostPage({
  params,
}: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'chamberBoost' });

  return (
    <DetailPageTemplate
      hero={{
        eyebrow: t('hero.eyebrow'),
        title: t('hero.title'),
        body: t('hero.body'),
        cta: { label: t('hero.cta'), href: `/${locale}/join` },
        breadcrumb: [
          { label: t('breadcrumb.home'), href: `/${locale}` },
          { label: t('breadcrumb.grow'), href: `/${locale}/grow` },
          { label: t('breadcrumb.current') },
        ],
      }}
      closingCta={{
        variant: 'brand',
        title: t('closing.title'),
        primaryCta: { label: t('closing.applyCta'), href: `/${locale}/join` },
        secondaryCta: { label: t('closing.contactCta'), href: `/${locale}/contact` },
      }}
    >
      <section className="page-x section-y-md">
        <SectionHeader title={t('about.title')} body={t('about.body')} />
      </section>

      <CardGrid
        header={{ title: t('phases.title'), body: t('phases.body') }}
        variant="service"
        columns={3}
        items={[0, 1, 2, 3].map((i) => ({
          id: String(i),
          title: t(`phase${i}.title`),
          body: t(`phase${i}.body`),
          badge: t(`phase${i}.badge`),
        }))}
      />

      <ProgrammeStrip
        items={[0, 1, 2].map((i) => ({
          id: `step${i}`,
          eyebrow: t(`step${i}.eyebrow`),
          title: t(`step${i}.title`),
          body: t(`step${i}.body`),
          features: [t(`step${i}.feat0`), t(`step${i}.feat1`)],
          cta: { label: t(`step${i}.cta`), href: '#' },
        }))}
      />

      <CardGrid
        header={{ title: t('related.title') }}
        variant="affiliate"
        columns={3}
        items={[0, 1, 2].map((i) => ({
          id: String(i),
          title: t(`related.item${i}.title`),
          body: t(`related.item${i}.body`),
          href: t(`related.item${i}.href`),
        }))}
      />
    </DetailPageTemplate>
  );
}
```

That's the whole page — roughly 60 lines including the imports. The blocks handle layout, spacing, typography, RTL, and color.

### Step 5 — Verify

- Visit `/en/grow/chamber-boost` — check the layout matches the wireframe.
- Visit `/ar/grow/chamber-boost` — check RTL renders correctly (margins, arrows, gradients).
- If anything looks off, compare against `/design-system/blocks` to isolate whether the block or the page is wrong.
- Run `cd frontend && npm run lint && npx tsc --noEmit`.
- Run `/rtl-check` and `/i18n-check`.

---

## When the system isn't enough

If you walked through this loop and still wrote significant ad-hoc JSX, that's signal — not failure. Either:

- A block is **missing** → propose one in `blocks/`.
- A token is **missing** → propose one in `globals.css @theme`.
- The wireframe contains a section that nothing in `blocks.md` covers → likely a new block is warranted.

Don't ship the ad-hoc JSX as the long-term solution; cut the section back into the system in a follow-up PR.
