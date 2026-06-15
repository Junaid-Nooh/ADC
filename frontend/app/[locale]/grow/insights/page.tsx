import { getTranslations } from 'next-intl/server';
import DetailPageTemplate from '@/components/templates/DetailPageTemplate';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';
import { HubOfferingsSection } from '@/components/blocks';

// Interim atmospheric stand-ins — see HUMAN-TASKS (Market Intelligence imagery).
const OFFERING_IMAGES: Record<number, string> = {
  0: '/images/arbitratead-offerings.png',
  1: '/images/arbitrateAD/arbitrate-about-1.png',
  2: '/images/arbitrateAD/arbitrate-about-2.png',
  3: '/images/arbitratead-about-right.png',
};

export default async function MarketIntelligencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'insights' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        // Interim atmospheric stand-in — see HUMAN-TASKS (Market Intelligence hero image).
        imageSrc: '/images/home/economic-outlook-bg.png',
        cta: { label: t('cta.reportsCta'), href: `/${locale}/whats-on/media/reports` },
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: `/${locale}/membership` },
        secondaryCta: { label: t('cta.reportsCta'), href: `/${locale}/whats-on/media/reports` },
        images: [
          '/images/placeholders/membership-closing-1.png',
          '/images/placeholders/membership-closing-2.png',
          '/images/placeholders/membership-closing-3.png',
        ],
      }}
    >
      {/* White content floor — editorial sections sit on white, matching sibling leaves */}
      <div className="relative z-[20] bg-surface">
        {/* The service — the BEI Unit, 364+ reports */}
        <EditorialAboutSection
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          leftImage="/images/about/about-page-01.png"
          leftBody={t('about.lead')}
          leftTags={[t('about.tag0'), t('about.tag1')]}
          rightImage="/images/about/about-page-02.png"
          rightBody={t('about.body')}
        />

        {/* The four offerings — shared-image accordion */}
        <HubOfferingsSection
          header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
          items={([0, 1, 2, 3] as const).map((i) => ({
            title: t(`offerings.o${i}Title`),
            body: t(`offerings.o${i}Body`),
            features: [t(`offerings.o${i}F0`), t(`offerings.o${i}F1`), t(`offerings.o${i}F2`)],
            image: OFFERING_IMAGES[i],
            ctaLabel: t(`offerings.o${i}Cta`),
            ctaHref: `/${locale}/whats-on/media/reports`,
          }))}
        />

        {/* How members access intelligence — sequenced steps, not a numbered grid */}
        <ProcessStepsSection
          eyebrow={t('access.eyebrow')}
          title={t('access.title')}
          steps={([0, 1, 2] as const).map((i) => ({
            title: t(`access.s${i}Title`),
            body: t(`access.s${i}Body`),
          }))}
        />
      </div>
    </DetailPageTemplate>
  );
}
