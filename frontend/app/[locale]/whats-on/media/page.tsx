import { getTranslations } from 'next-intl/server';
import { HubPageTemplate } from '@/components/templates';
import { LeadStory, StoryRowIndex, MediaGallery, CoverCardGrid } from '@/components/blocks';
import type { StoryRowItem, MediaGalleryItem, CoverCardItem } from '@/components/blocks';

// Atmospheric stand-ins, one per slot — real newsroom + cover art to be supplied
// (HUMAN-TASK). Curated so no image repeats down the page.
const HERO_IMAGE = '/images/home/economic-outlook-bg.png';
const LATEST_IMAGE = '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png';
const NEWS_ROW_IMAGES = [
  '/images/arbitrateAD/world-map.png',
  '/images/arbitrateAD/arbitrate-about-1.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
];
const GALLERY_IMAGES = [
  '/images/home/event-summit-01.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/about/about-page-01.png',
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/home/event-summit-02.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
];
const COVER_IMAGES = [
  '/images/about/about-page-02.png',
  '/images/home/event-summit-03.png',
  '/images/arbitratead-offerings.png',
];

export default async function MediaRoomPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'media' });
  const tNews = await getTranslations({ locale, namespace: 'news' });
  const tGallery = await getTranslations({ locale, namespace: 'gallery' });
  const tPub = await getTranslations({ locale, namespace: 'publications' });
  const tReports = await getTranslations({ locale, namespace: 'reports' });

  const L = (p: string) => `/${locale}${p}`;
  const articleHref = L('/whats-on/media/news/adcci-singapore-mou');

  // News & Insights row preview (n1–n3 → the newsroom listing).
  const newsRows: StoryRowItem[] = [1, 2, 3].map((i) => ({
    id: `n${i}`,
    label: tNews(`n${i}Date`),
    headline: tNews(`n${i}Title`),
    meta: tNews(`n${i}Type`),
    imageSrc: NEWS_ROW_IMAGES[(i - 1) % NEWS_ROW_IMAGES.length],
    imageAlt: tNews(`n${i}Title`),
    href: articleHref,
  }));

  // Gallery mosaic preview — the 6 latest gallery items (→ the full gallery).
  const galleryItems: MediaGalleryItem[] = [0, 1, 2, 3, 4, 5].map((i) => ({
    src: GALLERY_IMAGES[i],
    alt: tGallery(`items.g${i}Caption`),
    caption: tGallery(`items.g${i}Caption`),
    date: tGallery(`items.g${i}Context`),
  }));

  // Publications & Reports cover row (2 publications + 1 report → the library).
  const covers: CoverCardItem[] = [
    {
      id: 'p0', title: tPub('p0Title'), type: tPub('p0Type'), date: tPub('p0Date'), pageCount: tPub('p0Pages'),
      image: COVER_IMAGES[0], imageAlt: tPub('p0Title'), href: L('/whats-on/media/publications'),
    },
    {
      id: 'p1', title: tPub('p1Title'), type: tPub('p1Type'), date: tPub('p1Date'), pageCount: tPub('p1Pages'),
      image: COVER_IMAGES[1], imageAlt: tPub('p1Title'), href: L('/whats-on/media/publications'),
    },
    {
      id: 'r0', title: tReports('r0Title'), type: tReports('r0Type'), date: tReports('r0Date'), pageCount: tReports('r0Pages'),
      image: COVER_IMAGES[2], imageAlt: tReports('r0Title'), href: L('/whats-on/media/reports'),
    },
  ];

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
        title: t('press.title'),
        body: t('press.body'),
        primaryCta: { label: t('press.cta'), href: L('/whats-on/media/gallery') + '#media-enquiries' },
        secondaryCta: { label: tNews('cta.pressEmail'), href: L('/contact') },
      }}
    >
      {/* Latest — the lead story, given real weight */}
      <LeadStory
        eyebrow={tNews('n0Date')}
        title={tNews('n0Title')}
        standfirst={tNews('n0Body')}
        tags={[t('latest.eyebrow'), tNews('n0Type')]}
        image={LATEST_IMAGE}
        imageAlt={tNews('n0Title')}
        href={articleHref}
        ctaLabel={t('latest.cta')}
      />

      {/* News & Insights — row list (shape change: rows after the lead) */}
      <StoryRowIndex
        header={{ eyebrow: t('news.eyebrow'), title: t('news.title') }}
        cta={{ label: t('news.cta'), href: L('/whats-on/media/news') }}
        items={newsRows}
      />

      {/* Gallery — mosaic on the tinted band (one band per hub for rhythm) */}
      <MediaGallery
        tinted
        header={{ eyebrow: t('gallery.eyebrow'), title: t('gallery.title'), cta: { label: t('gallery.cta'), href: L('/whats-on/media/gallery') } }}
        items={galleryItems}
        prevAriaLabel={tGallery('lightbox.prevAria')}
        nextAriaLabel={tGallery('lightbox.nextAria')}
        closeAriaLabel={tGallery('lightbox.closeAria')}
      />

      {/* Publications & Reports — cover row (shape change: portrait covers) */}
      <CoverCardGrid
        header={{ eyebrow: t('library.eyebrow'), title: t('library.title'), body: t('library.body'), cta: { label: t('library.cta'), href: L('/whats-on/media/publications') } }}
        items={covers}
        readLinkLabel={tPub('card.readLink')}
      />
    </HubPageTemplate>
  );
}
