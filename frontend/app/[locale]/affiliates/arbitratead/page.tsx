import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StatsBar from '@/components/blocks/StatsBar';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import OfferingsTab from '@/components/blocks/OfferingsTab';
import VisionMissionTab from '@/components/blocks/VisionMissionTab';
import KeyStrengthsSection from '@/components/blocks/KeyStrengthsSection';
import GlobalLatestNewsEvents from '@/components/blocks/GlobalLatestNewsEvents';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';
import NetworkAffiliatesStrip from '@/components/blocks/NetworkAffiliatesStrip';
import AffiliateHeroSection from '@/components/blocks/AffiliateHeroSection';
import EditorialAboutSection from '@/components/blocks/EditorialAboutSection';
import FullBleedGlassSection from '@/components/blocks/FullBleedGlassSection';
import ProcessStepsSection from '@/components/blocks/ProcessStepsSection';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';

export default async function ArbitrateADPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'arbitratead' });

  return (
    <>
      <Navbar />

      <AffiliateHeroSection
        locale={locale}
        bgImage="/images/arbitratead-bg.png"
        logoSrc="/svg/arbAD-logo.svg"
        logoAlt="arbitrateAD"
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        ctaLabel={t('hero.visitCta')}
        ctaHref="https://arbitratead.ae"
      />

      <EditorialAboutSection
        eyebrow={t('about.eyebrow')}
        title={t('about.title')}
        leftImage="/images/arbitrateAD/arbitrate-about-1.png"
        leftBody={t('about.body1')}
        leftTags={[t('about.tag0'), t('about.tag1'), t('about.tag2')]}
        rightImage="/images/arbitrateAD/arbitrate-about-2.png"
        rightBody={t('about.body2')}
        primaryCta={{ label: t('about.visitCta'), href: 'https://arbitratead.ae', target: '_blank', rel: 'noopener noreferrer' }}
        secondaryCta={{ label: t('about.registerCta'), href: 'https://arbitratead.ae/register', target: '_blank', rel: 'noopener noreferrer' }}
      />

      <VisionMissionTab />
      <OfferingsTab />

      <ProcessStepsSection
        eyebrow={t('process.eyebrow')}
        title={t('process.title')}
        steps={([0, 1, 2, 3] as const).map((i) => ({
          image: `/images/arbitratead-process-0${i + 1}.png`,
          title: t(`process.step${i}Title`),
          body: t(`process.step${i}Body`),
        }))}
      />

      <KeyStrengthsSection
        eyebrow={t('strengths.eyebrow')}
        title={t('strengths.title')}
        items={([0, 1, 2, 3, 4] as const).map((i) => ({
          title: t(`strengths.item${i}Title`),
          body: t(`strengths.item${i}Body`),
          image: [
            '/images/arbitrateAD/arbitrate-about-1.png',
            '/images/arbitratead-about-right.png',
            '/images/arbitratead-process-02.png',
            '/images/arbitrateAD/arbitrate-about-2.png',
            '/images/arbitratead-process-03.png',
          ][i],
        }))}
      />

      <StatsBar
        layout="editorial"
        ariaLabel={t('stats.sectionLabel')}
        stats={[
          { label: t('stats.stat0Label'), value: t('stats.stat0Value'), desc: t('stats.stat0Desc') },
          { label: t('stats.stat1Label'), value: t('stats.stat1Value'), desc: t('stats.stat1Desc') },
          { label: t('stats.stat2Label'), value: t('stats.stat2Value'), desc: t('stats.stat2Desc') },
          { label: t('stats.stat3Label'), value: t('stats.stat3Value'), desc: t('stats.stat3Desc') },
        ]}
      />

      <div className="bg-scrim-5">
        <LeadershipGrid
          header={{
            eyebrow: t('leadership.eyebrow'),
            title: t('leadership.title'),
            body: t('leadership.description'),
          }}
          groups={[{
            id: 'team',
            label: t('leadership.teamLabel'),
            people: [
              { id: '0', name: t('leadership.member0Name'), role: t('leadership.member0Role'), href: '#', imageSrc: '/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png' },
              { id: '1', name: t('leadership.member1Name'), role: t('leadership.member1Role'), href: '#', imageSrc: '/images/arbitrateAD/leadership/leadership-ali-saeed-al-dhaheri-35bc12.png' },
              { id: '2', name: t('leadership.member2Name'), role: t('leadership.member2Role'), href: '#', imageSrc: '/images/arbitrateAD/leadership/leadership-shamis-ali-al-dhaheri-35bc12.png' },
            ],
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

      {/* ── CTA BANNER ── */}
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
                href="https://arbitratead.ae"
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
          { key: 'skea',        href: `/${locale}/affiliates/skea`,             name: t('otherAffiliates.item0Name'), desc: t('otherAffiliates.item0Desc') },
          { key: 'efa',         href: `/${locale}/affiliates/efa`,              name: t('otherAffiliates.item3Name'), logoSrc: '/images/affiliates/emirates-franchise.png', logoAlt: t('otherAffiliates.item3Desc'), logoWidth: 196, logoHeight: 78 },
          { key: 'adsm',        href: `/${locale}/affiliates/adsm`, name: t('otherAffiliates.adsmName'), logoSrc: '/images/affiliates/adsm.png',               logoAlt: t('otherAffiliates.adsmName'),  logoWidth: 271, logoHeight: 78 },
          { key: 'uae-academy', href: `/${locale}/affiliates/adsm`, name: t('otherAffiliates.uaeAcademyName'), logoSrc: '/images/affiliates/uae-academy.png', logoAlt: t('otherAffiliates.uaeAcademyName'), logoWidth: 219, logoHeight: 68 },
        ]}
      />

      <Footer />
    </>
  );
}
