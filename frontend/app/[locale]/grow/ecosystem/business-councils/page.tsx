import { getTranslations } from 'next-intl/server';
import DetailPageTemplate from '@/components/templates/DetailPageTemplate';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import StatsBar from '@/components/blocks/StatsBar';
import DirectoryGrid from '@/components/blocks/DirectoryGrid';

// Interim atmospheric stand-ins — see HUMAN-TASKS (Business Councils imagery).
const REGION_IMAGES = [
  '/images/home/event-summit-01.png',
  '/images/home/event-summit-02.png',
  '/images/home/event-summit-03.png',
  '/images/home/services-bg.png',
  '/images/home/support-bg.png',
];

export default async function BusinessCouncilsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'businessCouncils' });

  return (
    <DetailPageTemplate
      hero={{
        title: t('hero.title'),
        body: t('hero.body'),
        // Interim atmospheric stand-in — see HUMAN-TASKS (Business Councils hero image).
        imageSrc: '/images/about/about-page-bg.png',
        cta: { label: t('cta.contactCta'), href: `/${locale}/contact` },
      }}
      closingCta={{
        title: t('cta.title'),
        body: t('cta.body'),
        primaryCta: { label: t('cta.applyCta'), href: `/${locale}/membership` },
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
        {/* What the international councils are — FDI bridges, spanning five regions */}
        <EditorialAboutSection
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          leftImage="/images/about/about-page-01.png"
          leftBody={t('about.lead')}
          leftTags={[t('about.tag0'), t('about.tag1')]}
          rightImage="/images/about/about-page-02.png"
          rightBody={t('about.body')}
        />

        {/* Composed figure — editorial vertical rows (not a SaaS counter strip) */}
        <StatsBar
          layout="editorial"
          ariaLabel={t('stats.sectionLabel')}
          stats={([0, 1, 2] as const).map((i) => ({
            label: t(`stats.s${i}Label`),
            value: t(`stats.s${i}Value`),
            desc: t(`stats.s${i}Desc`),
          }))}
        />

        {/* Global reach — five regions as a dark glass accordion */}
        <KeyStrengthsSection
          eyebrow={t('regions.eyebrow')}
          title={t('regions.title')}
          bgImage="/images/home/economic-outlook-bg.png"
          items={([0, 1, 2, 3, 4] as const).map((i) => ({
            title: t(`regions.r${i}Title`),
            body: t(`regions.r${i}Body`),
            image: REGION_IMAGES[i],
          }))}
        />

        {/* Find a council — identity directory with monogram placeholders.
            Only the publicly-verified councils are listed; the full 23-name
            list + real logos are a HUMAN-TASK (see directory.note). */}
        <DirectoryGrid
          header={{ eyebrow: t('directory.eyebrow'), title: t('directory.title') }}
          note={t('directory.note')}
          items={[
            { id: 'british', name: t('councils.british') },
            { id: 'canadian', name: t('councils.canadian') },
            { id: 'american', name: t('councils.american') },
          ]}
        />
      </div>
    </DetailPageTemplate>
  );
}
