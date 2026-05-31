import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import StatsBar from '@/components/blocks/StatsBar';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Button from '@/components/Button';

export default async function AboutPage() {
  const t = await getTranslations('about');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="full"
        imageLabel="Abu Dhabi Chamber — About"
      />

      {/* History 2-col */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeader
              eyebrow={t('history.eyebrow')}
              title={t('history.title')}
              body={t('history.body')}
            />
            <Button variant="outline-dark" size="md" href="/about/our-history" className="mt-8">
              {t('history.cta')}
            </Button>
          </div>
          <ImagePlaceholder className="h-[480px] rounded-lg" label="ADCCI History" />
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader eyebrow={t('vm.eyebrow')} title={t('vm.title')} className="mb-10" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { label: t('vm.visionLabel'), text: t('vm.visionText') },
            { label: t('vm.missionLabel'), text: t('vm.missionText') },
          ].map((card) => (
            <div key={card.label} className="border border-black/8 rounded-lg p-8">
              <p className="text-[12px] uppercase tracking-widest text-black/40 mb-3">{card.label}</p>
              <p className="text-[22px] font-medium leading-snug">{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <StatsBar
        variant="dark"
        stats={[
          { label: t('stats.s0Label'), value: t('stats.s0Value') },
          { label: t('stats.s1Label'), value: t('stats.s1Value') },
          { label: t('stats.s2Label'), value: t('stats.s2Value') },
          { label: t('stats.s3Label'), value: t('stats.s3Value') },
        ]}
      />

      {/* Governance */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <ImagePlaceholder className="h-[420px] rounded-lg" label="Governance" />
          <div>
            <SectionHeader
              eyebrow={t('governance.eyebrow')}
              title={t('governance.title')}
              body={t('governance.body')}
            />
            <Button variant="outline-dark" size="md" href="/about/leadership" className="mt-8">
              {t('governance.cta')}
            </Button>
          </div>
        </div>
      </section>

      {/* Network */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader
          eyebrow={t('network.eyebrow')}
          title={t('network.title')}
          body={t('network.body')}
          className="mb-10"
        />
        <div className="flex gap-4 overflow-x-auto pb-2">
          {['arbitrateAD', 'SKEA', 'ADYBC', 'ADBWC', 'EFA', 'ADSM & UAE Academy', 'ADFBC'].map((name) => (
            <div
              key={name}
              className="shrink-0 w-36 h-16 bg-black/5 border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-wider"
            >
              {name}
            </div>
          ))}
        </div>
        <Button variant="outline-dark" size="md" href="/network" className="mt-8">
          {t('network.cta')}
        </Button>
      </section>

      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/join' }}
        secondaryCta={{ label: t('cta.servicesCta'), href: '/services' }}
      />

      <Footer />
    </>
  );
}
