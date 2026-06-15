import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import ClosingCTASection from '@/components/blocks/ClosingCTASection';
import Button from '@/components/Button';

export default async function ContactPage() {
  const t = await getTranslations('contact');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Contact ADCCI"
      />

      {/* Form + info */}
      <section className="relative page-x py-24 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          {/* Form */}
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">{t('form.eyebrow')}</p>
            <h2 className="text-[42px] font-medium leading-tight mb-10">{t('form.title')}</h2>
            <form className="space-y-5">
              <input type="text" placeholder={t('form.namePlaceholder')}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40" />
              <input type="email" placeholder={t('form.emailPlaceholder')}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40" />
              <input type="text" placeholder={t('form.companyPlaceholder')}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40" />
              <input type="text" placeholder={t('form.subjectPlaceholder')}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40" />
              <textarea rows={5} placeholder={t('form.messagePlaceholder')}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40 resize-none" />
              <Button variant="brand" size="lg" type="submit">
                {t('form.submit')}
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8 pt-4">
            {[
              { label: t('info.officeLabel'), content: t('info.officeAddress') },
              { label: t('info.phoneLabel'), content: t('info.phone') },
              { label: t('info.emailLabel'), content: t('info.email') },
              { label: t('info.hoursLabel'), content: t('info.hours') },
            ].map(({ label, content }) => (
              <div key={label}>
                <p className="text-[12px] uppercase tracking-widest text-black/40 font-semibold mb-2">{label}</p>
                <p className="text-[16px] text-black/70 leading-relaxed whitespace-pre-line">{content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="relative page-x py-24 border-b border-black/8 bg-black/[0.02]">
        <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">{t('locations.eyebrow')}</p>
        <h2 className="text-[48px] font-medium leading-[1.1] mb-12">{t('locations.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              label: t('locations.hqLabel'),
              name: t('locations.hqName'),
              address: t('locations.hqAddress'),
              phone: t('locations.hqPhone'),
              hours: t('locations.hqHours'),
            },
            {
              label: t('locations.ainLabel'),
              name: t('locations.ainName'),
              address: t('locations.ainAddress'),
              phone: t('locations.ainPhone'),
              hours: t('locations.ainHours'),
            },
            {
              label: t('locations.gharLabel'),
              name: t('locations.gharName'),
              address: t('locations.gharAddress'),
              phone: t('locations.gharPhone'),
              hours: t('locations.gharHours'),
            },
          ].map((office) => (
            <div key={office.name} className="border border-black/8 rounded-lg p-6 bg-white">
              <p className="text-[12px] uppercase tracking-widest text-black/40 font-semibold mb-2">{office.label}</p>
              <h3 className="text-[22px] font-medium mb-3">{office.name}</h3>
              <p className="text-[14px] text-black/50 leading-relaxed mb-2 whitespace-pre-line">{office.address}</p>
              <p className="text-[14px] text-black/50 mb-2">{office.phone}</p>
              <p className="text-[13px] text-black/40">{office.hours}</p>
            </div>
          ))}
        </div>
      </section>

      <ClosingCTASection
        title={t('cta.title')}
        body={t('cta.body')}
        primaryCta={{ label: t('cta.joinCta'), href: '/membership' }}
        secondaryCta={{ label: t('cta.servicesCta'), href: '/services' }}
      />

      <Footer />
    </>
  );
}
