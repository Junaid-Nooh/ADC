import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { HubOfferingsSection, FilteredListing, ClosingCTASection } from '@/components/blocks';
import type { ResourceListItem } from '@/components/blocks';
import { getEditorialVariant } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real resource cover art to be supplied (HUMAN-TASK).
const TYPE_IMAGES = [
  '/images/home/economic-outlook-bg.png',
  '/images/arbitrateAD/world-map.png',
  '/images/about/about-page-02.png',
];

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const variant = getEditorialVariant('resources');
  const t = await getTranslations({ locale, namespace: variant.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const L = (p: string) => `/${locale}${p}`;

  const TYPE_HREFS = [L('/whats-on/media/reports'), L('/whats-on/media/publications'), L('/membership')];
  const types = [0, 1, 2].map((i) => ({
    title: t(`types.t${i}Title`),
    body: t(`types.t${i}Body`),
    image: TYPE_IMAGES[i],
    ctaLabel: t(`types.t${i}Cta`),
    ctaHref: TYPE_HREFS[i],
  }));

  // Each row points at where the resource actually lives; res7 is a genuine external link.
  const RES_HREFS = [
    L('/whats-on/media/reports'),
    L('/whats-on/media/publications'),
    L('/membership'),
    L('/membership'),
    L('/whats-on/media/reports'),
    L('/membership/join'),
    L('/grow/innovate/sustainability-label'),
    'https://u.ae/en',
  ];
  const resources: ResourceListItem[] = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({
    id: `res${i}`,
    title: t(`res${i}Title`),
    meta: t(`res${i}Meta`),
    format: t(`res${i}Format`),
    href: RES_HREFS[i],
    external: i === 7,
    facets: { kind: [t(`res${i}Kind`)] },
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: '/images/about/about-page-bg.png',
        imageLabel: 'ADCCI Resources',
      }}
    >
      {/* Resource types — one shared visual, detail on demand */}
      {variant.modules.includes('hubOfferings') && (
        <HubOfferingsSection
          header={{ eyebrow: t('types.eyebrow'), title: t('types.title'), body: t('types.body') }}
          items={types}
        />
      )}

      {/* All resources — live-filtered document / link rows */}
      <FilteredListing
        layout="resources"
        header={{ eyebrow: t('list.eyebrow'), title: t('list.title') }}
        items={resources}
        downloadLabel={t('downloadLabel')}
        openLabel={t('openLabel')}
        facetDefs={[{ id: 'kind', label: t('filters.kindLabel') }]}
        allLabel={tCommon('filters.all')}
        emptyText={tCommon('filters.empty')}
      />

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: L('/membership') }}
        secondaryCta={{ label: t('cta.browseCta'), href: L('/whats-on/media/publications') }}
      />
    </ListingPageTemplate>
  );
}
