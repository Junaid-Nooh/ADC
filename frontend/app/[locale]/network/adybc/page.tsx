import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AffiliateHeroSection from '@/components/blocks/AffiliateHeroSection';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import VisionMissionPanel from '@/components/blocks/VisionMissionPanel';
import ImageAccordion from '@/components/blocks/ImageAccordion';
import StatsBar from '@/components/blocks/StatsBar';
import LatestNewsEventsSection from '@/components/blocks/LatestNewsEventsSection';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import CTABanner from '@/components/blocks/CTABanner';
import NetworkAffiliatesStrip from '@/components/blocks/NetworkAffiliatesStrip';
import SectionHeader from '@/components/SectionHeader';

export default async function AdybcPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'adybc' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return (
    <>
      <Navbar />

      <AffiliateHeroSection
        locale={locale}
        bgImage="/images/arbitratead-bg.png"
        logoSrc="/svg/logo.svg"
        logoAlt="ADYBC"
        logoWidth={120}
        logoHeight={120}
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        ctaLabel={t('hero.learnCta')}
      />

      <EditorialAboutSection
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        leftImage="/images/arbitrateAD/arbitrate-about-1.png"
        leftBody={t('about.body1')}
        leftTags={[
          `${t('about.s1Label')}: ${t('about.s1Title')}`,
          `${t('about.s2Label')}: ${t('about.s2Title')}`,
          `${t('about.s3Label')}: ${t('about.s3Title')}`,
        ]}
        rightImage="/images/arbitrateAD/arbitrate-about-2.png"
        rightBody={t('about.body2')}
        primaryCta={{ label: t('about.joinCta'), href: '#', target: '_blank', rel: 'noopener noreferrer' }}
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
            ctaHref: '#',
            image: '/images/arbitratead-offerings.png',
          }))}
        />
      </section>

      <section className="page-x section-y-md bg-scrim-5">
        <SectionHeader
          eyebrow={t('strengths.eyebrow')}
          title={t('strengths.title')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border border-divider rounded-card p-8 bg-card">
              <h3 className="text-heading-1 font-medium text-foreground mb-4">
                {t(`strengths.card${i}Title`)}
              </h3>
              <p className="text-body-md font-light text-foreground-muted">
                {t(`strengths.card${i}Body`)}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {([3, 4] as const).map((i) => (
            <div key={i} className="border border-divider rounded-card p-8 bg-card">
              <h3 className="text-heading-1 font-medium text-foreground mb-4">
                {t(`strengths.card${i}Title`)}
              </h3>
              <p className="text-body-md font-light text-foreground-muted">
                {t(`strengths.card${i}Body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <StatsBar
        layout="grid"
        variant="brand"
        ariaLabel={t('stats.sectionLabel')}
        stats={([0, 1, 2, 3] as const).map((i) => ({
          label: t(`stats.s${i}Label`),
          value: t(`stats.s${i}Value`),
          desc: t(`stats.s${i}Desc`),
        }))}
      />

      <LatestNewsEventsSection
        eyebrow={t('events.eyebrow')}
        title={t('events.title')}
        prevAriaLabel={tCommon('carousel.prev')}
        nextAriaLabel={tCommon('carousel.next')}
        items={([
          { index: 0, img: '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png' },
          { index: 1, img: '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png' },
          { index: 2, img: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png' },
          { index: 3, img: '/images/arbitrateAD/events/event-business-connect-london-118928.png' },
        ] as const).map(({ index: i, img }) => ({
          type: t(`events.event${i}Type`),
          title: t(`events.event${i}Title`),
          date: t(`events.event${i}Date`),
          location: t(`events.event${i}Location`),
          href: `/${locale}/events`,
          imageSrc: img,
        }))}
      />

      <div className="bg-scrim-5">
        <LeadershipGrid
          header={{
            eyebrow: t('leadership.eyebrow'),
            title: t('leadership.title'),
          }}
          groups={[{
            id: 'team',
            label: t('leadership.teamLabel'),
            people: ([0, 1, 2] as const).map((i) => ({
              id: String(i),
              name: t(`leadership.member${i}Name`),
              role: t(`leadership.member${i}Role`),
              bio: t(`leadership.member${i}Bio`),
              href: '#',
              imageSrc: '/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png',
            })),
          }]}
          ctaLabel={t('leadership.viewProfile')}
        />
      </div>

      <FullBleedGlassSection
        bgImage="/images/arbitrateAD/ab-role-bg.png"
        eyebrow={t('ecosystem.eyebrow')}
        title={t('ecosystem.title')}
        paragraphs={[t('ecosystem.body1'), t('ecosystem.body2')]}
        ctaLabel={t('ecosystem.networkCta')}
        ctaHref={`/${locale}/affiliates-hub`}
      />

      <CTABanner
        eyebrow={t('ctaBanner.eyebrow')}
        title={t('ctaBanner.title')}
        body={t('ctaBanner.description')}
        variant="light"
        primaryCta={{ label: t('ctaBanner.visitCta'), href: '#' }}
        secondaryCta={{ label: t('ctaBanner.backCta'), href: `/${locale}/affiliates-hub` }}
      />

      <NetworkAffiliatesStrip
        eyebrow={t('otherAffiliates.eyebrow')}
        title={t('otherAffiliates.title')}
        items={[
          { key: 'arbitratead', href: `/${locale}/network/arbitratead`, name: t('otherAffiliates.item0Name'), desc: t('otherAffiliates.item0Desc') },
          { key: 'skea',        href: `/${locale}/network/skea`,        name: t('otherAffiliates.item1Name'), desc: t('otherAffiliates.item1Desc') },
          { key: 'adbwc',       href: `/${locale}/network/adbwc`,       name: t('otherAffiliates.item2Name'), desc: t('otherAffiliates.item2Desc') },
          { key: 'efa',         href: `/${locale}/network/efa`,         name: t('otherAffiliates.item3Name'), logoSrc: '/images/affiliates/emirates-franchise.png', logoAlt: t('otherAffiliates.item3Desc'), logoWidth: 196, logoHeight: 78 },
        ]}
      />

      <Footer />
    </>
  );
}
