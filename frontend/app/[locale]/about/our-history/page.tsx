import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import CTABanner from '@/components/blocks/CTABanner';
import ImagePlaceholder from '@/components/ImagePlaceholder';
import Button from '@/components/Button';

const MILESTONES = [0, 1, 2, 3, 4, 5] as const;

export default async function OurHistoryPage() {
  const t = await getTranslations('ourHistory');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="ADCCI History"
      />

      {/* Intro */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <SectionHeader
              eyebrow={t('intro.eyebrow')}
              title={t('intro.title')}
              body={t('intro.body')}
            />
            <Button variant="outline-dark" size="md" href="/about/vision-and-mission" className="mt-8">
              {t('intro.cta')}
            </Button>
          </div>
          <ImagePlaceholder className="h-[420px] rounded-lg" label="Foundation 1969" />
        </div>
      </section>

      {/* Timeline */}
      <section className="relative page-x py-24">
        <SectionHeader
          eyebrow={t('timeline.eyebrow')}
          title={t('timeline.title')}
          className="mb-16"
        />
        <div className="space-y-0">
          {MILESTONES.map((i) => (
            <div key={i} className="grid grid-cols-[120px_1fr] gap-10 border-t border-black/8 py-10">
              <div>
                <span className="text-[32px] font-medium text-black/20">{t(`timeline.m${i}Year`)}</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-10 items-center">
                <div>
                  <h3 className="text-[24px] font-medium mb-3">{t(`timeline.m${i}Title`)}</h3>
                  <p className="text-[16px] font-light text-black/55 leading-relaxed">{t(`timeline.m${i}Body`)}</p>
                </div>
                <ImagePlaceholder className="h-[180px] rounded-lg" label={t(`timeline.m${i}Title`)} />
              </div>
            </div>
          ))}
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
