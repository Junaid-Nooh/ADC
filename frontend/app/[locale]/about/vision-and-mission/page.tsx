import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import CTABanner from '@/components/blocks/CTABanner';

export default async function VisionMissionPage() {
  const t = await getTranslations('visionMission');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Vision & Mission"
      />

      {/* Vision */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <p className="text-[12px] uppercase tracking-widest text-brand-blue mb-4">{t('vision.label')}</p>
            <h2 className="text-[36px] font-medium leading-tight mb-6">{t('vision.title')}</h2>
            <p className="text-[18px] font-light text-black/60 leading-relaxed">{t('vision.body')}</p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-widest text-brand-blue mb-4">{t('mission.label')}</p>
            <h2 className="text-[36px] font-medium leading-tight mb-6">{t('mission.title')}</h2>
            <p className="text-[18px] font-light text-black/60 leading-relaxed">{t('mission.body')}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">{t('values.eyebrow')}</p>
        <h2 className="text-[48px] font-medium leading-[1.1] mb-12">{t('values.title')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i}>
              <h3 className="text-[20px] font-medium mb-3">{t(`values.v${i}Title`)}</h3>
              <p className="text-[15px] font-light text-black/55 leading-relaxed">{t(`values.v${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/join' }}
        secondaryCta={{ label: t('cta.histCta'), href: '/about/our-history' }}
      />

      <Footer />
    </>
  );
}
