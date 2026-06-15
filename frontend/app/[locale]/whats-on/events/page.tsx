import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { LeadStory, StoryRowIndex, LatestNewsEventsSection } from '@/components/blocks';
import type { StoryRowItem } from '@/components/blocks';

// Atmospheric stand-ins — real ADCCI event photography to be supplied (HUMAN-TASK).
// One image per slot; nothing repeats down the page.
const HERO_IMAGE = '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png';
const NEXT_UP_IMAGE = '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png';
const UPCOMING_IMAGES = [
  '/images/home/event-summit-01.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/home/event-summit-01.png',
];
const ARCHIVE_IMAGES = [
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
];

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'events' });

  const L = (p: string) => `/${locale}${p}`;
  const detailHref = L('/whats-on/events/abu-dhabi-business-week');

  // Upcoming = the home "What's On" card carousel format (e1–e8; e0 is the lead).
  const upcoming = Array.from({ length: 8 }, (_, idx) => {
    const i = idx + 1;
    return {
      type: t(`e${i}Type`),
      title: t(`e${i}Title`),
      date: t(`e${i}Date`),
      location: t(`e${i}Location`),
      imageSrc: UPCOMING_IMAGES[idx % UPCOMING_IMAGES.length],
      href: detailHref,
    };
  });

  // From the archive = a row list (pe0–pe3 → the archive index).
  const archive: StoryRowItem[] = [0, 1, 2, 3].map((i) => ({
    id: `pe${i}`,
    label: t(`pe${i}Date`),
    headline: t(`pe${i}Title`),
    meta: `${t(`pe${i}Type`)} · ${t(`pe${i}Location`)}`,
    imageSrc: ARCHIVE_IMAGES[i % ARCHIVE_IMAGES.length],
    imageAlt: t(`pe${i}Title`),
    href: detailHref,
  }));

  return (
    <HubPageTemplate
      heroSize="full"
      hero={{
        // full hero = title only (the title carries the descriptive line); no eyebrow/body per design-system.md
        title: t('hero.title'),
        imageSrc: HERO_IMAGE,
        showCrosshair: true,
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: L('/membership') },
        secondaryCta: { label: t('cta.calendarCta'), href: L('/whats-on/events/upcoming') },
      }}
    >
      {/* Next up — the headline event, given real weight */}
      <LeadStory
        eyebrow={t('e0Date')}
        title={t('e0Title')}
        standfirst={t('featured.standfirst')}
        tags={[t('featured.label'), t('e0Type'), t('e0Location')]}
        image={NEXT_UP_IMAGE}
        imageAlt={t('e0Title')}
        href={detailHref}
        ctaLabel={t('featured.cta')}
      />

      {/* Upcoming — home "What's On" card carousel (line-free variant) */}
      <LatestNewsEventsSection
        fullHeight={false}
        showCrosshair={false}
        eyebrow={t('upcoming.title')}
        title={t('upcoming.title')}
        viewAllHref={L('/whats-on/events/upcoming')}
        viewAllLabel={t('upcoming.cta')}
        prevAriaLabel={t('upcoming.prevAriaLabel')}
        nextAriaLabel={t('upcoming.nextAriaLabel')}
        items={upcoming}
      />

      {/* From the archive — row list (shape change again) */}
      <StoryRowIndex
        header={{ eyebrow: t('past.eyebrow'), title: t('past.title'), body: t('past.body') }}
        cta={{ label: t('past.cta'), href: L('/whats-on/events/past') }}
        items={archive}
      />
    </HubPageTemplate>
  );
}
