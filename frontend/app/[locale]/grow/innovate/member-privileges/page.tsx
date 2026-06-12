import { getTranslations } from 'next-intl/server';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/blocks/PageHero';
import SectionHeader from '@/components/SectionHeader';
import Button from '@/components/Button';

export default async function MemberPrivilegesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'memberPrivileges' });

  return (
    <>
      <Navbar />
      <PageHero
        eyebrow={t('hero.eyebrow')}
        title={t('hero.title')}
        body={t('hero.body')}
        size="md"
        imageLabel="Member Privileges"
      />

      <div className="relative z-[20] bg-surface">

        {/* Programme intro */}
        <section className="page-x section-y-md">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow={t('intro.eyebrow')}
                title={t('intro.title')}
                body={t('intro.body')}
                className="mb-12"
              />
              <Button variant="outline-dark" size="sm" href="/membership">
                {t('intro.browseCta')}
              </Button>
            </div>
            <div className="h-[280px] lg:h-[440px] img-ph rounded-card" />
          </div>
        </section>

        {/* Partner offers catalogue — category preview */}
        <section className="page-x section-y-md bg-scrim-3">
          <SectionHeader
            eyebrow={t('catalogue.eyebrow')}
            title={t('catalogue.title')}
            className="mb-12"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {([0, 1, 2, 3, 4] as const).map((i) => (
              <div key={i} className="bg-surface border border-divider rounded-card p-8 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-heading-1 font-medium">{t(`catalogue.cat${i}Label`)}</h3>
                  <span className="shrink-0 text-badge text-foreground-muted border border-divider rounded-full px-2 py-0.5">
                    {t('catalogue.badge')}
                  </span>
                </div>
                <p className="text-body-sm text-foreground-muted">{t(`catalogue.cat${i}Desc`)}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
            <p className="text-body-sm text-foreground-muted">{t('catalogue.placeholder')}</p>
            <Button variant="outline-dark" size="sm" href="/membership">
              {t('catalogue.cta')}
            </Button>
          </div>
        </section>

        {/* Accessing your benefits — 3 steps */}
        <section className="page-x section-y-md">
          <SectionHeader
            eyebrow={t('steps.eyebrow')}
            title={t('steps.title')}
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {([0, 1, 2] as const).map((i) => (
              <div key={i}>
                <div className="w-10 h-10 rounded-full border border-divider flex items-center justify-center text-body-sm text-foreground-muted mb-6">
                  {i + 1}
                </div>
                <h3 className="text-heading-1 font-medium mb-4">{t(`steps.s${i}Title`)}</h3>
                <p className="text-body-md text-foreground-muted">{t(`steps.s${i}Body`)}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Partner with us — audience: organisations, not members */}
        <section className="page-x section-y-md bg-scrim-3">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              {/* mb-8: body paragraphs follow immediately — tighter spacing intentional */}
              <SectionHeader
                eyebrow={t('partner.eyebrow')}
                title={t('partner.title')}
                className="mb-8"
              />
              <p className="text-body-md text-foreground-muted mb-6">{t('partner.body')}</p>
              <p className="text-body-md text-foreground-muted mb-8">{t('partner.body2')}</p>
              <Button variant="outline-dark" size="sm" href="/contact">
                {t('partner.cta')}
              </Button>
            </div>
            <div>
              <h3 className="text-body-md font-medium mb-6">{t('partner.deliversTitle')}</h3>
              <ul className="flex flex-col gap-4" aria-label={t('partner.deliversTitle')}>
                {([0, 1, 2, 3, 4] as const).map((i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-brand" />
                    <span className="text-body-md text-foreground-muted">{t(`partner.d${i}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
