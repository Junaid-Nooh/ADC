import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import Grid from '@/components/primitives/Grid';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';
import ExploreSubNav from '@/components/ExploreSubNav';

interface Props {
  params: Promise<{ locale: string }>;
}

const COMMITTEES = [0, 1, 2, 3, 4] as const;
const BOARD_MEMBERS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const EXEC_MEMBERS = [0, 1, 2, 3, 4, 5] as const;

export default async function LeadershipPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'leadership' });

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
      ...BOARD_MEMBERS.map((n) => ({
        id: `board-m${n}`,
        name: t(`board.m${n}Name`),
        role: t(`board.m${n}Role`),
      })),
    ],
  };

  const executiveGroup = {
    id: 'executive',
    label: t('executive.eyebrow'),
    people: [
      {
        id: 'dg',
        name: t('executive.dgName'),
        role: t('executive.dgRole'),
      },
      ...EXEC_MEMBERS.map((n) => ({
        id: `exec-m${n}`,
        name: t(`executive.m${n}Name`),
        role: t(`executive.m${n}Role`),
      })),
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

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">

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
          ctaLabel={t('executive.viewProfile')}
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

        <h3 className="text-heading-1 text-foreground mb-8">
          {t('governance.committeesTitle')}
        </h3>

        <Grid cols={1} mdCols={2} lgCols={3} gap={6}>
          {COMMITTEES.map((i) => (
            <div
              key={i}
              className="bg-surface border border-divider rounded-card p-8 flex flex-col gap-3"
            >
              <h4 className="text-heading-1 text-foreground">
                {t(`governance.c${i}Title`)}
              </h4>
              <p className="text-body-md font-light text-foreground-muted">
                {t(`governance.c${i}Body`)}
              </p>
            </div>
          ))}
        </Grid>
      </section>

      <FullBleedGlassSection
        bgImage="/images/about/about-vision.png"
        eyebrow={t('legacy.eyebrow')}
        title={t('legacy.title')}
        paragraphs={[t('legacy.body')]}
        ctaLabel={t('legacy.cta')}
        ctaHref={`/${locale}/join`}
      />

      <Footer />
      </div>
    </div>
  );
}
