import { getTranslations } from 'next-intl/server';
import { ListingPageTemplate } from '@/components/templates';
import { MediaGallery, RequestInterestForm, ClosingCTASection } from '@/components/blocks';
import type { MediaGalleryItem, RequestField } from '@/components/blocks';
import { getEditorialVariant } from '@/lib/editorial-variants';

// Atmospheric stand-ins — real, captioned ADCCI event photography to be supplied (HUMAN-TASK).
const GALLERY_IMAGES = [
  '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
  '/images/home/event-summit-01.png',
  '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png',
  '/images/about/about-page-01.png',
  '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png',
  '/images/home/event-summit-02.png',
  '/images/arbitrateAD/world-map.png',
  '/images/arbitrateAD/events/event-business-connect-london-118928.png',
  '/images/about/about-page-02.png',
  '/images/home/event-summit-03.png',
  '/images/arbitratead-offerings.png',
  '/images/arbitrateAD/arbitrate-about-2.png',
];

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const variant = getEditorialVariant('gallery');
  const t = await getTranslations({ locale, namespace: variant.namespace });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  const items: MediaGalleryItem[] = GALLERY_IMAGES.map((src, i) => ({
    src,
    alt: t(`items.g${i}Caption`),
    caption: t(`items.g${i}Caption`),
    date: t(`items.g${i}Context`),
    facets: { event: [t(`items.g${i}Context`)] },
  }));

  const pressFields: RequestField[] = [
    { id: 'name', label: t('press.nameLabel'), type: 'text', required: true, autoComplete: 'name' },
    { id: 'organisation', label: t('press.orgLabel'), type: 'text', autoComplete: 'organization' },
    { id: 'email', label: t('press.emailLabel'), type: 'email', required: true, autoComplete: 'email' },
    { id: 'message', label: t('press.messageLabel'), type: 'textarea', required: true, full: true },
  ];

  return (
    <ListingPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        imageSrc: '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png',
        imageLabel: t('hero.imageLabel'),
      }}
    >
      {/* The bold move — usesCardGrid is false; a real-photo masonry opening into a lightbox */}
      {variant.modules.includes('mediaGallery') && (
        <MediaGallery
          header={{ eyebrow: t('grid.eyebrow'), title: t('grid.title'), body: t('grid.body') }}
          items={items}
          facetDefs={[{ id: 'event', label: t('filters.eventLabel') }]}
          allLabel={tCommon('filters.all')}
          prevAriaLabel={t('lightbox.prevAria')}
          nextAriaLabel={t('lightbox.nextAria')}
          closeAriaLabel={t('lightbox.closeAria')}
        />
      )}

      {/* Media & press — enquiry as a conversion moment */}
      {variant.modules.includes('requestForm') && (
      <RequestInterestForm
        id="media-enquiries"
        eyebrow={t('press.eyebrow')}
        title={t('press.title')}
        body={t('press.body')}
        aside={{
          points: [0, 1, 2, 3].map((i) => t(`press.point${i}`)),
          assurance: t('press.assurance'),
        }}
        fields={pressFields}
        submitLabel={t('press.submit')}
        success={{ title: t('press.successTitle'), body: t('press.successBody') }}
        requiredMsg={t('press.requiredMsg')}
        invalidEmailMsg={t('press.invalidEmailMsg')}
      />
      )}

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: `/${locale}/membership` }}
        secondaryCta={{ label: t('cta.contactCta'), href: '#media-enquiries' }}
      />
    </ListingPageTemplate>
  );
}
