import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OfferingsTab from '@/components/OfferingsTab';
import VisionMissionTab from '@/components/VisionMissionTab';
import KeyStrengthsTab from '@/components/KeyStrengthsTab';
import EventsCarousel from '@/components/EventsCarousel';

export default async function ArbitrateADPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'arbitratead' });

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen pb-40 flex items-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitratead-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Horizontal crosshair scan line */}
        <div className="absolute inset-x-0 top-1/2 h-0.5 z-20 pointer-events-none overflow-hidden bg-surface/15">
          <div
            className="absolute top-0 h-full w-[180px] animate-scan-h"
            style={{
              background:
                'linear-gradient(to right, transparent, var(--color-brand) 50%, transparent)',
              boxShadow: 'var(--shadow-brand-glow)',
            }}
          />
        </div>

        {/* Vertical crosshair scan line */}
        <div className="absolute inset-y-0 end-[15%] w-0.5 z-20 pointer-events-none overflow-hidden bg-surface/15">
          <div
            className="absolute start-0 w-full h-[180px] animate-scan-v"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--color-brand) 50%, transparent)',
              boxShadow: 'var(--shadow-brand-glow)',
            }}
          />
        </div>

        {/* Glassmorphic card */}
        <div className="relative z-20 page-x">
          <div
            className="flex flex-col justify-between border border-surface/40 backdrop-blur-heavy bg-glass-72 rounded-card p-8 w-[450px] h-[559px]"
          >
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/svg/arbAD-logo.svg" alt="arbitrateAD" className="h-40 w-auto" />
            </div>

            <div className="flex flex-col gap-6">
              <p className="type-body-light">{t('hero.eyebrow')}</p>
              <h1 className="type-heading-md">{t('hero.title')}</h1>
              <button className="text-body-lg w-50 h-15 rounded-btn border border-foreground/20 hover:bg-scrim-5 transition-colors">
                {t('hero.visitCta')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="relative page-x flex flex-col justify-center min-h-screen">
        {/* Decorative L-border with scanning lines */}
        <div
          className="absolute z-10 pointer-events-none start-[85%] top-0 h-[230px] w-[70px] border-2 border-divider"
          style={{
            borderTop: 'none',
            borderInlineEnd: 'none',
            // CSS logical property: bottom-left in LTR, bottom-right in RTL.
            ['borderEndStartRadius' as never]: '25px',
          }}
        >
          <div
            className="absolute start-[-1px] top-0 w-0.5 h-[75px] animate-scan-left"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--color-brand) 50%, transparent)',
            }}
          />
          <div
            className="absolute bottom-[-1px] start-0 w-[75px] h-0.5 animate-scan-bottom"
            style={{
              background:
                'linear-gradient(to right, transparent, var(--color-brand) 50%, transparent)',
            }}
          />
        </div>

        <div className="text-center max-w-[620px] mx-auto mb-14">
          <p className="type-body-light">{t('about.eyebrow')}</p>
          <h2 className="type-heading-md">{t('about.title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/arbitrateAD/arbitrate-about-1.png"
              alt=""
              className="w-full h-[340px] object-cover rounded-card"
            />
            <p className="type-body-light">{t('about.body1')}</p>
            <div className="flex flex-wrap gap-2">
              {([0, 1, 2] as const).map((i) => (
                <span
                  key={i}
                  className="border border-border-strong rounded-pill px-4 py-1.5 text-ui-md text-foreground-muted font-medium"
                >
                  {t(`about.tag${i}`)}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/arbitrateAD/arbitrate-about-2.png"
              alt=""
              className="w-full h-[562px] object-cover rounded-card"
            />
            <p className="type-body-light">{t('about.body2')}</p>
            <div className="flex gap-4 items-center flex-wrap">
              <button className="border border-foreground/20 text-foreground text-body-md px-6 py-2.5 rounded-btn hover:bg-scrim-5 transition-colors">
                {t('about.visitCta')}
              </button>
              <a
                href="https://arbitratead.ae"
                className="text-body-sm text-foreground-subtle hover:text-foreground transition-colors"
              >
                {t('about.registerCta')}
              </a>
            </div>
          </div>
        </div>
      </section>

      <VisionMissionTab />
      <OfferingsTab />

      {/* ── PROCESS STEPS ── */}
      <section className="relative page-x section-y-md border-b border-divider">
        <div className="mb-16">
          <p className="text-body-sm uppercase tracking-[.14em] text-foreground-subtle mb-3">
            {t('process.eyebrow')}
          </p>
          <h2 className="text-display-1 max-w-[520px]">{t('process.title')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="flex flex-col">
              <p className="font-bold leading-none mb-5 text-[56px] text-scrim-10">
                {String(i + 1).padStart(2, '0')}
              </p>

              <div className="flex items-center gap-3 mb-6">
                <div className="shrink-0 rounded-full w-1.5 h-1.5 bg-brand" />
                <div className="flex-1 h-px bg-border-strong" />
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/arbitratead-process-0${i + 1}.png`}
                alt=""
                className="w-full rounded-card object-cover mb-6 h-[200px]"
              />

              <h4 className="text-heading-1 font-bold mb-2">{t(`process.step${i}Title`)}</h4>
              <p className="text-body-md text-foreground-muted">{t(`process.step${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      <KeyStrengthsTab />

      {/* ── STATS ── */}
      <section className="page-x border-b border-divider">
        {([0, 1, 2, 3] as const).map((i) => (
          <div key={i} className="flex items-center border-t border-divider py-8 gap-8">
            <p className="text-body-sm text-foreground-subtle shrink-0 w-[28%]">
              {t(`stats.stat${i}Label`)}
            </p>
            <div className="flex-1">
              <p
                className="font-light leading-none mb-1.5 text-foreground"
                style={{ fontSize: 'clamp(32px, 4vw, 52px)' }}
              >
                {t(`stats.stat${i}Value`)}
              </p>
              <p className="text-body-sm text-foreground-subtle">{t(`stats.stat${i}Desc`)}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ── LEADERSHIP ── */}
      <section className="page-x section-y-md border-b border-divider">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-14 items-start">
          <h2 className="text-display-1 text-foreground">{t('leadership.title')}</h2>
          <div>
            <p className="text-body-md text-foreground-muted pt-1">{t('leadership.description')}</p>

            <div className="flex items-center gap-6 my-10">
              <span className="text-body-sm text-foreground shrink-0">{t('leadership.eyebrow')}</span>
              <div className="flex-1 h-px bg-border-strong" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {([0, 1, 2] as const).map((i) => {
                const imgs = [
                  '/images/arbitratead-process-01.png',
                  '/images/arbitrateAD/arbitrate-about-1.png',
                  '/images/arbitrateAD/arbitrate-about-2.png',
                ];
                return (
                  <div key={i} className="group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imgs[i]}
                      alt=""
                      className="w-full rounded-card object-cover object-top mb-4 h-[240px]"
                    />
                    <h4 className="text-heading-1 font-bold mb-0.5">{t(`leadership.member${i}Name`)}</h4>
                    <p className="text-body-sm text-foreground-subtle mb-4">{t(`leadership.member${i}Role`)}</p>
                    <a
                      href="#"
                      className="text-body-sm text-foreground-subtle hover:text-foreground transition-colors"
                    >
                      {t('leadership.viewProfile')}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <EventsCarousel />

      {/* ── ROLE IN ECOSYSTEM ── */}
      <section className="relative flex items-center overflow-hidden border-b border-divider min-h-[480px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitrateAD/ab-role-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-y-0 start-0 bg-surface w-[36%]" />

        <div className="relative z-10 w-full py-16 page-x">
          <div className="max-w-[290px]">
            <p className="text-ui-sm uppercase tracking-[.18em] text-foreground-subtle mb-4">
              {t('ecosystem.eyebrow')}
            </p>
            <h3 className="text-display-3 font-bold text-foreground mb-5">{t('ecosystem.title')}</h3>
            <p className="text-body-sm font-light text-foreground-muted mb-2">{t('ecosystem.body1')}</p>
            <p className="text-body-sm font-light text-foreground-muted mb-7">{t('ecosystem.body2')}</p>
            <Link
              href={`/${locale}/affiliates-hub`}
              className="inline-block border border-foreground/20 text-foreground text-body-sm px-5 py-2.5 rounded-btn hover:bg-scrim-5 transition-colors"
            >
              {t('ecosystem.networkCta')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="page-x section-y-md border-b border-divider">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="flex gap-3 h-[380px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/arbitratead-about-left.png"
              alt=""
              className="rounded-card object-cover w-[52%] h-full"
            />
            <div className="flex flex-col gap-3 flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/arbitrateAD/arbitrate-about-2.png"
                alt=""
                className="w-full rounded-card object-cover flex-1 min-h-0"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/arbitratead-process-01.png"
                alt=""
                className="w-full rounded-card object-cover flex-1 min-h-0"
              />
            </div>
          </div>

          <div>
            <p className="text-ui-md uppercase tracking-[.16em] text-foreground-subtle mb-4">
              {t('ctaBanner.eyebrow')}
            </p>
            <h2 className="text-display-1 text-foreground mb-5">{t('ctaBanner.title')}</h2>
            <p className="text-body-sm text-foreground-muted mb-8">{t('ctaBanner.description')}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <button className="border border-foreground/20 text-foreground text-body-sm px-5 py-2.5 rounded-btn hover:bg-scrim-5 transition-colors">
                {t('ctaBanner.visitCta')}
              </button>
              <Link
                href={`/${locale}/affiliates-hub`}
                className="text-body-sm text-foreground-subtle hover:text-foreground transition-colors inline-flex items-center gap-1.5"
              >
                {t('ctaBanner.backCta')}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── OTHER AFFILIATES STRIP ── */}
      <section className="page-x section-y-md border-b border-divider">
        <div className="mb-10">
          <p className="text-body-sm text-foreground-subtle mb-2">{t('otherAffiliates.eyebrow')}</p>
          <h2 className="text-display-2 text-foreground">{t('otherAffiliates.title')}</h2>
        </div>

        <div className="relative border border-divider">
          {/* Edge scanners — tokens for color + animation */}
          <div className="absolute -top-px inset-x-0 h-0.5 overflow-hidden pointer-events-none z-10">
            <div
              className="absolute top-0 start-0 w-20 h-0.5 animate-scan-h"
              style={{
                background:
                  'linear-gradient(to right, transparent, var(--color-brand) 50%, transparent)',
                boxShadow: 'var(--shadow-brand-glow)',
              }}
            />
          </div>
          <div className="absolute -bottom-px inset-x-0 h-0.5 overflow-hidden pointer-events-none z-10">
            <div
              className="absolute top-0 start-0 w-20 h-0.5 animate-scan-h"
              style={{
                background:
                  'linear-gradient(to right, transparent, var(--color-brand) 50%, transparent)',
                boxShadow: 'var(--shadow-brand-glow)',
                animationDelay: '1.75s',
              }}
            />
          </div>
          <div className="absolute -start-px inset-y-0 w-0.5 overflow-hidden pointer-events-none z-10">
            <div
              className="absolute start-0 top-0 w-0.5 h-20 animate-scan-v"
              style={{
                background:
                  'linear-gradient(to bottom, transparent, var(--color-brand) 50%, transparent)',
                boxShadow: 'var(--shadow-brand-glow)',
                animationDelay: '0.6s',
              }}
            />
          </div>
          <div className="absolute -end-px inset-y-0 w-0.5 overflow-hidden pointer-events-none z-10">
            <div
              className="absolute start-0 top-0 w-0.5 h-20 animate-scan-v"
              style={{
                background:
                  'linear-gradient(to bottom, transparent, var(--color-brand) 50%, transparent)',
                boxShadow: 'var(--shadow-brand-glow)',
                animationDelay: '1.6s',
              }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {(
              [
                ['skea', `/${locale}/network/skea`],
                ['adybc', `/${locale}/network/adybc`],
                ['adbwc', `/${locale}/network/adbwc`],
                ['efa', `/${locale}/network/efa`],
                ['adsm', `/${locale}/network/adsm`],
                ['adfbc', `/${locale}/network/adfbc`],
              ] as const
            ).map(([key, href], idx) => (
              <Link
                key={key}
                href={href}
                className="relative flex items-center justify-center h-36 border-e border-divider last:border-e-0 hover:bg-scrim-5 transition-colors group"
              >
                {(['top-start', 'top-end', 'bottom-start', 'bottom-end'] as const).map((pos) => (
                  <span
                    key={pos}
                    className={`absolute z-20 w-1.5 h-1.5 rounded-full bg-surface border border-border-strong ${
                      pos === 'top-start' ? 'top-0 start-0 -translate-x-1/2 -translate-y-1/2' :
                      pos === 'top-end' ? 'top-0 end-0 translate-x-1/2 -translate-y-1/2' :
                      pos === 'bottom-start' ? 'bottom-0 start-0 -translate-x-1/2 translate-y-1/2' :
                      'bottom-0 end-0 translate-x-1/2 translate-y-1/2'
                    }`}
                    aria-hidden="true"
                  />
                ))}

                <div className="text-center px-5">
                  <p className="text-body-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                    {t(`otherAffiliates.item${idx}Name`)}
                  </p>
                  <p className="text-badge text-foreground-subtle mt-1">
                    {t(`otherAffiliates.item${idx}Desc`)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
