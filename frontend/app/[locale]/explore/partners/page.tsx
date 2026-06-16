import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import TwoColumnBodySection from '@/components/blocks/TwoColumnBodySection';
import LogoMarquee from '@/components/blocks/LogoMarquee';
import StatsBar from '@/components/blocks/StatsBar';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

interface Props {
  params: Promise<{ locale: string }>;
}

// Placeholder images cycling through available about/ assets until per-partner images arrive (see HUMAN-TASKS.md)
const PARTNER_IMAGES = [
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/about/about-page-bg.png',
  '/images/about/about-page-01.png',
  '/images/about/about-page-02.png',
  '/images/about/about-page-bg.png',
];

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'partners' });

  const marqueeItems = Array.from({ length: 14 }, (_, i) => ({
    id: `partner-${i}`,
    label: t(`marquee.item${i}Label`),
  }));

  const govPartnerItems = [0, 1, 2, 3, 4, 5].map((i) => ({
    title: t(`govPartners.p${i}Name`),
    body: t(`govPartners.p${i}Desc`),
    tag: t(`govPartners.p${i}Type`),
    image: PARTNER_IMAGES[i],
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
        imageLabel="Abu Dhabi Chamber — Our Partners"
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">

      {/* Editorial intro */}
      <TwoColumnBodySection
        body1={t('intro.body1')}
        body2={t('intro.body2')}
      />

      {/* Partner logos marquee — logos pending from Muna Al Ghafri (see HUMAN-TASKS.md) */}
      <LogoMarquee
        items={marqueeItems}
        ariaLabel={t('marquee.ariaLabel')}
        animated
        fade
      />

      {/* Impact stats — editorial rows matching affiliate page pattern */}
      <StatsBar
        ariaLabel={t('stats.sectionLabel')}
        layout="editorial"
        stats={[
          { label: t('stats.s0Label'), value: t('stats.s0Value'), desc: t('stats.s0Desc') },
          { label: t('stats.s1Label'), value: t('stats.s1Value'), desc: t('stats.s1Desc') },
          { label: t('stats.s2Label'), value: t('stats.s2Value'), desc: t('stats.s2Desc') },
          { label: t('stats.s3Label'), value: t('stats.s3Value'), desc: t('stats.s3Desc') },
        ]}
      />

      {/* Government & Institutional Network */}
      <KeyStrengthsSection
        eyebrow={t('govPartners.eyebrow')}
        title={t('govPartners.title')}
        items={govPartnerItems}
        bgImage="/images/arbitrateAD/why-arbitrate-bg.png"
      />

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
