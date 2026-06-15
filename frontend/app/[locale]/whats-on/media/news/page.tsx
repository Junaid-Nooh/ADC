import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { LeadStory, FilteredListing, ClosingCTASection } from '@/components/blocks';
import type { StoryRowItem } from '@/components/blocks';
import { getEditorialVariant } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real newsroom imagery to be supplied (HUMAN-TASK).
// One image per slot; nothing repeats down the list.
const HERO_IMAGE = '/images/home/economic-outlook-bg.png';
const LEAD_IMAGE = '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png';
const ROW_IMAGES = [
  '/images/arbitrateAD/world-map.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
];

/** "15 May 2025" → "2025". */
const yearOf = (date: string) => date.split(' ').pop() as string;

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const variant = getEditorialVariant('news');
  const t = await getTranslations({ locale, namespace: variant.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const L = (p: string) => `/${locale}${p}`;
  const articleHref = L('/whats-on/media/news/adcci-singapore-mou');

  // n1–n7 → the live-filtered article-row index.
  const rows: StoryRowItem[] = [1, 2, 3, 4, 5, 6, 7].map((i, idx) => ({
    id: `n${i}`,
    label: t(`n${i}Date`),
    headline: t(`n${i}Title`),
    meta: t(`n${i}Type`),
    imageSrc: ROW_IMAGES[idx % ROW_IMAGES.length],
    imageAlt: t(`n${i}Title`),
    href: articleHref,
    facets: { type: [t(`n${i}Type`)], year: [yearOf(t(`n${i}Date`))] },
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: HERO_IMAGE,
        imageLabel: 'News & Insights',
      }}
    >
      {/* Lead story — the featured article, given real weight */}
      <LeadStory
        variant="spotlight"
        eyebrow={t('n0Date')}
        title={t('n0Title')}
        standfirst={t('n0Body')}
        tags={[t('featured.badge'), t('n0Type')]}
        image={LEAD_IMAGE}
        imageAlt={t('n0Title')}
        href={articleHref}
        ctaLabel={t('featured.cta')}
        accentRule
      />

      <FilteredListing
        layout="rows"
        header={{ eyebrow: t('more.eyebrow'), title: t('more.title') }}
        items={rows}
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
        secondaryCta={{ label: t('cta.pressEmail'), href: L('/contact') }}
      />
    </ListingPageTemplate>
  );
}
