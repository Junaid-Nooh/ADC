import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { LeadStory, FilteredListing, NewsletterBlock, ClosingCTASection } from '@/components/blocks';
import type { CoverCardItem } from '@/components/blocks';
import { getEditorialVariant } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real publication cover art to be supplied (HUMAN-TASK).
// One image per slot; nothing repeats.
const HERO_IMAGE = '/images/about/about-page-bg.png';
const FEATURED_IMAGE = '/images/home/economic-outlook-bg.png';
const COVER_IMAGES = [
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/arbitrateAD/world-map.png',
  '/images/home/event-summit-03.png',
  '/images/arbitratead-offerings.png',
];

export default async function PublicationsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const variant = getEditorialVariant('publications');
  const t = await getTranslations({ locale, namespace: variant.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const L = (p: string) => `/${locale}${p}`;
  // Representative detail (single static page this slice — per-item details are a HUMAN-TASK).
  const detailHref = L('/whats-on/media/publications/abu-dhabi-economic-bulletin-q1-2025');

  // The flagship release leads; p1–p5 run through the live-filtered cover grid.
  const covers: CoverCardItem[] = [1, 2, 3, 4, 5].map((i, idx) => ({
    id: `p${i}`,
    title: t(`p${i}Title`),
    type: t(`p${i}Type`),
    date: t(`p${i}Date`),
    pageCount: t(`p${i}Pages`),
    image: COVER_IMAGES[idx % COVER_IMAGES.length],
    imageAlt: t(`p${i}Title`),
    href: detailHref,
    facets: { type: [t(`p${i}Type`)], sector: [t(`p${i}Sector`)] },
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: HERO_IMAGE,
        imageLabel: 'Publications',
      }}
    >
      {/* Flagship publication — given real weight */}
      <LeadStory
        eyebrow={t('p0Date')}
        title={t('p0Title')}
        standfirst={t('p0Body')}
        tags={[t('featured.badge'), t('p0Type'), t('p0Pages')]}
        image={FEATURED_IMAGE}
        imageAlt={t('p0Title')}
        href={detailHref}
        ctaLabel={t('card.readLink')}
      />

      <FilteredListing
        layout="cover"
        header={{ eyebrow: t('list.eyebrow'), title: t('list.title') }}
        items={covers}
        readLinkLabel={t('card.readLink')}
        gridLayout={variant.gridLayout}
        facetDefs={[
          { id: 'type', label: t('filters.typeLabel') },
          { id: 'sector', label: t('filters.sectorLabel') },
        ]}
        allLabel={tCommon('filters.all')}
        emptyText={tCommon('filters.empty')}
      />

      {variant.modules.includes('newsletter') && (
        <NewsletterBlock
          variant="brand"
          eyebrow={t('newsletter.eyebrow')}
          title={t('newsletter.title')}
          body={t('newsletter.body')}
          placeholder={t('newsletter.placeholder')}
          ariaLabel={t('newsletter.ariaLabel')}
          submitAriaLabel={t('newsletter.submitAria')}
        />
      )}

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: L('/membership') }}
        secondaryCta={{ label: t('cta.reportsCta'), href: L('/whats-on/media/reports') }}
      />
    </ListingPageTemplate>
  );
}
