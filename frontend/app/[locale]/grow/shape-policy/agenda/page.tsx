import { getTranslations } from 'next-intl/server';
import DetailPageTemplate from '@/components/templates/DetailPageTemplate';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';

// Interim atmospheric stand-ins — see HUMAN-TASKS (Policy Agenda imagery).
const PRIORITY_IMAGES = [
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/home/services-bg.png',
];

export default async function PolicyAgendaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'policyAgenda' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        // Interim atmospheric stand-in — see HUMAN-TASKS (Policy Agenda hero image).
        imageSrc: '/images/about/about-page-bg.png',
        cta: { label: t('cta.groupsCta'), href: `/${locale}/grow/shape-policy/working-groups` },
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.joinCta'), href: `/${locale}/membership` },
        secondaryCta: { label: t('cta.groupsCta'), href: `/${locale}/grow/shape-policy/working-groups` },
        images: [
          '/images/placeholders/membership-closing-1.png',
          '/images/placeholders/membership-closing-2.png',
          '/images/placeholders/membership-closing-3.png',
        ],
      }}
    >
      {/* White content floor — editorial sections sit on white, matching sibling leaves */}
      <div className="relative z-[20] bg-surface">
        {/* The mandate — what the policy role is + how priorities reach government */}
        <EditorialAboutSection
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          leftImage="/images/about/about-page-01.png"
          leftBody={t('about.lead')}
          rightImage="/images/about/about-page-02.png"
          rightBody={t('about.body')}
        />

        {/* Priority areas — glass accordion (not a bordered 2×2 grid) */}
        <KeyStrengthsSection
          eyebrow={t('priorities.eyebrow')}
          title={t('priorities.title')}
          bgImage="/images/home/economic-outlook-bg.png"
          items={([0, 1, 2, 3] as const).map((i) => ({
            title: t(`priorities.p${i}Title`),
            body: t(`priorities.p${i}Body`),
            image: PRIORITY_IMAGES[i],
          }))}
        />

        {/* How advocacy works — sequenced steps, not a numbered card grid */}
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
