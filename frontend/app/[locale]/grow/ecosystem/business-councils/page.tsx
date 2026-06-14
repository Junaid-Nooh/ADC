import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

interface Props {
  params: Promise<{ locale: string }>;
}

const COUNCIL_KEYS = [
  'c0','c1','c2','c3','c4','c5','c6','c7','c8','c9','c10','c11',
  'c12','c13','c14','c15','c16','c17','c18','c19','c20','c21','c22',
] as const;

export default async function BusinessCouncilsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'businessCouncils' });

  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Business Councils" />

      <section className="relative page-x section-y-md border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-16 items-start">
          <div>
            <SectionHeader eyebrow={t('intro.eyebrow')} title={t('intro.title')} body={t('intro.body')} className="mb-8" />
            <Button variant="outline-dark" size="md" href="/contact">{t('intro.cta')}</Button>
          </div>
          <StatsBar
            layout="editorial"
            ariaLabel={t('stats.sectionLabel')}
            stats={[
              { label: t('stats.s0Label'), value: t('stats.s0Value'), desc: t('stats.s0Desc') },
              { label: t('stats.s1Label'), value: t('stats.s1Value'), desc: t('stats.s1Desc') },
              { label: t('stats.s2Label'), value: t('stats.s2Value'), desc: t('stats.s2Desc') },
            ]}
          />
        </div>
      </section>

      <section className="relative page-x section-y-md bg-black/[0.02]">
        <SectionHeader eyebrow={t('councils.eyebrow')} title={t('councils.title')} className="mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {COUNCIL_KEYS.map((k) => (
            <div key={k} className="border border-black/8 rounded-lg p-5 bg-surface">
              <span className="text-body-md font-medium">{t(`councils.${k}`)}</span>
            </div>
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        primaryCta={{ label: t('cta.applyCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.contactCta'), href: '/contact' }}
      />
      <Footer />
    </>
  );
}
