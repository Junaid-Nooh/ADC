import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import CTABanner from '@/components/blocks/CTABanner';
import Grid from '@/components/primitives/Grid';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';
import ExploreSubNav from '@/components/ExploreSubNav';

interface Props {
  params: Promise<{ locale: string }>;
}

const COMMITTEES = [0, 1, 2, 3, 4] as const;

export default async function LeadershipPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'leadership' });

  // Board: only confirmed data — chairman. Full board list in HUMAN-TASKS.md (pending from Abdullah Babakir).
  const boardGroup = {
    id: 'board',
    label: t('board.eyebrow'),
    people: [
      {
        id: 'chairman',
        name: t('board.chairmanName'),
        role: t('board.chairmanRole'),
        imageSrc: '/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png',
      },
    ],
  };

  // Executive: only confirmed data — DG placeholder. Full team in HUMAN-TASKS.md (pending from HR).
  const executiveGroup = {
    id: 'executive',
    label: t('executive.eyebrow'),
    people: [
      {
        id: 'dg',
        name: t('executive.dgName'),
        role: t('executive.dgRole'),
      },
    ],
  };

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="full"
        imageLabel="Abu Dhabi Chamber — Leadership"
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      <ExploreSubNav locale={locale} />

      {/* Board of Directors */}
      <LeadershipGrid
        header={{
          eyebrow: t('board.eyebrow'),
          title: t('board.title'),
          body: t('board.body'),
        }}
        groups={[boardGroup]}
        ctaLabel={t('board.viewProfile')}
      />

      {/* Executive Leadership */}
      <div className="bg-scrim-5">
        <LeadershipGrid
          header={{
            eyebrow: t('executive.eyebrow'),
            title: t('executive.title'),
            body: t('executive.body'),
          }}
          groups={[executiveGroup]}
          ctaLabel={t('board.viewProfile')}
        />
      </div>

      {/* Governance */}
      <section className="page-x section-y-md" aria-label={t('governance.eyebrow')}>
        <SectionHeader
          eyebrow={t('governance.eyebrow')}
          title={t('governance.title')}
          body={t('governance.body')}
          className="mb-12"
        />

        <p className="text-body-md text-foreground-muted mb-8">
          {t('governance.committeesTitle')}
        </p>

        <Grid cols={1} mdCols={2} lgCols={3} gap={6}>
          {COMMITTEES.map((i) => (
            <div
              key={i}
              className="bg-surface border border-divider rounded-card p-8 flex flex-col gap-3"
            >
              <h3 className="text-heading-1 text-foreground">
                {t(`governance.c${i}Title`)}
              </h3>
              <p className="text-body-md font-light text-foreground-muted">
                {t(`governance.c${i}Body`)}
              </p>
            </div>
          ))}
        </Grid>
      </section>

      <CTABanner
        variant="dark"
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinLabel'), href: `/${locale}/join` }}
        secondaryCta={{ label: t('cta.contactLabel'), href: `/${locale}/contact` }}
      />

      <Footer />
    </div>
  );
}
