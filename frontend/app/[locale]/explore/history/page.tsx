import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

interface Props {
  params: Promise<{ locale: string }>;
}

// Chronological order: 1969, 1999, 2001, 2014, 2019, 2024 (arbitrateAD), 2024 (ADFBC)
const MILESTONES = [0, 1, 2, 3, 6, 4, 5] as const;

export default async function OurHistoryPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ourHistory' });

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
        imageLabel="Abu Dhabi Chamber — Our History"
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">

      <EditorialAboutSection
        eyebrow={t('intro.eyebrow')}
        title={t('intro.title')}
        leftImage="/images/about/about-page-02.png"
        leftBody={t('intro.body')}
        leftTags={[t('intro.tag0'), t('intro.tag1')]}
        rightImage="/images/about/about-page-01.png"
        rightBody={t('intro.body2')}
        primaryCta={{ label: t('cta.aboutLabel'), href: `/${locale}/explore/about-us` }}
      />

      {/* Timeline — text-only until milestone images are available (see HUMAN-TASKS.md) */}
      {/* section-top-md only — no bottom gap; FullBleedGlassSection follows directly */}
      <section className="page-x section-top-md" aria-label={t('timeline.eyebrow')}>
        <SectionHeader
          eyebrow={t('timeline.eyebrow')}
          title={t('timeline.title')}
          className="mb-12"
        />

        <div>
          {MILESTONES.map((idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 py-16 border-t border-divider items-start"
            >
              <p className="text-display-2 font-light text-foreground-muted tabular-nums leading-none">
                {t(`timeline.m${idx}Year`)}
              </p>
              <div>
                <h3 className="text-heading-1 font-medium text-foreground mb-4">
                  {t(`timeline.m${idx}Title`)}
                </h3>
                <p className="text-body-lg font-light text-foreground-muted">
                  {t(`timeline.m${idx}Body`)}
                </p>
              </div>
            </div>
          ))}
          <div className="border-t border-divider" />
        </div>
      </section>

      {/* Legacy CTA */}
      <FullBleedGlassSection
        bgImage="/images/about/about-vision.png"
        eyebrow={t('legacy.eyebrow')}
        title={t('legacy.title')}
        paragraphs={[t('legacy.body')]}
        ctaLabel={t('legacy.cta')}
        ctaHref={`/${locale}/about`}
      />

      {/* Impact stats */}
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

      <Footer />
      </div>
    </div>
  );
}
