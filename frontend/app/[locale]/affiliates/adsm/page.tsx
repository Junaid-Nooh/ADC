import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AffiliateHeroSection from '@/components/blocks/AffiliateHeroSection';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import VisionMissionPanel from '@/components/blocks/VisionMissionPanel';
import ImageAccordion from '@/components/blocks/ImageAccordion';
import StatsBar from '@/components/blocks/StatsBar';
import GlobalLatestNewsEvents from '@/components/blocks/GlobalLatestNewsEvents';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';
import NetworkAffiliatesStrip from '@/components/blocks/NetworkAffiliatesStrip';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

export default async function AdsmPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'adsmUaeAcademy' });

  return (
    <>
      <Navbar />

      <AffiliateHeroSection
        locale={locale}
        bgImage="/images/arbitratead-bg.png"
        logoSrc="/images/affiliates/adsm.png"
        logoAlt="ADSM & UAE Academy"
        logoWidth={140}
        logoHeight={60}
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        ctaLabel={t('hero.learnCta')}
        ctaHref="https://adsm.ac.ae"
      />

      <EditorialAboutSection
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        leftImage="/images/arbitrateAD/arbitrate-about-1.png"
        leftBody={t('about.body1')}
        leftTags={[t('about.tag0'), t('about.tag1'), t('about.tag2'), t('about.tag3')]}
        rightImage="/images/arbitrateAD/arbitrate-about-2.png"
        rightBody={t('about.body2')}
        primaryCta={{ label: t('about.exploreCta'), href: 'https://adsm.ac.ae', target: '_blank', rel: 'noopener noreferrer' }}
      />

      <VisionMissionPanel
        eyebrow={t('visionMission.eyebrow')}
        visionLabel={t('visionMission.visionLabel')}
        missionLabel={t('visionMission.missionLabel')}
        vision={{ title: t('visionMission.visionTitle'), body: t('visionMission.visionBody') }}
        mission={{ title: t('visionMission.missionTitle'), body: t('visionMission.missionBody') }}
      />

      <section className="page-x section-y-md">
        <SectionHeader
          eyebrow={t('offerings.eyebrow')}
          title={t('offerings.title')}
          className="mb-12"
        />
        <ImageAccordion
          items={([0, 1, 2, 3] as const).map((i) => ({
            title: t(`offerings.item${i}Title`),
            body: t(`offerings.item${i}Body`),
            features: [
              t(`offerings.item${i}Feature0`),
              t(`offerings.item${i}Feature1`),
              t(`offerings.item${i}Feature2`),
            ],
            ctaLabel: t(`offerings.item${i}Cta`),
            ctaHref: 'https://adsm.ac.ae',
            image: '/images/arbitratead-offerings.png',
          }))}
        />
      </section>

      {/* KeyStrengthsSection — omitted: no source content available */}

      <StatsBar
        layout="editorial"
        ariaLabel={t('stats.sectionLabel')}
        stats={([0, 1, 2, 3] as const).map((i) => ({
          label: t(`stats.s${i}Label`),
          value: t(`stats.s${i}Value`),
        }))}
      />

      {/* LeadershipGrid — omitted: no confirmed role titles in source */}

      <GlobalLatestNewsEvents locale={locale} eyebrow={t('events.eyebrow')} />

      <FullBleedGlassSection
        bgImage="/images/arbitrateAD/ab-role-bg.png"
        eyebrow={t('ecosystem.eyebrow')}
        title={t('ecosystem.title')}
        paragraphs={[t('ecosystem.body1'), t('ecosystem.body2')]}
        ctaLabel={t('ecosystem.networkCta')}
        ctaHref={`/${locale}/affiliates`}
      />

      <section className="page-x section-y-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <AsymmetricImageGrid
            images={[
              '/images/arbitratead-about-left.png',
              '/images/arbitrateAD/arbitrate-about-2.png',
              '/images/arbitratead-process-01.png',
            ]}
          />
          <div className="flex flex-col gap-8">
            <SectionHeader
              eyebrow={t('ctaBanner.eyebrow')}
              title={t('ctaBanner.title')}
              body={t('ctaBanner.description')}
              size="xl"
            />
            <div className="flex items-center gap-4 flex-wrap">
              <Button
                variant="outline-dark"
                size="sm"
                href="https://adsm.ac.ae"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('ctaBanner.visitCta')}
              </Button>
              <TextLink href={`/${locale}/affiliates`} size="sm" direction="end">
                {t('ctaBanner.backCta')}
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <NetworkAffiliatesStrip
        eyebrow={t('otherAffiliates.eyebrow')}
        title={t('otherAffiliates.title')}
        items={[
          { key: 'arbitratead', href: `/${locale}/affiliates/arbitratead`, name: t('otherAffiliates.item0Name'), desc: t('otherAffiliates.item0Desc') },
          { key: 'skea',        href: `/${locale}/affiliates/skea`,        name: t('otherAffiliates.item1Name'), desc: t('otherAffiliates.item1Desc') },
          { key: 'adybc',       href: `/${locale}/affiliates/adybc`,       name: t('otherAffiliates.item2Name'), desc: t('otherAffiliates.item2Desc') },
          { key: 'adfbc',       href: `/${locale}/affiliates/adfbc`,       name: t('otherAffiliates.item3Name'), desc: t('otherAffiliates.item3Desc') },
        ]}
      />

      <Footer />
    </>
  );
}
