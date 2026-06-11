import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AffiliateHeroSection from '@/components/blocks/AffiliateHeroSection';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import VisionMissionPanel from '@/components/blocks/VisionMissionPanel';
import ImageAccordion from '@/components/blocks/ImageAccordion';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import StatsBar from '@/components/blocks/StatsBar';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import GlobalLatestNewsEvents from '@/components/blocks/GlobalLatestNewsEvents';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';
import NetworkAffiliatesStrip from '@/components/blocks/NetworkAffiliatesStrip';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

export default async function SkeaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'skea' });

  return (
    <>
      <Navbar />

      <AffiliateHeroSection
        locale={locale}
        bgImage="/images/arbitratead-bg.png"
        logoSrc="/svg/logo.svg"
        logoAlt="SKEA"
        logoWidth={120}
        logoHeight={120}
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        ctaLabel={t('hero.learnCta')}
        ctaHref="https://skea.ae"
      />

      <EditorialAboutSection
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        leftImage="/images/arbitrateAD/arbitrate-about-1.png"
        leftBody={t('about.body1')}
        leftTags={[t('about.tag0'), t('about.tag1'), t('about.tag2')]}
        rightImage="/images/arbitrateAD/arbitrate-about-2.png"
        rightBody={t('about.body2')}
        primaryCta={{ label: t('about.visitCta'), href: 'https://skea.ae', target: '_blank', rel: 'noopener noreferrer' }}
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
            ctaHref: 'https://skea.ae',
            image: '/images/arbitratead-offerings.png',
          }))}
        />
      </section>

      <KeyStrengthsSection
        eyebrow={t('strengths.eyebrow')}
        title={t('strengths.title')}
        items={[
          { title: t('strengths.card0Title'), body: t('strengths.card0Body'), image: '/images/arbitrateAD/arbitrate-about-1.png' },
          { title: t('strengths.card1Title'), body: t('strengths.card1Body'), image: '/images/arbitratead-about-right.png' },
          { title: t('strengths.card2Title'), body: t('strengths.card2Body'), image: '/images/arbitratead-process-02.png' },
          { title: t('strengths.card3Title'), body: t('strengths.card3Body'), image: '/images/arbitrateAD/arbitrate-about-2.png' },
          { title: t('strengths.card4Title'), body: t('strengths.card4Body'), image: '/images/arbitratead-process-03.png' },
        ]}
      />

      <StatsBar
        layout="editorial"
        ariaLabel={t('stats.sectionLabel')}
        stats={([0, 1, 2, 3] as const).map((i) => ({
          label: t(`stats.s${i}Label`),
          value: t(`stats.s${i}Value`),
          desc: t(`stats.s${i}Desc`),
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
                href="https://skea.ae"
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
          { key: 'adybc',       href: `/${locale}/affiliates/adybc`,       name: t('otherAffiliates.item1Name'), desc: t('otherAffiliates.item1Desc') },
          { key: 'adbwc',       href: `/${locale}/affiliates/adbwc`,       name: t('otherAffiliates.item2Name'), desc: t('otherAffiliates.item2Desc') },
          { key: 'efa',         href: `/${locale}/affiliates/efa`,         name: t('otherAffiliates.item3Name'), logoSrc: '/images/affiliates/emirates-franchise.png', logoAlt: t('otherAffiliates.item3Desc'), logoWidth: 196, logoHeight: 78 },
        ]}
      />

      <Footer />
    </>
  );
}
