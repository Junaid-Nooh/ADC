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
  // Full roster sourced from abudhabichamber.ae/en/who-we-are/board-of-directors (2024).
  const boardDirectors: { id: string; name?: string; role: string; imageSrc?: string }[] = [
    {
      id: 'm1',
      name: t('board.m1Name'),
      role: t('board.m1Role'),
      imageSrc: '/images/leadership/board/ali-aldhaheri.jpg',
    },
    {
      id: 'm2',
      name: t('board.m2Name'),
      role: t('board.m2Role'),
      imageSrc: '/images/leadership/board/shams-aldhaheri.jpg',
    },
    {
      id: 'm3',
      name: t('board.m3Name'),
      role: t('board.m3Role'),
      imageSrc: '/images/leadership/board/masood-almasood.jpg',
    },
    {
      id: 'm4',
      name: t('board.m4Name'),
      role: t('board.m4Role'),
      imageSrc: '/images/leadership/board/humaid-al-dhaheri.jpg',
    },
    {
      id: 'm5',
      name: t('board.m5Name'),
      role: t('board.m5Role'),
      imageSrc: '/images/leadership/board/badr-alolama.jpg',
    },
    {
      id: 'm6',
      name: t('board.m6Name'),
      role: t('board.m6Role'),
      imageSrc: '/images/leadership/board/khaled-alfahim.jpg',
    },
    {
      id: 'm7',
      name: t('board.m7Name'),
      role: t('board.m7Role'),
      imageSrc: '/images/leadership/board/amer-kakish.jpg',
    },
    {
      id: 'm8',
      name: t('board.m8Name'),
      role: t('board.m8Role'),
      imageSrc: '/images/leadership/board/yussuf-ali.jpg',
    },
    {
      id: 'm9',
      name: t('board.m9Name'),
      role: t('board.m9Role'),
      imageSrc: '/images/leadership/board/marwa-almansoori.jpg',
    },
    {
      id: 'm10',
      name: t('board.m10Name'),
      role: t('board.m10Role'),
      imageSrc: '/images/leadership/board/syed-shueb.jpg',
    },
    {
      id: 'm11',
      name: t('board.m11Name'),
      role: t('board.m11Role'),
      imageSrc: '/images/leadership/board/noor-altamimi.jpg',
    },
    {
      id: 'm12',
      name: t('board.m12Name'),
      role: t('board.m12Role'),
      imageSrc: '/images/leadership/board/karl-magnus.jpg',
    },
    {
      id: 'm13',
      name: t('board.m13Name'),
      role: t('board.m13Role'),
      imageSrc: '/images/leadership/board/khalid-bin-hadi.jpg',
    },
    {
      id: 'm14',
      name: t('board.m14Name'),
      role: t('board.m14Role'),
      imageSrc: '/images/leadership/board/antonoaldo-neves.jpg',
    },
    {
      id: 'm15',
      name: t('board.m15Name'),
      role: t('board.m15Role'),
      imageSrc: '/images/leadership/board/ahmad-almosa.jpg',
    },
    {
      id: 'm16',
      name: t('board.m16Name'),
      role: t('board.m16Role'),
      imageSrc: '/images/leadership/board/tarek-sultan.jpg',
    },
    {
      id: 'm17',
      name: t('board.m17Name'),
      role: t('board.m17Role'),
      imageSrc: '/images/leadership/board/low-ping.jpg',
    },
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
      />
      {boardDirectors.length > 0 && (
        <PeopleGrid
          ariaLabel={t('board.eyebrow')}
          groups={[{ id: 'board-directors', label: t('board.eyebrow'), people: boardDirectors }]}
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
              <TextLink href={`/${locale}/explore/about`} size="sm" direction="end">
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
