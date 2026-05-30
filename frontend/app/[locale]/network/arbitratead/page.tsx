import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import Breadcrumb from '@/components/Breadcrumb';
import Badge from '@/components/Badge';
import IconArrow from '@/components/IconArrow';
import StatsBar from '@/components/StatsBar';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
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
      <section className="relative min-h-screen pb-40 flex flex-col justify-between">
        <Image
          src="/images/arbitratead-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          aria-hidden="true"
        />

        {/* Horizontal crosshair scan line */}
        <div className="absolute inset-x-0 top-1/2 h-0.5 z-20 pointer-events-none overflow-hidden bg-white/15">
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
        <div className="absolute inset-y-0 end-[15%] w-0.5 z-20 pointer-events-none overflow-hidden bg-white/15">
          <div
            className="absolute start-0 w-full h-[180px] animate-scan-v"
            style={{
              background:
                'linear-gradient(to bottom, transparent, var(--color-brand) 50%, transparent)',
              boxShadow: 'var(--shadow-brand-glow)',
            }}
          />
        </div>

        {/* Breadcrumb — top of hero */}
        <div className="relative z-20 page-x pt-8">
          <Breadcrumb
            light
            items={[
              { label: t('breadcrumb.home'), href: `/${locale}` },
              { label: t('breadcrumb.network'), href: `/${locale}/affiliates-hub` },
              { label: t('breadcrumb.current') },
            ]}
          />
        </div>

        {/* Glassmorphic card */}
        <div className="relative z-20 page-x">
          <div className="flex flex-col justify-between border border-white/40 backdrop-blur-heavy bg-glass-72 rounded-card p-8 w-full max-w-[450px] h-[559px]">
            <div>
              <Image
                src="/svg/arbAD-logo.svg"
                alt="arbitrateAD"
                width={160}
                height={160}
                className="h-40 w-auto"
              />
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-body-lg font-light text-foreground-muted">{t('hero.eyebrow')}</p>
              <h1 className="text-display-0">{t('hero.title')}</h1>
              <Button variant="outline-light" size="lg">
                {t('hero.visitCta')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="relative page-x section-y-lg">
        {/* Decorative L-border with scanning lines */}
        <div
          className="absolute z-10 pointer-events-none start-[85%] top-0 h-[230px] w-[70px] border border-divider/60"
          style={{
            borderTop: 'none',
            borderInlineEnd: 'none',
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

        <div className="text-center max-w-[620px] mx-auto mb-16">
          <p className="text-body-sm uppercase tracking-[.14em] text-foreground-subtle mb-3">
            {t('about.eyebrow')}
          </p>
          <h2 className="text-display-0">{t('about.title')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <div className="flex flex-col gap-6">
            <Image
              src="/images/arbitrateAD/arbitrate-about-1.png"
              alt=""
              width={800}
              height={340}
              className="w-full h-[340px] object-cover rounded-card"
            />
            <p className="text-body-lg font-light text-foreground-muted">{t('about.body1')}</p>
            <div className="flex flex-wrap gap-2">
              {([0, 1, 2] as const).map((i) => (
                <Badge key={i} variant="default" className="rounded-pill">
                  {t(`about.tag${i}`)}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Image
              src="/images/arbitrateAD/arbitrate-about-2.png"
              alt=""
              width={800}
              height={562}
              className="w-full h-[562px] object-cover rounded-card"
            />
            <p className="text-body-lg font-light text-foreground-muted">{t('about.body2')}</p>
            <div className="flex gap-4 items-center flex-wrap">
              <Button variant="outline-dark" size="sm">
                {t('about.visitCta')}
              </Button>
              <a
                href="https://arbitratead.ae"
                rel="noopener noreferrer"
                className="text-body-sm text-foreground-subtle hover:text-foreground transition-colors inline-flex items-center gap-1.5"
              >
                {t('about.registerCta')}
                <IconArrow direction="end" size={12} />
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
          <h2 className="text-display-0 max-w-[520px]">{t('process.title')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="flex flex-col">
              <p className="text-display-jumbo text-scrim-10 leading-none mb-5">
                {String(i + 1).padStart(2, '0')}
              </p>

              <div className="flex items-center gap-3 mb-6">
                <div className="shrink-0 rounded-full w-1.5 h-1.5 bg-brand" />
                <div className="flex-1 h-px bg-border-strong" />
              </div>

              <Image
                src={`/images/arbitratead-process-0${i + 1}.png`}
                alt=""
                width={400}
                height={200}
                className="w-full rounded-card object-cover mb-6 h-[200px]"
              />

              <h4 className="text-heading-1 font-bold mb-4">{t(`process.step${i}Title`)}</h4>
              <p className="text-body-md text-foreground-muted">{t(`process.step${i}Body`)}</p>
            </div>
          ))}
        </div>
      </section>

      <KeyStrengthsTab />

      {/* ── STATS ── */}
      <StatsBar
        variant="brand"
        stats={[
          { label: t('stats.stat0Label'), value: t('stats.stat0Value'), desc: t('stats.stat0Desc') },
          { label: t('stats.stat1Label'), value: t('stats.stat1Value'), desc: t('stats.stat1Desc') },
          { label: t('stats.stat2Label'), value: t('stats.stat2Value'), desc: t('stats.stat2Desc') },
          { label: t('stats.stat3Label'), value: t('stats.stat3Value'), desc: t('stats.stat3Desc') },
        ]}
      />

      {/* ── LEADERSHIP ── */}
      <div className="bg-scrim-5 border-b border-divider">
        <LeadershipGrid
          header={{
            eyebrow: t('leadership.eyebrow'),
            title: t('leadership.title'),
            body: t('leadership.description'),
          }}
          groups={[{
            id: 'team',
            label: 'Team',
            people: [
              { id: '0', name: t('leadership.member0Name'), role: t('leadership.member0Role'), href: '#' },
              { id: '1', name: t('leadership.member1Name'), role: t('leadership.member1Role'), href: '#' },
              { id: '2', name: t('leadership.member2Name'), role: t('leadership.member2Role'), href: '#' },
            ],
          }]}
          ctaLabel={t('leadership.viewProfile')}
        />
      </div>

      <EventsCarousel viewAllHref={`/${locale}/events`} />

      {/* ── ROLE IN ECOSYSTEM ── */}
      <section className="relative flex items-center overflow-hidden border-b border-divider min-h-[480px]">
        <Image
          src="/images/arbitrateAD/ab-role-bg.png"
          alt=""
          fill
          className="object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-y-0 start-0 bg-surface w-[36%]" />

        <div className="relative z-10 w-full py-16 page-x">
          <div className="max-w-sm">
            <p className="text-ui-sm uppercase tracking-[.18em] text-foreground-subtle mb-4">
              {t('ecosystem.eyebrow')}
            </p>
            <h3 className="text-display-3 font-bold text-foreground mb-5">{t('ecosystem.title')}</h3>
            <p className="text-body-sm font-light text-foreground-muted mb-2">{t('ecosystem.body1')}</p>
            <p className="text-body-sm font-light text-foreground-muted mb-8">{t('ecosystem.body2')}</p>
            <Button variant="outline-dark" size="sm" href={`/${locale}/affiliates-hub`}>
              {t('ecosystem.networkCta')}
              <IconArrow direction="end" size={12} className="ms-1.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="page-x section-y-lg border-b border-divider">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="flex gap-3 h-[380px]">
            <Image
              src="/images/arbitratead-about-left.png"
              alt=""
              width={600}
              height={380}
              className="rounded-card object-cover w-[52%] h-full"
            />
            <div className="flex flex-col gap-3 flex-1">
              <Image
                src="/images/arbitrateAD/arbitrate-about-2.png"
                alt=""
                width={300}
                height={190}
                className="w-full rounded-card object-cover flex-1 min-h-0"
              />
              <Image
                src="/images/arbitratead-process-01.png"
                alt=""
                width={300}
                height={190}
                className="w-full rounded-card object-cover flex-1 min-h-0"
              />
            </div>
          </div>

          <div>
            <p className="text-ui-md uppercase tracking-[.16em] text-foreground-subtle mb-4">
              {t('ctaBanner.eyebrow')}
            </p>
            <h2 className="text-display-0 text-foreground mb-5">{t('ctaBanner.title')}</h2>
            <p className="text-body-sm text-foreground-muted mb-8">{t('ctaBanner.description')}</p>
            <div className="flex items-center gap-3 flex-wrap">
              <Button variant="outline-dark" size="sm">
                {t('ctaBanner.visitCta')}
              </Button>
              <Link
                href={`/${locale}/affiliates-hub`}
                className="text-body-sm text-foreground-subtle hover:text-foreground transition-colors inline-flex items-center gap-1.5"
              >
                <IconArrow direction="start" size={12} />
                {t('ctaBanner.backCta')}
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
