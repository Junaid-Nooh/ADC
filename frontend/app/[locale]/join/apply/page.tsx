import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import Button from '@/components/Button';

export default async function JoinApplyPage() {
  const t = await getTranslations('joinApply');

  return (
    <>
      <Navbar />

      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="sm"
        imageLabel="Apply for Membership"
      />

      <section className="relative page-x py-24">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-16 items-start">
          {/* Form */}
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">{t('form.eyebrow')}</p>
            <h2 className="text-[36px] font-medium leading-tight mb-10">{t('form.title')}</h2>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(['companyName', 'tradeNo', 'licenceAuthority', 'industry', 'employeeCount', 'tier'] as const).map((field) => (
                  <div key={field}>
                    <label className="block text-[13px] font-medium mb-2">{t(`form.${field}`)}</label>
                    <input
                      type="text"
                      className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40"
                    />
                  </div>
                ))}
              </div>

              <div className="border-t border-black/8 pt-6 space-y-4">
                <h3 className="text-[18px] font-medium">Contact Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(['contactName', 'contactTitle', 'email', 'phone'] as const).map((field) => (
                    <div key={field}>
                      <label className="block text-[13px] font-medium mb-2">{t(`form.${field}`)}</label>
                      <input
                        type="text"
                        className="w-full border border-black/15 rounded-lg px-4 py-3 text-[15px] focus:outline-none focus:border-black/40"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/8 pt-6 space-y-4">
                <h3 className="text-[18px] font-medium">{t('form.documents')}</h3>
                {(['tradeLicence', 'emiratesId', 'establishmentCard'] as const).map((field) => (
                  <div key={field} className="border border-dashed border-black/20 rounded-lg p-4 flex items-center gap-3">
                    <div className="w-8 h-8 border border-black/15 rounded flex items-center justify-center text-black/30">
                      +
                    </div>
                    <span className="text-[14px] text-black/50">{t(`form.${field}`)}</span>
                  </div>
                ))}
              </div>

              <p className="text-[12px] text-black/35 leading-relaxed">{t('form.note')}</p>

              <Button variant="brand" size="lg" type="submit">
                {t('form.submit')}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="sticky top-24 space-y-6">
            <div className="border border-black/8 rounded-lg p-6">
              <h3 className="text-[18px] font-medium mb-6">{t('sidebar.title')}</h3>
              <div className="space-y-4">
                {([0, 1, 2] as const).map((i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-brand-blue/15 flex items-center justify-center text-[11px] text-brand-blue shrink-0 mt-0.5">
                      {i + 1}
                    </div>
                    <p className="text-[14px] text-black/55">{t(`sidebar.s${i}`)}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-black/8 rounded-lg p-6">
              <h3 className="text-[16px] font-medium mb-2">{t('sidebar.helpTitle')}</h3>
              <p className="text-[14px] text-black/55 leading-relaxed mb-4">{t('sidebar.helpBody')}</p>
              <Button variant="outline-dark" size="sm" href="/contact">
                {t('sidebar.helpCta')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
