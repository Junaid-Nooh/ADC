import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function PolicyAgendaPage() {
  const t = await getTranslations('policyAgenda');
  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Policy Agenda" />
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="max-w-[680px]">
          <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} />
          <Button variant="outline-dark" size="md" href="/grow/shape-policy/working-groups" className="mt-8">{t('about.cta')}</Button>
        </div>
      </section>
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <SectionHeader eyebrow={t('priorities.eyebrow')} title={t('priorities.title')} className="mb-10" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6 bg-white">
              <h3 className="text-[18px] font-medium mb-2">{t(`priorities.p${i}Title`)}</h3>
              <p className="text-[14px] font-light text-black/55 leading-relaxed">{t(`priorities.p${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>
      <ClosingCTASection title={t('cta.title')} primaryCta={{ label: t('cta.joinCta'), href: '/membership' }} secondaryCta={{ label: t('cta.groupsCta'), href: '/grow/shape-policy/working-groups' }} />
      <Footer />
    </>
  );
}
