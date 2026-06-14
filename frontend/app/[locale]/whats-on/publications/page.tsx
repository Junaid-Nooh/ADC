import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function PublicationsPage() {
  const t = await getTranslations('publications');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Publications"
      />

      <section className="relative page-x py-24">
        <div className="flex flex-wrap gap-2 mb-10">
          {(['all', 'research', 'policy', 'sector', 'annual'] as const).map((f) => (
            <button key={f}
              className="text-[13px] px-4 py-1.5 rounded-full border border-black/15 text-black/60 hover:text-black transition-colors">
              {t(`filter.${f}`)}
            </button>
          ))}
        </div>

        <div className="space-y-0">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border-t border-black/8 py-8 flex flex-wrap items-start gap-6">
              <div className="flex-1 min-w-[280px]">
                <div className="flex gap-3 text-[12px] text-black/40 mb-2">
                  <span>{t(`p${i}Type`)}</span>
                  <span>·</span>
                  <span>{t(`p${i}Date`)}</span>
                </div>
                <h3 className="text-[22px] font-medium mb-2">{t(`p${i}Title`)}</h3>
                <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`p${i}Body`)}</p>
              </div>
              <Button variant="outline-dark" size="sm" href="/whats-on/resources">
                {t('downloadLabel')}
              </Button>
            </div>
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
      />

      <Footer />
    </>
  );
}
