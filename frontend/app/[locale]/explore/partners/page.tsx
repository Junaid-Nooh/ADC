import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import PartnerLogoWall from '@/components/blocks/PartnerLogoWall';
import EcosystemSection from '@/components/blocks/EcosystemSection';
import FadeUp from '@/components/primitives/FadeUp';
import GlobalLineTrack from '@/components/GlobalLineTrack';
import GlobalLineBeam from '@/components/GlobalLineBeam';

interface Props {
  params: Promise<{ locale: string }>;
}

const AFFILIATE_LOGOS: Record<string, string> = {
  arbitratead: '/images/affiliates/arbitratead.png',
  efa: '/images/affiliates/emirates-franchise.png',
  adsm: '/images/affiliates/adsm.png',
};

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'partners' });

  const stats = [0, 1, 2, 3].map((i) => ({
    label: t(`stats.s${i}Label`),
    value: t(`stats.s${i}Value`),
    desc: t(`stats.s${i}Desc`),
  }));

  const bilateralItems = Array.from({ length: 10 }, (_, i) => ({
    id: `bilateral-${i}`,
    label: t(`logoWall.group0Item${i}Label`),
  }));

  const financialItems = Array.from({ length: 7 }, (_, i) => ({
    id: `financial-${i}`,
    label: t(`logoWall.group1Item${i}Label`),
  }));

  const govPartnerItems = [0, 1, 2, 3, 4, 5].map((i) => ({
    name: t(`govPartners.p${i}Name`),
    desc: t(`govPartners.p${i}Desc`),
    type: t(`govPartners.p${i}Type`),
  }));

  const affiliateItems = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const slug = t(`affiliates.aff${i}Slug`);
    return {
      slug,
      name: t(`affiliates.aff${i}Name`),
      desc: t(`affiliates.aff${i}Desc`),
      logoSrc: AFFILIATE_LOGOS[slug] ?? null,
      // ADFBC has no internal page yet — link to affiliates hub
      href: slug === 'adfbc' ? `/${locale}/affiliates` : `/${locale}/affiliates/${slug}`,
    };
  });

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />
      <Navbar />

      {/* HUMAN-TASK: replace with a licensed Gulf-register atmospheric image */}
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="full"
        imageLabel="Abu Dhabi Chamber — Our Network"
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] covers the global line track (z-[15]) */}
      <div className="relative z-[20] bg-surface">

        {/* 1 — Bento stats: dark rounded panel, heading left + 2×2 stat tiles right */}
        <section className="page-x section-y-lg">
          <div className="bg-foreground rounded-pill p-10 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 items-center">

              {/* Left: editorial heading */}
              <FadeUp>
                <p className="text-body-md font-light text-surface/50 mb-4">
                  {t('hero.eyebrow')}
                </p>
                <h2 className="text-display-2 font-bold text-surface mb-6">
                  {t('intro.heading')}
                </h2>
                <p className="text-body-lg font-light text-surface/60">
                  {t('intro.subheading')}
                </p>
              </FadeUp>

              {/* Right: 2×2 stat tiles */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <FadeUp key={i} delay={0.08 + i * 0.06}>
                    <div className="bg-surface rounded-card p-8 flex flex-col gap-2 h-full">
                      <p className="text-display-1 font-medium text-foreground">{stat.value}</p>
                      <p className="text-body-md font-medium text-foreground">{stat.label}</p>
                      <p className="text-body-sm text-foreground-muted">{stat.desc}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* 2 — Static grouped logo wall */}
        <PartnerLogoWall
          eyebrow={t('logoWall.eyebrow')}
          title={t('logoWall.title')}
          ariaLabel={t('logoWall.ariaLabel')}
          groups={[
            { label: t('logoWall.group0Label'), items: bilateralItems },
            { label: t('logoWall.group1Label'), items: financialItems },
          ]}
        />

        {/* 3 — Ecosystem glass section (dark full-bleed) */}
        {/* HUMAN-TASK: replace bgImage with a licensed Abu Dhabi institutional atmospheric image */}
        <EcosystemSection
          bgImage="/images/about/about-page-bg.png"
          eyebrow={t('govPartners.eyebrow')}
          title={t('govPartners.title')}
          body={t('govPartners.bodyCol')}
          miniStats={[
            { value: t('ecosystem.miniStat0Value'), label: t('ecosystem.miniStat0Label') },
            { value: t('ecosystem.miniStat1Value'), label: t('ecosystem.miniStat1Label') },
          ]}
          partners={govPartnerItems}
        />

        {/* 4 — Affiliates (elevated band) */}
        <section className="bg-scrim-5">
          <div className="page-x section-y-md">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-20 items-start">

              <FadeUp>
                <SectionHeader
                  eyebrow={t('affiliates.eyebrow')}
                  title={t('affiliates.title')}
                  body={t('affiliates.body')}
                  className="mb-0"
                />
              </FadeUp>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {affiliateItems.map((aff, i) => (
                  <FadeUp key={aff.slug} delay={i * 0.05}>
                    <Link
                      href={aff.href}
                      className="bg-surface shadow-card hover:shadow-card-hover rounded-card p-6 flex flex-col gap-3 h-full transition-shadow group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                    >
                      {aff.logoSrc ? (
                        <Image
                          src={aff.logoSrc}
                          alt={aff.name}
                          width={100}
                          height={40}
                          className="object-contain object-start max-h-10 w-auto"
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-ui-md font-medium text-foreground-muted uppercase tracking-widest">
                          {aff.slug.toUpperCase()}
                        </span>
                      )}
                      <div>
                        <p className="text-heading-1 font-medium text-foreground">{aff.name}</p>
                        <p className="text-body-sm text-foreground-muted mt-1">{aff.desc}</p>
                      </div>
                    </Link>
                  </FadeUp>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* 5 — Closing CTA */}
        {/* HUMAN-TASK: supply 3 network atmospheric images to replace arbitrateAD defaults */}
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
