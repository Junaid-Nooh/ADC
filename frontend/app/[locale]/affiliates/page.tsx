import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import IconArrow from '@/components/IconArrow';
import SectionHeader from '@/components/SectionHeader';
import LogoMarquee from '@/components/blocks/LogoMarquee';
import LeadStory from '@/components/blocks/LeadStory';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';

export default async function AffiliatesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'affiliatesHub' });

  const anchors = [
    { id: 'arbitratead', label: t('anchorNav.arbitratead'), category: t('anchorNav.catArbitratead') },
    { id: 'skea',        label: t('anchorNav.skea'),        category: t('anchorNav.catSkea') },
    { id: 'adybc',       label: t('anchorNav.adybc'),       category: t('anchorNav.catAdybc') },
    { id: 'adbwc',       label: t('anchorNav.adbwc'),       category: t('anchorNav.catAdbwc') },
    { id: 'efa',         label: t('anchorNav.efa'),         category: t('anchorNav.catEfa') },
    { id: 'adsm',        label: t('anchorNav.adsm'),        category: t('anchorNav.catAdsm') },
    { id: 'adfbc',       label: t('anchorNav.adfbc'),       category: t('anchorNav.catAdfbc') },
  ];

  const marqueeItems = [
    { id: 'arbitratead', label: 'arbitrateAD',                   href: `/${locale}/affiliates/arbitratead` },
    { id: 'skea',        label: 'SKEA',                          href: `/${locale}/affiliates/skea` },
    { id: 'adybc',       label: 'ADYBC',                         href: `/${locale}/affiliates/adybc` },
    { id: 'adbwc',       label: 'ADBWC',                         href: `/${locale}/affiliates/adbwc` },
    { id: 'efa',         label: 'Emirates Franchise Association', href: `/${locale}/affiliates/efa` },
    { id: 'adsm',        label: 'ADSM & UAE Academy',            href: `/${locale}/affiliates/adsm` },
    { id: 'adfbc',       label: 'ADFBC',                         href: `/${locale}/affiliates/adfbc` },
  ];

  return (
    <>
      <Navbar />

      {/* ── 01 HERO — full-bleed, text overlay at bottom-start ── */}
      <section className="relative min-h-screen flex items-end overflow-hidden">
        <Image
          src="/images/arbitratead-bg.png"
          alt=""
          fill
          className="object-cover object-center"
          priority
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-black/75 via-black/40 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 page-x pb-16 w-full">
          <div className="max-w-[680px]">
            <p className="text-body-md font-light text-white/60 mb-4">
              {t('hero.eyebrow')}
            </p>
            <h1 className="text-display-0 text-white mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-body-lg font-light text-white/70 mb-8">
              {t('intro')}
            </p>
            <Button variant="outline-light" size="sm" href="#arbitratead" className="self-start mb-12">
              {t('hero.cta')}
              <IconArrow direction="end" size={12} />
            </Button>
          </div>

          {/* 7 affiliate anchor tiles */}
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {anchors.map(({ id, label, category }) => (
              <a
                key={id}
                href={`#${id}`}
                className="group bg-white/10 border border-white/20 backdrop-blur-sm rounded-card px-3 py-4 text-center hover:bg-white/20 transition-colors"
              >
                <p className="text-badge font-semibold uppercase tracking-wider text-white/50 mb-1.5 group-hover:text-white/80 transition-colors truncate">
                  {category}
                </p>
                <p className="text-ui-md font-semibold text-white truncate">{label}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── Post-hero: z-[20] covers global line track (z-[15]) ── */}
      <div className="relative z-[20] bg-surface">

        {/* ── 02 LOGO MARQUEE ── */}
        <LogoMarquee
          items={marqueeItems}
          ariaLabel={t('hero.eyebrow')}
          animated
          fade
        />

        {/* ── 03 AFFILIATE SPOTLIGHTS — one container, tight stack (mirrors international-opportunities).
             Each affiliate keeps its anchor id on a wrapper div (embedded spotlights have no section). ── */}
        <section className="page-x section-y-lg bg-surface">
          <div className="flex flex-col gap-16 lg:gap-24">
            <div id="arbitratead" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-bg.png"
                eyebrow={t('arbitratead.eyebrow')}
                title={t('arbitratead.title')}
                standfirst={t('arbitratead.description')}
                tags={[
                  t('arbitratead.tag0'),
                  t('arbitratead.tag1'),
                  t('arbitratead.tag2'),
                  t('arbitratead.tag3'),
                ]}
                ctaLabel={t('arbitratead.learnMore')}
                href={`/${locale}/affiliates/arbitratead`}
                secondaryCta={{ label: t('arbitratead.website'), href: "https://arbitratead.ae" }}
                imageSide="start"
              />
            </div>

            <div id="skea" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-about-right.png"
                eyebrow={t('skea.eyebrow')}
                title={t('skea.title')}
                standfirst={t('skea.description')}
                tags={[
                  t('skea.tag0'),
                  t('skea.tag1'),
                  t('skea.tag2'),
                ]}
                ctaLabel={t('skea.learnMore')}
                href={`/${locale}/affiliates/skea`}
                secondaryCta={{ label: t('skea.website'), href: "https://skea.ae" }}
                imageSide="end"
              />
            </div>

            <div id="adybc" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-about-left.png"
                eyebrow={t('adybc.eyebrow')}
                title={t('adybc.title')}
                standfirst={t('adybc.description')}
                tags={[
                  t('adybc.stage1Title'),
                  t('adybc.stage2Title'),
                  t('adybc.stage3Title'),
                ]}
                ctaLabel={t('adybc.learnMore')}
                href={`/${locale}/affiliates/adybc`}
                secondaryCta={{ label: t('adybc.website'), href: "https://adybc.ae" }}
                imageSide="start"
              />
            </div>

            <div id="adbwc" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-process-02.png"
                eyebrow={t('adbwc.eyebrow')}
                title={t('adbwc.title')}
                standfirst={t('adbwc.description')}
                tags={[
                  t('adbwc.tag0'),
                  t('adbwc.tag1'),
                  t('adbwc.tag2'),
                  t('adbwc.tag3'),
                ]}
                ctaLabel={t('adbwc.learnMore')}
                href={`/${locale}/affiliates/adbwc`}
                imageSide="end"
              />
            </div>

            <div id="efa" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-process-03.png"
                eyebrow={t('efa.eyebrow')}
                title={t('efa.title')}
                standfirst={t('efa.description')}
                tags={[
                  t('efa.franchisors'),
                  t('efa.franchisees'),
                ]}
                ctaLabel={t('efa.learnMore')}
                href={`/${locale}/affiliates/efa`}
                imageSide="start"
              />
            </div>

            <div id="adsm" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-offerings.png"
                eyebrow={t('adsm.eyebrow')}
                title={t('adsm.title')}
                standfirst={t('adsm.description')}
                tags={[
                  t('adsm.tag0'),
                  t('adsm.tag1'),
                  t('adsm.tag2'),
                  t('adsm.tag3'),
                ]}
                ctaLabel={t('adsm.learnMore')}
                href={`/${locale}/affiliates/adsm`}
                imageSide="end"
              />
            </div>

            <div id="adfbc" className="scroll-mt-32">
              <LeadStory
                embedded
                image="/images/arbitratead-process-04.png"
                eyebrow={t('adfbc.eyebrow')}
                title={t('adfbc.title')}
                standfirst={t('adfbc.description')}
                tags={[
                  t('adfbc.tag0'),
                  t('adfbc.tag1'),
                  t('adfbc.tag2'),
                  t('adfbc.tag3'),
                ]}
                ctaLabel={t('adfbc.learnMore')}
                href={`/${locale}/affiliates/adfbc`}
                imageSide="start"
              />
            </div>
          </div>
        </section>

        {/* ── 04 CTA SECTION ── */}
        <section className="page-x section-y-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <AsymmetricImageGrid
              images={[
                '/images/arbitratead-about-left.png',
                '/images/arbitratead-about-right.png',
                '/images/arbitratead-process-01.png',
              ]}
              alts={['', '', '']}
            />
            <div className="flex flex-col gap-8">
              <SectionHeader
                eyebrow={t('cta.eyebrow')}
                title={t('cta.title')}
                body={t('cta.description')}
                size="xl"
                className="mb-0"
              />
              <div className="flex items-center gap-4 flex-wrap">
                <Button
                  variant="outline-dark"
                  size="sm"
                  href={`/${locale}/membership`}
                >
                  {t('cta.joinCta')}
                  <IconArrow direction="end" size={12} />
                </Button>
                <TextLink
                  href={`/${locale}/services`}
                  size="sm"
                  direction="end"
                >
                  {t('cta.servicesCta')}
                </TextLink>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
