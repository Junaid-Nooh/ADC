import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { LeadStory, FilteredListing, ClosingCTASection } from '@/components/blocks';
import type { CoverCardItem } from '@/components/blocks';
import { getEditorialVariant } from '@/lib/editorial-variants';

// Atmospheric stand-ins — bespoke report cover art to be supplied (HUMAN-TASK).
const HERO_IMAGE = '/images/home/economic-outlook-bg.png';
const FEATURED_IMAGE = '/images/arbitrateAD/arbitrate-about-1.png';
const COVER_IMAGES = [
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/arbitrateAD/world-map.png',
  '/images/home/event-summit-01.png',
];

export default async function ReportsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const variant = getEditorialVariant('reports');
  const t = await getTranslations({ locale, namespace: variant.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const L = (p: string) => `/${locale}${p}`;
  // Representative detail (single static page this slice — per-item details are a HUMAN-TASK).
  const detailHref = L('/whats-on/media/reports/adcci-annual-report-2024');

  // The flagship annual report leads; r1–r4 run through the live-filtered cover grid.
  const covers: CoverCardItem[] = [1, 2, 3, 4].map((i, idx) => ({
    id: `r${i}`,
    title: t(`r${i}Title`),
    type: t(`r${i}Type`),
    date: t(`r${i}Date`),
    pageCount: t(`r${i}Pages`),
    image: COVER_IMAGES[idx % COVER_IMAGES.length],
    imageAlt: t(`r${i}Title`),
    href: detailHref,
    facets: { type: [t(`r${i}Type`)], year: [t(`r${i}Date`)] },
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: HERO_IMAGE,
        imageLabel: 'ADCCI Reports',
      }}
    >
      {/* Latest report — given real weight */}
      <LeadStory
        eyebrow={t('r0Date')}
        title={t('r0Title')}
        standfirst={t('r0Body')}
        tags={[t('featured.eyebrow'), t('r0Type'), t('r0Pages')]}
        image={FEATURED_IMAGE}
        imageAlt={t('r0Title')}
        href={detailHref}
        ctaLabel={t('featured.cta')}
      />

      <FilteredListing
        layout="cover"
        header={{ eyebrow: t('grid.eyebrow'), title: t('grid.title') }}
        items={covers}
        readLinkLabel={t('featured.cta')}
        gridLayout={variant.gridLayout}
        facetDefs={[
          { id: 'type', label: t('filters.typeLabel') },
          { id: 'year', label: t('filters.yearLabel') },
        ]}
        allLabel={tCommon('filters.all')}
        emptyText={tCommon('filters.empty')}
      />

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: L('/membership') }}
        secondaryCta={{ label: t('cta.resourcesCta'), href: L('/whats-on/media/resources') }}
      />
    </ListingPageTemplate>
  );
}
