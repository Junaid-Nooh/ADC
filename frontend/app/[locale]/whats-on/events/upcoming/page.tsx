import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { LeadStory, FilteredListing, ClosingCTASection } from '@/components/blocks';
import type { EditorialCardItem } from '@/components/blocks';
import { getEditorialVariant } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real ADCCI event photography to be supplied (HUMAN-TASK).
// One image per slot; nothing repeats down the list.
const HERO_IMAGE = '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png';
const LEAD_IMAGE = '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png';
const CARD_IMAGES = [
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
];

export default async function UpcomingEventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const variant = getEditorialVariant('events');
  const t = await getTranslations({ locale, namespace: variant.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const L = (p: string) => `/${locale}${p}`;
  const detailHref = L('/whats-on/events/abu-dhabi-business-week');

  // The next event leads; e1–e7 run through the live-filtered card grid with a
  // register action (variant.register) instead of a recap.
  const items: EditorialCardItem[] = [1, 2, 3, 4, 5, 6, 7].map((i, idx) => ({
    id: `e${i}`,
    date: t(`e${i}Date`),
    type: t(`e${i}Type`),
    title: t(`e${i}Title`),
    location: t(`e${i}Location`),
    image: CARD_IMAGES[idx % CARD_IMAGES.length],
    imageAlt: t(`e${i}Title`),
    href: detailHref,
    facets: { format: [t(`e${i}Type`)] },
  }));

  return (
    <ListingPageTemplate
      hero={{
        title: t('upcoming.title'),
        body: t('upcoming.body'),
        imageSrc: HERO_IMAGE,
        imageLabel: 'Upcoming Events',
      }}
    >
      {/* The next event, given real weight */}
      <LeadStory
        eyebrow={t('e0Date')}
        title={t('e0Title')}
        standfirst={t('featured.standfirst')}
        tags={[t('e0Type'), t('e0Location')]}
        image={LEAD_IMAGE}
        imageAlt={t('e0Title')}
        href={detailHref}
        ctaLabel={t('agenda.registerCta')}
      />

      <FilteredListing
        layout="cards"
        header={{ eyebrow: t('agenda.eyebrow'), title: t('agenda.title') }}
        items={items}
        fields={variant.fields}
        gridLayout={variant.gridLayout}
        authorLabel={t('card.byLabel')}
        readLinkLabel={variant.register ? t('agenda.registerCta') : t('card.readLink')}
        facetDefs={[{ id: 'format', label: t('filters.formatLabel') }]}
        allLabel={tCommon('filters.all')}
        emptyText={tCommon('filters.empty')}
      />

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: L('/membership') }}
        secondaryCta={{ label: t('cta.calendarCta'), href: L('/whats-on/events') }}
      />
    </ListingPageTemplate>
  );
}
