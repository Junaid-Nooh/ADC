import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function ReportsPage() {
  const t = await getTranslations('reports');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Reports"
      />

      <section className="relative page-x py-24">
        <div className="space-y-0">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border-t border-black/8 py-8 flex flex-wrap items-start gap-6">
              <div className="flex-1 min-w-[280px]">
                <p className="text-[12px] text-black/40 mb-2">{t(`r${i}Date`)}</p>
                <h3 className="text-[22px] font-medium mb-2">{t(`r${i}Title`)}</h3>
                <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`r${i}Body`)}</p>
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
        secondaryCta={{ label: t('cta.resourcesCta'), href: '/whats-on/resources' }}
      />

      <Footer />
    </>
  );
}
