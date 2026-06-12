import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

interface Props {
  params: Promise<{ locale: string }>;
}

const BOARD_MEMBERS = [1, 2, 3, 4, 5, 6, 7, 8] as const;
const EXEC_MEMBERS = [0, 1, 2, 3, 4, 5] as const;

// Placeholder images cycling through available about/ assets until per-committee images arrive (see HUMAN-TASKS.md)
const COMMITTEE_IMAGES = [
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/about/about-page-bg.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
];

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

  const committeeItems = [0, 1, 2, 3, 4].map((i) => ({
    title: t(`governance.c${i}Title`),
    body: t(`governance.c${i}Body`),
    image: COMMITTEE_IMAGES[i],
  }));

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
      <KeyStrengthsSection
        eyebrow={t('governance.eyebrow')}
        title={t('governance.title')}
        items={committeeItems}
        bgImage="/images/about/about-page-bg.png"
      />

      {/* Legacy / join CTA */}
      <section className="page-x section-y-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <AsymmetricImageGrid
            images={[
              '/images/about/about-page-01.png',
              '/images/about/about-page-02.png',
              '/images/about/about-page-bg.png',
            ]}
          />
          <div className="flex flex-col gap-8">
            <SectionHeader
              eyebrow={t('legacy.eyebrow')}
              title={t('legacy.title')}
              body={t('legacy.body')}
              size="xl"
            />
            <div className="flex items-center gap-4 flex-wrap">
              <Button variant="outline-dark" size="sm" href={`/${locale}/join`}>
                {t('legacy.cta')}
              </Button>
              <TextLink href={`/${locale}/explore`} size="sm" direction="end">
                {t('legacy.backCta')}
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </div>
  );
}
