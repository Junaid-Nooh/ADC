import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import TwoColumnBodySection from '@/components/blocks/TwoColumnBodySection';
import LogoMarquee from '@/components/blocks/LogoMarquee';
import StatsBar from '@/components/blocks/StatsBar';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import Badge from '@/components/Badge';
import Grid from '@/components/primitives/Grid';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';
import ExploreSubNav from '@/components/ExploreSubNav';

interface Props {
  params: Promise<{ locale: string }>;
}

const REGIONS = [0, 1, 2, 3, 4] as const;

// Variant keyed by partner index — locale-agnostic, independent of translated type labels.
const GOV_PARTNER_DATA = [
  { index: 0, variant: 'default' as const },  // Government
  { index: 1, variant: 'default' as const },  // Government
  { index: 2, variant: 'brand' as const },    // Financial
  { index: 3, variant: 'brand' as const },    // Innovation
  { index: 4, variant: 'brand' as const },    // Financial
  { index: 5, variant: 'default' as const },  // Government
] as const;

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'partners' });

  const marqueeItems = Array.from({ length: 14 }, (_, i) => ({
    id: `partner-${i}`,
    label: t(`marquee.item${i}Label`),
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

      <ExploreSubNav locale={locale} />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">

      {/* Editorial intro */}
      <TwoColumnBodySection
        body1={t('intro.body1')}
        body2={t('intro.body2')}
        offsetSecond={false}
      />

      {/* Partner logos marquee — logos pending from Muna Al Ghafri (see HUMAN-TASKS.md) */}
      <LogoMarquee
        items={marqueeItems}
        ariaLabel={t('marquee.ariaLabel')}
        animated
        fade
      />

      {/* Government & Institutional Network */}
      <section className="page-x section-y-md" aria-label={t('govPartners.eyebrow')}>
        <SectionHeader
          eyebrow={t('govPartners.eyebrow')}
          title={t('govPartners.title')}
          className="mb-12"
        />
        <Grid cols={1} mdCols={2} lgCols={3} gap={6}>
          {GOV_PARTNER_DATA.map(({ index: i, variant }) => (
            <div
              key={i}
              className="bg-scrim-5 border border-divider rounded-card p-8 flex flex-col gap-4"
            >
              <Badge variant={variant}>{t(`govPartners.p${i}Type`)}</Badge>
              <div className="flex flex-col gap-2">
                <h3 className="text-heading-1 text-foreground">
                  {t(`govPartners.p${i}Name`)}
                </h3>
                <p className="text-body-md font-light text-foreground-muted">
                  {t(`govPartners.p${i}Desc`)}
                </p>
              </div>
            </div>
          ))}
        </Grid>
      </section>

      {/* Impact stats */}
      <StatsBar
        ariaLabel={t('stats.sectionLabel')}
        layout="grid"
        variant="dark"
        stats={[
          { label: t('stats.s0Label'), value: t('stats.s0Value'), desc: t('stats.s0Desc') },
          { label: t('stats.s1Label'), value: t('stats.s1Value'), desc: t('stats.s1Desc') },
          { label: t('stats.s2Label'), value: t('stats.s2Value'), desc: t('stats.s2Desc') },
          { label: t('stats.s3Label'), value: t('stats.s3Value'), desc: t('stats.s3Desc') },
        ]}
      />

      {/* Global Chamber Network */}
      <section className="page-x section-y-md bg-scrim-5" aria-label={t('network.eyebrow')}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <SectionHeader
            eyebrow={t('network.eyebrow')}
            title={t('network.title')}
            body={t('network.body')}
            className="mb-12"
          />
          <div>
            {REGIONS.map((i) => (
              <div
                key={i}
                className="py-8 border-t border-divider"
              >
                <h3 className="text-heading-1 text-foreground mb-2">
                  {t(`network.r${i}Title`)}
                </h3>
                <p className="text-body-md font-light text-foreground-muted">
                  {t(`network.r${i}Body`)}
                </p>
              </div>
            ))}
            <div className="border-t border-divider" />
          </div>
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
