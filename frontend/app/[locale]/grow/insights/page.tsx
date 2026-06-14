import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import { HubOfferingsSection } from '@/components/blocks';

const IMAGES: Record<number, string> = {
  0: '/images/arbitratead-offerings.png',
  1: '/images/arbitrateAD/arbitrate-about-1.png',
  2: '/images/arbitrateAD/arbitrate-about-2.png',
  3: '/images/arbitratead-about-right.png',
};

export default async function MarketIntelligencePage() {
  const t = await getTranslations('marketIntelligence');

  return (
    <>
      <Navbar />
      <PageHero title={t('hero.title')} size="md" imageLabel="Market Intelligence" />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">
        <HubOfferingsSection
          header={{ eyebrow: t('cluster.eyebrow'), title: t('cluster.title'), body: t('cluster.body') }}
          items={([0, 1, 2, 3] as const).map((i) => ({
            title: t(`offerings.o${i}Title`),
            body: t(`offerings.o${i}Body`),
            features: [t(`offerings.o${i}F0`), t(`offerings.o${i}F1`), t(`offerings.o${i}F2`)],
            image: IMAGES[i],
            ctaLabel: t(`offerings.o${i}Cta`),
            ctaHref: '/whats-on/reports',
          }))}
        />

        <ClosingCTASection
          title={t('cta.title')}
          primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
          secondaryCta={{ label: t('cta.reportsCta'), href: '/whats-on/reports' }}
        />
        <Footer />
      </div>
    </>
  );
}
