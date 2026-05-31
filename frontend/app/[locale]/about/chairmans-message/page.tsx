import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import CTABanner from '@/components/blocks/CTABanner';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export default async function ChairmansMessagePage() {
  const t = await getTranslations('chairmansMessage');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Chairman's Message"
      />

      <section className="relative page-x py-24">
        <div className="grid grid-cols-1 md:grid-cols-[360px_1fr] gap-20 items-start">
          {/* Portrait */}
          <div className="sticky top-24">
            <div className="border border-black/8 rounded-lg overflow-hidden">
              <ImagePlaceholder className="h-[420px]" label="Ahmed Jasim Al Zaabi" />
              <div className="p-6">
                <h3 className="text-[20px] font-medium">{t('letter.signature')}</h3>
                <p className="text-[14px] text-black/50 mt-1">{t('letter.signatureTitle')}</p>
              </div>
            </div>
          </div>

          {/* Letter */}
          <div className="pt-4">
            <p className="text-[14px] italic text-black/40 mb-8">{t('letter.greeting')}</p>
            <div className="space-y-6">
              {(['p1', 'p2', 'p3', 'p4'] as const).map((key) => (
                <p key={key} className="text-[18px] font-light text-black/70 leading-relaxed">
                  {t(`letter.${key}`)}
                </p>
              ))}
            </div>
            <div className="mt-12 pt-8 border-t border-black/8">
              <p className="text-[20px] font-medium">{t('letter.signature')}</p>
              <p className="text-[15px] text-black/50 mt-1">{t('letter.signatureTitle')}</p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        title={t('cta.title')}
        primaryCta={{ label: t('cta.joinCta'), href: '/join' }}
        secondaryCta={{ label: t('cta.aboutCta'), href: '/about' }}
      />

      <Footer />
    </>
  );
}
