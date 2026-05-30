import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Button from '@/components/Button';
import InfoPill from '@/components/InfoPill';
import IconArrow from '@/components/IconArrow';
import TextLink from '@/components/TextLink';
import MotionBeam from '@/components/primitives/MotionBeam';
import ScrollCarousel from '@/components/primitives/ScrollCarousel';
import SectionHeader from '@/components/SectionHeader';
import StatsBar from '@/components/blocks/StatsBar';
import LeadershipGrid from '@/components/blocks/LeadershipGrid';
import OfferingsTab from '@/components/blocks/OfferingsTab';
import VisionMissionTab from '@/components/blocks/VisionMissionTab';
import KeyStrengthsTab from '@/components/blocks/KeyStrengthsTab';
import LatestNewsEventsSection from '@/components/blocks/LatestNewsEventsSection';
import AsymmetricImageGrid from '@/components/blocks/AsymmetricImageGrid';

function CrosshairDot({ className = '' }: { className?: string }) {
  return (
    <span className={`absolute z-20 w-3 h-3 pointer-events-none ${className}`} aria-hidden>
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border-strong" />
      <span className="absolute inset-y-0 start-1/2 w-px -translate-x-1/2 bg-border-strong" />
    </span>
  );
}

export default async function ArbitrateADPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'arbitratead' });
  const isRTL = locale === 'ar';

  // Mask out the 40px star gap so the animated beam never crosses the star's transparent areas.
  // In LTR the star sits at 85% from the left; in RTL logical `end-[15%]` flips to 15% from the left.
  const starEdgeFromLeft = isRTL ? '15%' : '85%';
  const maskBeamH = `linear-gradient(to right, black calc(${starEdgeFromLeft} - 20px), transparent calc(${starEdgeFromLeft} - 20px), transparent calc(${starEdgeFromLeft} + 20px), black calc(${starEdgeFromLeft} + 20px))`;
  // Vertical container spans the full hero height; star centre is always at 50% of that height.
  const maskBeamV = 'linear-gradient(to bottom, black calc(50% - 20px), transparent calc(50% - 20px), transparent calc(50% + 20px), black calc(50% + 20px))';

  return (
    <>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
        <Image
          src="/images/arbitratead-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-center"
          aria-hidden="true"
        />

        {/* ── Crosshair motif ── */}
        <div
          className="absolute inset-x-0 top-1/2 h-0.5 z-20 pointer-events-none overflow-hidden"
          style={{ maskImage: maskBeamH, WebkitMaskImage: maskBeamH }}
        >
          <MotionBeam axis="x" from={-200} to="calc(100vw + 200px)" className="top-0 h-full w-[180px] bg-beam-h" />
        </div>
        <div className="absolute top-1/2 start-0 h-0.5 z-20 pointer-events-none bg-white/15" style={{ insetInlineEnd: 'calc(15% + 20px)' }} />
        <div className="absolute top-1/2 end-0 h-0.5 z-20 pointer-events-none bg-white/15" style={{ insetInlineStart: 'calc(85% + 20px)' }} />

        <div
          className="absolute inset-y-0 end-[15%] w-0.5 z-20 pointer-events-none overflow-hidden"
          style={{ maskImage: maskBeamV, WebkitMaskImage: maskBeamV }}
        >
          <MotionBeam axis="y" from={-200} to="calc(100vh + 200px)" className="start-0 w-full h-[180px] bg-beam-v" />
        </div>
        <div className="absolute end-[15%] top-0 w-0.5 z-20 pointer-events-none bg-white/15" style={{ insetBlockEnd: 'calc(50% + 20px)' }} />
        <div className="absolute end-[15%] bottom-0 w-0.5 z-20 pointer-events-none bg-white/15" style={{ insetBlockStart: 'calc(50% + 20px)' }} />

        {/* Star at intersection — tips align exactly with line endpoints */}
        <div
          className="absolute z-21 pointer-events-none"
          style={{ insetBlockStart: 'calc(50% - 20px)', insetInlineEnd: 'calc(15% - 20px)' }}
          aria-hidden="true"
        >
          <Image src="/svg/arbAD-star-motif.svg" alt="" width={40} height={40} aria-hidden="true" />
        </div>

        {/* Glassmorphic card */}
        <div className="relative z-20 page-x py-24">
          <div className="flex flex-col justify-between backdrop-blur-heavy bg-glass-35 rounded-card p-8 w-full max-w-md min-h-[560px] shrink-0">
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
              <Button variant="outline-dark" size="lg" className="w-full">
                {t('hero.visitCta')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="relative page-x section-y-lg">
        {/* Decorative L-border with scanning lines */}
        <div className="absolute z-10 pointer-events-none start-[85%] end-0 top-0 h-[230px] border border-divider/60 border-t-0 border-e-0 rounded-es-feature overflow-hidden">
          <MotionBeam axis="y" from={-75} to={250} duration={5} className="start-[-1px] top-0 w-0.5 h-[75px] bg-beam-v" />
          <MotionBeam axis="x" from={-75} to={300} duration={5} className="bottom-[-1px] start-0 w-[75px] h-0.5 bg-beam-h" />
        </div>

        <SectionHeader
          eyebrow={t('about.eyebrow')}
          title={t('about.title')}
          align="center"
          size="xl"
          className="max-w-[620px] mx-auto mb-16"
        />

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
                <InfoPill key={i}>
                  {t(`about.tag${i}`)}
                </InfoPill>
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
              <Button variant="outline-dark" size="md" href="https://arbitratead.ae" target="_blank" rel="noopener noreferrer">
                {t('about.visitCta')}
              </Button>
              <TextLink href="https://arbitratead.ae/register" size="md" target="_blank" rel="noopener noreferrer">
                {t('about.registerCta')}
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      <VisionMissionTab />
      <OfferingsTab />

      {/* ── PROCESS STEPS ── */}
      <section className="relative page-x section-y-md overflow-hidden">
        <SectionHeader
          eyebrow={t('process.eyebrow')}
          title={t('process.title')}
          size="xl"
          titleClassName="max-w-[520px]"
          className="mb-16"
        />

        <ScrollCarousel>
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="shrink-0 snap-start carousel-item-process flex flex-col">
              <p className="text-display-jumbo font-light text-scrim-10 leading-none mb-5">
                {String(i + 1).padStart(2, '0')}
              </p>

              <div className="flex items-center gap-3 mb-6">
                <div className="shrink-0 rounded-full w-1.5 h-1.5 bg-foreground" />
                <div className="flex-1 h-px bg-border-strong" />
              </div>

              <Image
                src={`/images/arbitratead-process-0${i + 1}.png`}
                alt=""
                width={440}
                height={260}
                className="w-full rounded-card object-cover mb-6 h-card-lg"
              />

              <h3 className="text-heading-1 font-medium mb-4">{t(`process.step${i}Title`)}</h3>
              <p className="text-body-md text-foreground-muted">{t(`process.step${i}Body`)}</p>
            </div>
          ))}
        </ScrollCarousel>
      </section>

      <KeyStrengthsTab />

      {/* ── STATS ── */}
      <StatsBar
        layout="editorial"
        ariaLabel={t('stats.sectionLabel')}
        stats={[
          { label: t('stats.stat0Label'), value: t('stats.stat0Value'), desc: t('stats.stat0Desc') },
          { label: t('stats.stat1Label'), value: t('stats.stat1Value'), desc: t('stats.stat1Desc') },
          { label: t('stats.stat2Label'), value: t('stats.stat2Value'), desc: t('stats.stat2Desc') },
          { label: t('stats.stat3Label'), value: t('stats.stat3Value'), desc: t('stats.stat3Desc') },
        ]}
      />

      {/* ── LEADERSHIP ── */}
      <div className="bg-scrim-5">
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
              { id: '0', name: t('leadership.member0Name'), role: t('leadership.member0Role'), href: '#', imageSrc: '/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png' },
              { id: '1', name: t('leadership.member1Name'), role: t('leadership.member1Role'), href: '#', imageSrc: '/images/arbitrateAD/leadership/leadership-ali-saeed-al-dhaheri-35bc12.png' },
              { id: '2', name: t('leadership.member2Name'), role: t('leadership.member2Role'), href: '#', imageSrc: '/images/arbitrateAD/leadership/leadership-shamis-ali-al-dhaheri-35bc12.png' },
            ],
          }]}
          ctaLabel={t('leadership.viewProfile')}
        />
      </div>

      <LatestNewsEventsSection
        eyebrow={t('events.eyebrow')}
        title={t('events.title')}
        items={([
          { index: 0, img: '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png' },
          { index: 1, img: '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png' },
          { index: 2, img: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png' },
          { index: 3, img: '/images/arbitrateAD/events/event-business-connect-london-118928.png' },
          { index: 4, img: '/images/arbitrateAD/events/event-global-trade-summit-5dd39b.png' },
          { index: 5, img: '/images/arbitrateAD/events/event-abudhabi-business-week-5dd39b.png' },
          { index: 6, img: '/images/arbitrateAD/events/event-chamber-hq-workshop-2028e5.png' },
          { index: 7, img: '/images/arbitrateAD/events/event-business-connect-london-118928.png' },
        ] as const).map(({ index: i, img }) => ({
          type: t(`events.event${i}Type`),
          title: t(`events.event${i}Title`),
          date: t(`events.event${i}Date`),
          location: t(`events.event${i}Location`),
          href: `/${locale}/events`,
          imageSrc: img,
        }))}
      />

      {/* ── ROLE IN ECOSYSTEM ── */}
      <section className="relative overflow-hidden min-h-[640px]">
        <Image
          src="/images/arbitrateAD/ab-role-bg.png"
          alt=""
          fill
          className="object-cover object-center"
          aria-hidden="true"
        />

        <div className="relative z-10 page-x flex min-h-[640px]">
          <div className="bg-glass-35 backdrop-blur-overlay self-stretch shrink-0 flex flex-col justify-center p-8">
            <div className="max-w-sm">
              <p className="text-body-md font-light text-foreground-muted mb-4">
                {t('ecosystem.eyebrow')}
              </p>
              <h2 className="text-display-3 font-bold text-foreground mb-6">{t('ecosystem.title')}</h2>
              <p className="text-body-sm text-foreground mb-4">{t('ecosystem.body1')}</p>
              <p className="text-body-sm text-foreground mb-8">{t('ecosystem.body2')}</p>
              <Button variant="outline-dark" size="sm" className="w-fit" href={`/${locale}/affiliates-hub`}>
                {t('ecosystem.networkCta')}
                <IconArrow direction="end" size={12} />
              </Button>
            </div>
          </div>
          <div className="flex-1" />
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="page-x section-y-lg">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <AsymmetricImageGrid
            images={[
              '/images/arbitratead-about-left.png',
              '/images/arbitrateAD/arbitrate-about-2.png',
              '/images/arbitratead-process-01.png',
            ]}
          />

          <div className="flex flex-col gap-8">
            <SectionHeader
              eyebrow={t('ctaBanner.eyebrow')}
              title={t('ctaBanner.title')}
              body={t('ctaBanner.description')}
              size="xl"
            />
            <div className="flex items-center gap-4 flex-wrap">
              <Button
                variant="outline-dark"
                size="sm"
                href="https://arbitratead.ae"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('ctaBanner.visitCta')}
              </Button>
              <TextLink href={`/${locale}/affiliates-hub`} size="sm" direction="end">
                {t('ctaBanner.backCta')}
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* ── OTHER AFFILIATES STRIP ── */}
      {/*
        Desktop grid: 6 cols × 3 rows
          cols: [spacer-L] [item×4] [spacer-R]
          rows: [96px top] [160px content] [96px bottom]
        Tablet (sm): 4 cols, no spacers — all 4 items in one row
        Mobile: 2 cols, no spacers
      */}
      <section className="page-x section-y-md">
        <div className="mb-10">
          <p className="text-body-sm text-foreground-subtle mb-2">{t('otherAffiliates.eyebrow')}</p>
          <h2 className="text-display-2 text-foreground">{t('otherAffiliates.title')}</h2>
        </div>

        <div className="relative overflow-hidden grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 lg:grid-rows-[96px_160px_96px]">

          {/* Gradient mask — lines dissolve into the spacer rows */}
          <div className="absolute inset-x-0 top-0 h-24 pointer-events-none z-30 hidden lg:block bg-gradient-to-b from-surface to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none z-30 hidden lg:block bg-gradient-to-t from-surface to-transparent" />

          {/* Beams on both row-divider lines */}
          <div className="absolute inset-x-0 h-0.5 overflow-hidden pointer-events-none z-10 hidden lg:block" style={{ top: 96 }}>
            <MotionBeam axis="x" from={-80} to="calc(100% + 80px)" duration={5} className="top-0 start-0 w-24 h-0.5 bg-beam-h" style={{ boxShadow: 'var(--shadow-brand-glow)' }} />
          </div>
          <div className="absolute inset-x-0 h-0.5 overflow-hidden pointer-events-none z-10 hidden lg:block" style={{ top: 256 }}>
            <MotionBeam axis="x" from={-80} to="calc(100% + 80px)" duration={5} delay={2.5} className="top-0 start-0 w-24 h-0.5 bg-beam-h" style={{ boxShadow: 'var(--shadow-brand-glow)' }} />
          </div>

          {/* ── Top spacer row (6 cells, desktop only) ── */}
          {([0, 1, 2, 3, 4, 5] as const).map((i) => (
            <div key={`top-${i}`} className={`relative hidden lg:block border-b border-divider${i < 5 ? ' border-e' : ''}`}>
              <CrosshairDot className="top-0 start-0 -translate-x-1/2 -translate-y-1/2" />
              <CrosshairDot className="top-0 end-0 translate-x-1/2 -translate-y-1/2" />
              <CrosshairDot className="bottom-0 start-0 -translate-x-1/2 translate-y-1/2" />
              <CrosshairDot className="bottom-0 end-0 translate-x-1/2 translate-y-1/2" />
            </div>
          ))}

          {/* ── Content row: [L-spacer] [4 items] [R-spacer] ── */}
          <div className="relative hidden lg:block border-e border-b border-divider">
            <CrosshairDot className="top-0 start-0 -translate-x-1/2 -translate-y-1/2" />
            <CrosshairDot className="top-0 end-0 translate-x-1/2 -translate-y-1/2" />
            <CrosshairDot className="bottom-0 start-0 -translate-x-1/2 translate-y-1/2" />
            <CrosshairDot className="bottom-0 end-0 translate-x-1/2 translate-y-1/2" />
          </div>

          {(([
            ['skea',        `/${locale}/network/skea`,             null,          0, 'border-e border-b sm:border-b-0 lg:border-b'],
            ['efa',         `/${locale}/network/efa`,              'efa',         1, 'sm:border-e border-b sm:border-b-0 lg:border-b'],
            ['adsm',        `/${locale}/network/adsm-uae-academy`, 'adsm',        2, 'border-e lg:border-b'],
            ['uae-academy', `/${locale}/network/adsm-uae-academy`, 'uae-academy', 3, 'lg:border-e lg:border-b'],
          ]) as [string, string, string | null, number, string][]).map(([key, href, logoKey, idx, borderCls]) => (
            <Link key={key} href={href}
              className={`relative flex items-center justify-center min-h-[120px] lg:h-full border-divider hover:bg-scrim-5 transition-colors group ${borderCls}`}>
              <CrosshairDot className="top-0 start-0 -translate-x-1/2 -translate-y-1/2" />
              <CrosshairDot className="top-0 end-0 translate-x-1/2 -translate-y-1/2" />
              <CrosshairDot className="bottom-0 start-0 -translate-x-1/2 translate-y-1/2" />
              <CrosshairDot className="bottom-0 end-0 translate-x-1/2 translate-y-1/2" />
              {logoKey === 'efa' ? (
                <Image src="/images/affiliates/emirates-franchise.png" alt={t(`otherAffiliates.item${idx}Name`)} width={196} height={78} className="h-10 w-auto object-contain" />
              ) : logoKey === 'adsm' ? (
                <Image src="/images/affiliates/adsm.png" alt={t('otherAffiliates.adsmName')} width={271} height={78} className="h-10 w-auto object-contain" />
              ) : logoKey === 'uae-academy' ? (
                <Image src="/images/affiliates/uae-academy.png" alt={t('otherAffiliates.uaeAcademyName')} width={219} height={68} className="h-10 w-auto object-contain" />
              ) : (
                <div className="text-center px-5">
                  <p className="text-body-sm font-semibold text-foreground group-hover:text-brand transition-colors">{t(`otherAffiliates.item${idx}Name`)}</p>
                  <p className="text-badge text-foreground-subtle mt-1">{t(`otherAffiliates.item${idx}Desc`)}</p>
                </div>
              )}
            </Link>
          ))}

          <div className="relative hidden lg:block border-b border-divider">
            <CrosshairDot className="top-0 start-0 -translate-x-1/2 -translate-y-1/2" />
            <CrosshairDot className="top-0 end-0 translate-x-1/2 -translate-y-1/2" />
            <CrosshairDot className="bottom-0 start-0 -translate-x-1/2 translate-y-1/2" />
            <CrosshairDot className="bottom-0 end-0 translate-x-1/2 translate-y-1/2" />
          </div>

          {/* ── Bottom spacer row (6 cells, desktop only) ── */}
          {([0, 1, 2, 3, 4, 5] as const).map((i) => (
            <div key={`bot-${i}`} className={`relative hidden lg:block${i < 5 ? ' border-e border-divider' : ''}`}>
              <CrosshairDot className="top-0 start-0 -translate-x-1/2 -translate-y-1/2" />
              <CrosshairDot className="top-0 end-0 translate-x-1/2 -translate-y-1/2" />
              <CrosshairDot className="bottom-0 start-0 -translate-x-1/2 translate-y-1/2" />
              <CrosshairDot className="bottom-0 end-0 translate-x-1/2 translate-y-1/2" />
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
}
