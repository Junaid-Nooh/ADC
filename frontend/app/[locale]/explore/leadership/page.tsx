import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import PeopleGrid from '@/components/blocks/PeopleGrid';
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

  // Board: only the confirmed Chairman renders. The 8 remaining seats have no
  // confirmed names/photos yet (see HUMAN-TASKS.md) — rather than fabricate
  // placeholder cards, the group carries a "to be announced" note.
  const boardGroup = {
    id: 'board',
    label: t('board.eyebrow'),
    note: t('board.pendingNote'),
    people: [
      {
        id: 'chairman',
        name: t('board.chairmanName'),
        role: t('board.chairmanRole'),
        imageSrc: '/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png',
      },
    ],
  };

  // Executive: the department portfolios are real, but no individual names/photos
  // are confirmed yet (DG is [Pending]). Each card renders role-only with a neutral
  // silhouette — no invented names — until HUMAN-TASKS.md assets arrive.
  const executiveGroup = {
    id: 'executive',
    label: t('executive.eyebrow'),
    people: [
      { id: 'dg', role: t('executive.dgRole') },
      ...EXEC_MEMBERS.map((n) => ({
        id: `exec-m${n}`,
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

      {/* Board + Executive — tabbed people grid. Leads with body copy only; the hero
          already carries the leadership tagline, so we avoid duplicating it here. */}
      <PeopleGrid
        variant="tabbed"
        header={{ body: t('board.body') }}
        ariaLabel={t('hero.eyebrow')}
        groups={[boardGroup, executiveGroup]}
        ctaLabel={t('board.viewProfile')}
        pendingLabel={t('pendingLabel')}
      />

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
              <Button variant="outline-dark" size="sm" href={`/${locale}/membership/join`}>
                {t('legacy.cta')}
              </Button>
              <TextLink href={`/${locale}/explore/about-us`} size="sm" direction="end">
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
