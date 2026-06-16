import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import SectionHeader from '@/components/SectionHeader';
import PageHero from '@/components/blocks/PageHero';
import LogoMarquee from '@/components/blocks/LogoMarquee';
import AffiliateShowcaseSection from '@/components/blocks/AffiliateShowcaseSection';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';

export default async function AffiliatesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'affiliatesHub' });

  const marqueeItems = [
    { id: 'arbitratead', label: 'arbitrateAD',                   href: `/${locale}/affiliates/arbitratead`, imageSrc: '/images/affiliates/arbitratead.png' },
    { id: 'skea',        label: 'SKEA',                          href: `/${locale}/affiliates/skea` },
    { id: 'adybc',       label: 'ADYBC',                         href: `/${locale}/affiliates/adybc` },
    { id: 'adbwc',       label: 'ADBWC',                         href: `/${locale}/affiliates/adbwc` },
    { id: 'efa',         label: 'Emirates Franchise Association', href: `/${locale}/affiliates/efa`, imageSrc: '/images/affiliates/emirates-franchise.png' },
    { id: 'adsm',        label: 'ADSM & UAE Academy',            href: `/${locale}/affiliates/adsm`, imageSrc: '/images/affiliates/adsm.png' },
    { id: 'adfbc',       label: 'ADFBC',                         href: `/${locale}/affiliates/adfbc` },
  ];

  const slides = [
    {
      id: 'arbitratead',
      bgImage: '/images/arbitratead-bg.png',
      logoSrc: '/images/affiliates/arbitratead.png',
      logoAlt: t('arbitratead.title'),
      eyebrow: t('arbitratead.eyebrow'),
      title: t('arbitratead.title'),
      body: t('arbitratead.description'),
      tags: [t('arbitratead.tag0'), t('arbitratead.tag1'), t('arbitratead.tag2'), t('arbitratead.tag3')],
      learnMoreHref: `/${locale}/affiliates/arbitratead`,
      learnMoreLabel: t('arbitratead.learnMore'),
      websiteHref: 'https://arbitratead.ae',
      websiteLabel: t('arbitratead.website'),
    },
    {
      id: 'skea',
      bgImage: '/images/arbitratead-about-right.png',
      eyebrow: t('skea.eyebrow'),
      title: t('skea.title'),
      body: t('skea.description'),
      tags: [t('skea.tag0'), t('skea.tag1'), t('skea.tag2')],
      learnMoreHref: `/${locale}/affiliates/skea`,
      learnMoreLabel: t('skea.learnMore'),
      websiteHref: 'https://skea.ae',
      websiteLabel: t('skea.website'),
    },
    {
      id: 'adybc',
      bgImage: '/images/arbitratead-about-left.png',
      eyebrow: t('adybc.eyebrow'),
      title: t('adybc.title'),
      body: t('adybc.description'),
      tags: [t('adybc.stage1Title'), t('adybc.stage2Title'), t('adybc.stage3Title')],
      learnMoreHref: `/${locale}/affiliates/adybc`,
      learnMoreLabel: t('adybc.learnMore'),
      websiteHref: 'https://adybc.ae',
      websiteLabel: t('adybc.website'),
    },
    {
      id: 'adbwc',
      bgImage: '/images/arbitratead-process-02.png',
      eyebrow: t('adbwc.eyebrow'),
      title: t('adbwc.title'),
      body: t('adbwc.description'),
      tags: [t('adbwc.tag0'), t('adbwc.tag1'), t('adbwc.tag2'), t('adbwc.tag3')],
      learnMoreHref: `/${locale}/affiliates/adbwc`,
      learnMoreLabel: t('adbwc.learnMore'),
    },
    {
      id: 'efa',
      bgImage: '/images/arbitratead-process-03.png',
      logoSrc: '/images/affiliates/emirates-franchise.png',
      logoAlt: t('efa.title'),
      eyebrow: t('efa.eyebrow'),
      title: t('efa.title'),
      body: t('efa.description'),
      tags: [t('efa.franchisors'), t('efa.franchisees')],
      learnMoreHref: `/${locale}/affiliates/efa`,
      learnMoreLabel: t('efa.learnMore'),
    },
    {
      id: 'adsm',
      bgImage: '/images/arbitratead-offerings.png',
      logoSrc: '/images/affiliates/adsm.png',
      logoAlt: t('adsm.title'),
      eyebrow: t('adsm.eyebrow'),
      title: t('adsm.title'),
      body: t('adsm.description'),
      tags: [t('adsm.tag0'), t('adsm.tag1'), t('adsm.tag2'), t('adsm.tag3')],
      learnMoreHref: `/${locale}/affiliates/adsm`,
      learnMoreLabel: t('adsm.learnMore'),
    },
    {
      id: 'adfbc',
      bgImage: '/images/arbitratead-process-04.png',
      eyebrow: t('adfbc.eyebrow'),
      title: t('adfbc.title'),
      body: t('adfbc.description'),
      tags: [t('adfbc.tag0'), t('adfbc.tag1'), t('adfbc.tag2'), t('adfbc.tag3')],
      learnMoreHref: `/${locale}/affiliates/adfbc`,
      learnMoreLabel: t('adfbc.learnMore'),
    },
  ];

  return (
    <>
      <Navbar />

      {/* ── 01 HERO — full crosshair (star + beams + vertical line) ── */}
      <PageHero
        size="full"
        showCrosshair
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('intro')}
        imageSrc="/images/arbitratead-bg.png"
        locale={locale}
      />

      {/* ── Post-hero: z-[20] covers global line track (z-[15]) ── */}
      <div className="relative z-[20] bg-surface">

        {/* ── 02 LOGO MARQUEE — dark editorial strip with real logos ── */}
        <LogoMarquee
          items={marqueeItems}
          ariaLabel={t('hero.eyebrow')}
          animated
          fade
          tone="light"
        />

        {/* ── 03 AFFILIATE SHOWCASE — full-bleed carousel, glass panel, vertical pagination ── */}
        <AffiliateShowcaseSection
          slides={slides}
          ariaLabel={t('showcase.ariaLabel')}
        />

        {/* ── 04 CLOSING CTA ── */}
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
