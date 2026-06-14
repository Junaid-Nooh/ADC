import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import StatsBar from '@/components/blocks/StatsBar';
import Button from '@/components/Button';
import ImagePlaceholder from '@/components/ImagePlaceholder';

const PROGRAMMES = [0, 1, 2, 3] as const;

export default async function ConnectAndGrowPage() {
  const t = await getTranslations('grow');

  return (
    <>
      <Navbar />

      {/* Hero — dark bg, full height */}
      <section className="relative bg-[#0A0A0A] min-h-[520px] pt-32 pb-20 flex flex-col justify-end page-x">
        <p className="text-[13px] uppercase tracking-[.14em] text-white/40 mb-4">{t('hero.eyebrow')}</p>
        <h1 className="text-[68px] font-medium leading-[1.02] text-white mb-7">
          {t('hero.title')}
        </h1>
        <p className="text-[18px] text-white/60 leading-relaxed max-w-[620px]">
          {t('hero.body')}
        </p>
      </section>

      {/* Programmes */}
      <section className="relative page-x py-20">
        <SectionHeader
          eyebrow={t('programmes.eyebrow')}
          title={t('programmes.title')}
          body={t('programmes.body')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PROGRAMMES.map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-8">
              <ImagePlaceholder className="h-[200px] rounded-lg mb-6" label={t(`programmes.p${i}Title`)} />
              <h3 className="text-[20px] font-semibold mb-3">{t(`programmes.p${i}Title`)}</h3>
              <p className="text-[14px] text-black/50 leading-relaxed">{t(`programmes.p${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Eligibility */}
      <section className="relative page-x py-20 border-t border-black/8 bg-black/[0.02]">
        <SectionHeader
          eyebrow={t('eligibility.eyebrow')}
          title={t('eligibility.title')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-8 bg-white">
              <h3 className="text-[20px] font-semibold mb-4">{t(`eligibility.e${i}Title`)}</h3>
              <p className="text-[14px] text-black/50 leading-relaxed mb-6">{t(`eligibility.e${i}Body`)}</p>
              <Button variant="outline-dark" size="sm" href="/contact">
                {t(`eligibility.e${i}Cta`)}
              </Button>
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

      {/* Get Connected */}
      <section className="relative page-x py-20 border-t border-black/8">
        <SectionHeader
          eyebrow={t('getConnected.eyebrow')}
          title={t('getConnected.title')}
          body={t('getConnected.body')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6">
              <h3 className="text-[18px] font-semibold mb-3">{t(`getConnected.a${i}Title`)}</h3>
              <p className="text-[13px] text-black/45 leading-relaxed mb-6">{t(`getConnected.a${i}Body`)}</p>
              <Button variant="outline-dark" size="sm" href={['/grow/connect/matchmaking', '/directory', '/contact'][i]}>
                {t(`getConnected.a${i}Cta`)}
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-8 border border-black/8 rounded-lg p-6 flex flex-wrap items-center gap-4">
          <p className="text-[15px] font-semibold">{t('getConnected.memberNote')}</p>
          <Button variant="solid-dark" size="sm" href="/membership">
            {t('getConnected.memberCta')}
          </Button>
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
      />

      <Footer />
    </>
  );
}
