import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function ShapePolicyPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'shapePolicy' });

  const offerings = [
    { href: `/${locale}/grow/shape-policy/agenda` },
    { href: `/${locale}/grow/shape-policy/working-groups` },
    { href: `/${locale}/grow/ecosystem/business-councils` },
  ] as const;

  return (
    <>
      <Navbar />
      <PageHero eyebrow={t('hero.eyebrow')} title={t('hero.title')} body={t('hero.body')} size="md" imageLabel="Shape Policy" />

      <section className="relative page-x section-y-md border-b border-black/8">
        <div className="max-w-[680px]">
          <SectionHeader eyebrow={t('about.eyebrow')} title={t('about.title')} body={t('about.body')} className="mb-8" />
          <Button variant="outline-dark" size="md" href="/contact">{t('about.cta')}</Button>
        </div>
      </section>

      <section className="relative page-x section-y-md bg-black/[0.02]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="border border-black/8 rounded-lg p-6 bg-surface">
              <h3 className="text-heading-1 font-medium mb-2">{t(`offerings.o${i}Title`)}</h3>
              <p className="text-body-md font-light text-foreground-muted leading-relaxed mb-4">{t(`offerings.o${i}Body`)}</p>
              <Button variant="outline-dark" size="sm" href={offerings[i].href}>{t(`offerings.o${i}Cta`)}</Button>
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
