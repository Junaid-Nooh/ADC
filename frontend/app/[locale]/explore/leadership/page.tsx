import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import FeaturedLeaderSection from '@/components/blocks/FeaturedLeaderSection';
import PeopleGrid from '@/components/blocks/PeopleGrid';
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

  // Board directors (beyond the Chairman) — peer grid below the Chairman feature.
  // PREVIEW DATA: m1/m2 are the two confirmed Vice Chairmen (real photos); the trailing
  // entries have a role but no name, so they render as elegant "appointee pending"
  // placeholder cards. Confirm the full roster + photos before launch (HUMAN-TASKS.md).
  const boardDirectors: { id: string; name?: string; role: string; imageSrc?: string }[] = [
    {
      id: 'm1',
      name: t('board.m1Name'),
      role: t('board.m1Role'),
      imageSrc: '/images/arbitrateAD/leadership/leadership-ali-saeed-al-dhaheri-35bc12.png',
    },
    {
      id: 'm2',
      name: t('board.m2Name'),
      role: t('board.m2Role'),
      imageSrc: '/images/arbitrateAD/leadership/leadership-shamis-ali-al-dhaheri-35bc12.png',
    },
    { id: 'm3', role: t('board.m3Role') },
    { id: 'm4', role: t('board.m4Role') },
  ];

  // Executive: rendered as portfolio cards via the site-standard LeadershipGrid (same
  // component as the affiliate pages). Since no appointee is named yet, each card leads
  // with the function/office (title) over the holder's title (subtitle) and shows the
  // hatched placeholder swatch — no invented people. Swap to a person name + headshot
  // (imageSrc) once confirmed (HUMAN-TASKS.md).
  const executiveTeam = [
    { id: 'dg', name: t('executive.dgUnit'), role: t('executive.dgRole') },
    ...EXEC_MEMBERS.map((n) => ({
      id: `exec-m${n}`,
      name: t(`executive.m${n}Role`),
      role: t(`executive.m${n}Name`),
    })),
  ];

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

      {/* Board — convention: feature the Chairman, then a uniform peer grid of the
          other directors (MGX / ADGM / Mubadala / ADCCI's own board page). The grid is
          empty until directors are confirmed; the feature note carries the announcement.
          Once boardDirectors has entries, this renders as headshot cards below. */}
      <FeaturedLeaderSection
        eyebrow={t('board.eyebrow')}
        name={t('board.chairmanName')}
        role={t('board.chairmanRole')}
        body={t('board.body')}
        imageSrc="/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png"
        note={boardDirectors.length === 0 ? t('board.pendingNote') : undefined}
      />
      {boardDirectors.length > 0 && (
        <PeopleGrid
          ariaLabel={t('board.eyebrow')}
          groups={[{ id: 'board-directors', label: t('board.eyebrow'), people: boardDirectors, note: t('board.pendingNote') }]}
          ctaLabel={t('board.viewProfile')}
          pendingLabel={t('pendingLabel')}
        />
      )}

      {/* Executive — portfolio cards via the site-standard LeadershipGrid (matches the
          affiliate pages). Title left + body right, people in an open accordion group. */}
      <LeadershipGrid
        header={{ title: t('executive.title'), body: t('executive.body') }}
        groups={[{ id: 'executive', label: t('executive.eyebrow'), people: executiveTeam }]}
        ctaLabel={t('executive.viewProfile')}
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
