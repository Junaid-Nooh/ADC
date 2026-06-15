import { getTranslations } from 'next-intl/server';
import DetailPageTemplate from '@/components/templates/DetailPageTemplate';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import MasonryCardGrid from '@/components/blocks/MasonryCardGrid';
import type { MasonryCard } from '@/components/blocks/MasonryCardGrid';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';

// Interim atmospheric stand-ins — see HUMAN-TASKS (Working Groups imagery).
const GROUP_IMAGES = [
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/home/services-bg.png',
  '/images/home/support-bg.png',
  '/images/placeholders/membership-step-1.png',
  '/images/placeholders/membership-step-2.png',
  '/images/placeholders/membership-step-3.png',
];

export default async function WorkingGroupsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'workingGroups' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        // Interim atmospheric stand-in — see HUMAN-TASKS (Working Groups hero image).
        imageSrc: '/images/home/support-bg.png',
        cta: { label: t('cta.joinCta'), href: `/${locale}/membership` },
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: `/${locale}/membership` },
        secondaryCta: { label: t('cta.contactCta'), href: `/${locale}/contact` },
        images: [
          '/images/placeholders/membership-closing-1.png',
          '/images/placeholders/membership-closing-2.png',
          '/images/placeholders/membership-closing-3.png',
        ],
      }}
    >
      {/* White content floor — editorial sections sit on white, matching sibling leaves */}
      <div className="relative z-[20] bg-surface">
        {/* What working groups are + how members engage (17 active groups) */}
        <EditorialAboutSection
          eyebrow={t('intro.eyebrow')}
          title={t('intro.title')}
          leftImage="/images/about/about-page-01.png"
          leftBody={t('intro.lead')}
          rightImage="/images/about/about-page-02.png"
          rightBody={t('intro.body')}
        />

        {/* Sectors we represent — masonry card grid (same treatment as the
            trade-missions calendar): sticky left rail + alternating image/accent
            cards. Representative selection of the 17 active groups — full list a
            HUMAN-TASK. */}
        <MasonryCardGrid
          header={{ eyebrow: t('groups.eyebrow'), title: t('groups.title'), body: t('groups.body') }}
          items={([0, 1, 2, 3, 4, 5, 6, 7] as const).map((i): MasonryCard => ({
            id: `g${i}`,
            badge: t('groups.statusActive'),
            title: t(`groups.g${i}Title`),
            body: t(`groups.g${i}Body`),
            image: GROUP_IMAGES[i],
            imageAlt: t(`groups.g${i}Title`),
            ctaLabel: t('groups.cta'),
            href: `/${locale}/membership`,
          }))}
        />

        {/* How to join — sequenced steps, not a numbered card grid */}
        <ProcessStepsSection
          eyebrow={t('steps.eyebrow')}
          title={t('steps.title')}
          steps={([0, 1, 2] as const).map((i) => ({
            title: t(`steps.s${i}Title`),
            body: t(`steps.s${i}Body`),
          }))}
        />
      </div>
    </DetailPageTemplate>
  );
}
