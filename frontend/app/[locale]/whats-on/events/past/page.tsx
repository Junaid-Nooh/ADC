import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { ArchiveIndex, ClosingCTASection } from '@/components/blocks';
import type { ArchiveItem } from '@/components/blocks';

// Atmospheric stand-ins — real ADCCI event photography to be supplied (HUMAN-TASK).
// 12 distinct images so no recap photo repeats down the archive.
const ARCHIVE_IMAGES = [
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/arbitrateAD/world-map.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
];

/** "Nov 2025" → { month: "Nov", year: "2025" }. */
function parse(date: string) {
  const p = date.split(' ');
  return { month: p[0], year: p[p.length - 1] };
}

// The past-events archive — the events variant's `archive` listing layout: a year
// spine + type pills + a year-grouped editorial index, no lead. See editorial-variants.ts.
export default async function PastEventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'events' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const detailHref = `/${locale}/whats-on/events/abu-dhabi-business-week`;

  // pe0–pe11, newest first (data authored newest → oldest).
  const items: ArchiveItem[] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
    const d = parse(t(`pe${i}Date`));
    const type = t(`pe${i}Type`);
    return {
      id: `pe${i}`,
      year: d.year,
      dateBlock: { primary: d.month },
      title: t(`pe${i}Title`),
      meta: `${type} · ${t(`pe${i}Location`)}`,
      image: ARCHIVE_IMAGES[i % ARCHIVE_IMAGES.length],
      imageAlt: t(`pe${i}Title`),
      href: detailHref,
      ctaLabel: t('recap.cta'),
      facets: { type: [type] },
    };
  });

  return (
    <ListingPageTemplate
      hero={{
        title: t('past.title'),
        imageSrc: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
        imageLabel: 'Past Events',
      }}
    >
      <ArchiveIndex
        header={{ eyebrow: t('archive.eyebrow'), title: t('archive.title'), body: t('past.body') }}
        items={items}
        typeFacet={{ id: 'type', label: t('filters.formatLabel') }}
        allLabel={tCommon('filters.all')}
        spineAriaLabel={t('archive.spineAria')}
        emptyText={tCommon('filters.empty')}
      />

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: `/${locale}/membership` }}
        secondaryCta={{ label: t('upcoming.cta'), href: `/${locale}/whats-on/events/upcoming` }}
      />
    </ListingPageTemplate>
  );
}
