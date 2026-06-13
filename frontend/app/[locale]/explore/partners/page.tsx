import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import TwoColumnBodySection from '@/components/blocks/TwoColumnBodySection';
import LogoMarquee from '@/components/blocks/LogoMarquee';
import StatsBar from '@/components/blocks/StatsBar';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import FadeUp from '@/components/primitives/FadeUp';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

interface Props {
  params: Promise<{ locale: string }>;
}

const REGIONS = [0, 1, 2, 3, 4] as const;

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

      {/* Government & Institutional Network */}
      <KeyStrengthsSection
        eyebrow={t('govPartners.eyebrow')}
        title={t('govPartners.title')}
        items={govPartnerItems}
        bgImage="/images/about/about-vision-content-bg.png"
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

      {/* Global Chamber Network — numbered editorial list (regions are real content) */}
      <section className="page-x section-y-md bg-scrim-5" aria-label={t('network.eyebrow')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <SectionHeader
            eyebrow={t('network.eyebrow')}
            title={t('network.title')}
            body={t('network.body')}
          />
          <ul className="border-b border-divider">
            {REGIONS.map((i) => (
              <FadeUp
                key={i}
                as="li"
                delay={i * 0.06}
                className="flex items-baseline gap-6 py-8 border-t border-divider"
              >
                <span
                  aria-hidden="true"
                  className="text-display-3 font-light text-foreground-subtle tabular-nums leading-none"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-heading-1 text-foreground mb-2">
                    {t(`network.r${i}Title`)}
                  </h3>
                  <p className="text-body-md font-light text-foreground-muted">
                    {t(`network.r${i}Body`)}
                  </p>
                </div>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <FullBleedGlassSection
        bgImage="/images/about/about-vision-content-bg.png"
        eyebrow={t('legacy.eyebrow')}
        title={t('legacy.title')}
        paragraphs={[t('legacy.body')]}
        ctaLabel={t('legacy.cta')}
        ctaHref={`/${locale}/contact`}
      />

      <Footer />
      </div>
    </div>
  );
}
