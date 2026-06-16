import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import PartnerLogoWall from '@/components/blocks/PartnerLogoWall';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import StatsBar from '@/components/blocks/StatsBar';
import FadeUp from '@/components/primitives/FadeUp';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

interface Props {
  params: Promise<{ locale: string }>;
}


export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'partners' });

  const stats = [0, 1, 2, 3].map((i) => ({
    label: t(`stats.s${i}Label`),
    value: t(`stats.s${i}Value`),
    desc: t(`stats.s${i}Desc`),
  }));

  // Grid band: 150K+ first (dark accent cell), then supporting stats
  const bandStats = [stats[3], stats[0], stats[1], stats[2]];

  // Only items where we have real logos — text-only tiles are excluded.
  // HUMAN-TASK: add logoSrc for remaining bilateral chambers when brand assets are available.
  const BILATERAL_LOGOS: Record<number, string> = {
    2: '/images/partners/us-uae-bc.png', // US–UAE Business Council
  };

  const FINANCIAL_LOGOS: Record<number, string> = {
    0: '/images/partners/icc.png',        // International Chamber of Commerce
    1: '/images/partners/world-bank.svg', // World Bank Group
    2: '/images/partners/ifc.svg',        // International Finance Corporation
    3: '/images/partners/wto.png',        // World Trade Organization
    5: '/images/partners/oecd.svg',       // OECD
    6: '/images/partners/arab-league.svg', // League of Arab States
  };

  const bilateralItems = Array.from({ length: 10 }, (_, i) => ({
    id: `bilateral-${i}`,
    label: t(`logoWall.group0Item${i}Label`),
    logoSrc: BILATERAL_LOGOS[i],
  })).filter((item): item is typeof item & { logoSrc: string } => !!item.logoSrc);

  const financialItems = Array.from({ length: 7 }, (_, i) => ({
    id: `financial-${i}`,
    label: t(`logoWall.group1Item${i}Label`),
    logoSrc: FINANCIAL_LOGOS[i],
  })).filter((item): item is typeof item & { logoSrc: string } => !!item.logoSrc);

  const ecosystemItems = [0, 1, 2, 3, 4, 5].map((i) => ({
    title: t(`govPartners.p${i}Name`),
    body: t(`govPartners.p${i}Desc`),
    tag: t(`govPartners.p${i}Type`),
    image: '/images/arbitrateAD/arbitrate-about-1.png', // HUMAN-TASK: replace with per-partner institutional image
  }));

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />
      <Navbar />

      {/* HUMAN-TASK: replace with a licensed Gulf-register atmospheric image */}
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="full"
        imageLabel="Abu Dhabi Chamber — Our Network"
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] covers the global line track (z-[15]) */}
      <div className="relative z-[20] bg-surface">

        {/* 1 — Prose header */}
        <section className="page-x section-y-lg pb-0">
          <FadeUp>
            <p className="text-body-md font-light text-foreground-muted mb-6">{t('hero.eyebrow')}</p>
          </FadeUp>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-start">
            <FadeUp delay={0.06}>
              <h2 className="text-display-0 font-bold text-foreground">{t('intro.heading')}</h2>
            </FadeUp>
            <FadeUp delay={0.10}>
              <p className="text-body-lg font-light leading-relaxed text-foreground-muted">{t('intro.subheading')}</p>
            </FadeUp>
          </div>
        </section>

        {/* 1b — Ruled stat band: 150K+ dark accent + 3 supporting cells */}
        <StatsBar layout="grid" stats={bandStats} ariaLabel={t('stats.sectionLabel')} />

        {/* 2 — Static grouped logo wall */}
        <PartnerLogoWall
          eyebrow={t('logoWall.eyebrow')}
          title={t('logoWall.title')}
          ariaLabel={t('logoWall.ariaLabel')}
          groups={[
            { label: t('logoWall.group0Label'), items: bilateralItems },
            { label: t('logoWall.group1Label'), items: financialItems },
          ]}
        />

        {/* 3 — Strategic ecosystem (dark full-bleed accordion) */}
        {/* HUMAN-TASK: replace bgImage with a licensed Abu Dhabi institutional atmospheric image */}
        <KeyStrengthsSection
          eyebrow={t('govPartners.eyebrow')}
          title={t('govPartners.title')}
          items={ecosystemItems}
          bgImage="/images/about/about-page-bg.png"
        />

        {/* 4 — Closing CTA */}
        {/* HUMAN-TASK: supply 3 network atmospheric images to replace arbitrateAD defaults */}
        <ClosingCTASection
          eyebrow={t('legacy.eyebrow')}
          title={t('legacy.title')}
          body={t('legacy.body')}
          primaryCta={{ label: t('legacy.cta'), href: `/${locale}/contact` }}
          secondaryCta={{ label: t('legacy.backCta'), href: `/${locale}/join/membership` }}
        />

        <Footer />
      </div>
    </div>
  );
}
