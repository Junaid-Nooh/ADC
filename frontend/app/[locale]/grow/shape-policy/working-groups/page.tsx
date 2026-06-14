import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function WorkingGroupsPage() {
  const t = await getTranslations('workingGroups');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Working Groups"
      />

      {/* Intro */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="max-w-[720px]">
          <SectionHeader
            eyebrow={t('intro.eyebrow')}
            title={t('intro.title')}
            body={t('intro.body')}
          />
          <Button variant="outline-dark" size="md" href="/contact" className="mt-8">
            {t('intro.cta')}
          </Button>
        </div>
      </section>

      {/* Groups grid */}
      <section className="relative page-x py-24 border-b border-black/8">
        <SectionHeader
          eyebrow={t('groups.eyebrow')}
          title={t('groups.title')}
          className="mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {([0, 1, 2, 3, 4, 5] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6">
              <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center mb-4">
                <span className="text-[12px] font-semibold text-brand-blue">{i + 1}</span>
              </div>
              <h3 className="text-[18px] font-medium mb-2">{t(`groups.g${i}Title`)}</h3>
              <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`groups.g${i}Body`)}</p>
            </div>
          ))}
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
