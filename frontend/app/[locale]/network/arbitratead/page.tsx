import { getTranslations } from "next-intl/server";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OfferingsTab from "@/components/OfferingsTab";
import VisionMissionTab from "@/components/VisionMissionTab";
import KeyStrengthsTab from "@/components/KeyStrengthsTab";
import EventsCarousel from "@/components/EventsCarousel";

export default async function ArbitrateADPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "arbitratead" });

  return (
    <>
      <Navbar />

      {/* ── 01 BREADCRUMB ── */}
      {/* <div className="relative pt-28 pb-4 page-x border-b border-black/[0.08]">
        <nav className="flex items-center gap-2 text-[12px] text-black/40">
          <Link
            href={`/${locale}`}
            className="hover:text-black transition-colors"
          >
            {t('breadcrumb.home')}
          </Link>
          <span className="text-black/20">/</span>
          <Link
            href={`/${locale}/affiliates-hub`}
            className="hover:text-black transition-colors"
          >
            {t('breadcrumb.network')}
          </Link>
          <span className="text-black/20">/</span>
          <span className="text-black font-medium">{t('breadcrumb.current')}</span>
        </nav>
      </div> */}

      {/* ── 02 HERO ── */}
      <section className="relative min-h-screen pb-40.5 flex items-end overflow-hidden">
        {/* Background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitratead-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Crosshair — horizontal line at 50% vertical */}
        <div
          className="absolute inset-x-0 z-10 pointer-events-none overflow-hidden"
          style={{
            zIndex: "21",
            top: "50%",
            height: "2px",
            backgroundColor: "rgba(255,255,255,0.13)",
          }}
        >
          <div
            className="absolute top-0 h-full"
            style={{
              width: "180px",
              background:
                "linear-gradient(to right, transparent, #0082F0 50%, transparent)",
              boxShadow: "0 0 12px 3px rgba(0,130,240,0.55)",
              animation: "hero-scan-h 3.8s ease-in-out 0.6s infinite",
            }}
          />
        </div>

        {/* Crosshair — vertical line at ~24% horizontal */}
        <div
          className="absolute inset-y-0 z-10 pointer-events-none overflow-hidden"
          style={{
            right: "15%",
            width: "2px",
            backgroundColor: "rgba(255,255,255,0.13)",
          }}
        >
          <div
            className="absolute"
            style={{
              top: 0,
              left: 0,
              right: 0,
              height: "180px",
              background:
                "linear-gradient(to bottom, transparent, #0082F0 50%, transparent)",
              boxShadow: "0 0 12px 3px rgba(0,130,240,0.55)",
              animation: "hero-scan-v 3.8s ease-in-out 2.3s infinite",
            }}
          />
        </div>

        {/* Content card */}
        <div className="relative z-20 page-x">
          <div
            className="flex flex-col border border-white/40"
            style={{
              width: "450px",
              height: "559px",
              borderRadius: "8px",
              backgroundColor: "rgba(255,255,255,0.48)",
              backdropFilter: "blur(43px)",
              WebkitBackdropFilter: "blur(43px)",
              padding: "32px 28px",
              justifyContent: "space-between",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Logo */}
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/svg/arbAD-logo.svg"
                alt="arbitrateAD"
                className="h-39.5 w-auto"
              />
            </div>

            <div className="flex flex-col gap-6">
              <p className="type-body-light">{t("hero.eyebrow")}</p>
              <h1 className="type-heading-md">{t("hero.title")}</h1>

              <div className="">
                <button
                  className="text-body-light w-50 h-15 rounded-lg"
                  style={{
                    border: "1px solid rgba(0, 0, 0, 0.20)",
                  }}
                >
                  {t("hero.visitCta")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 ABOUT ── */}
      {/* Keyframes co-located so the dev-server CSS pipeline can't miss them */}
      <style>{`
        @keyframes about-scan-left {
          0%   { transform: translateY(-75px); }
          100% { transform: translateY(250px); }
        }
        @keyframes about-scan-bottom {
          0%   { transform: translateX(-75px); }
          100% { transform: translateX(300px); }
        }
      `}</style>
      <section className="relative page-x  flex flex-col justify-center min-h-screen">
        {/* Decorative L-shaped border — far right */}
        <div
          className="absolute z-10 pointer-events-none"
          style={{
            left: "85%",
            top: 0,
            height: "230px",
            width: "70px",
            border: "2px solid #f6f6f6",
            borderTop: "none",
            borderRight: "none",
            borderBottomLeftRadius: "25px",
          }}
        >
          {/* Scanner travelling down the left (vertical) border */}
          <div
            className="absolute"
            style={{
              left: "-1px",
              top: 0,
              width: "2px",
              height: "75px",
              background:
                "linear-gradient(to bottom, transparent, #0082F0 50%, transparent)",
              animationName: "about-scan-left",
              animationDuration: "2s",
              animationTimingFunction: "ease-in-out",
              animationDelay: "0.4s",
              animationIterationCount: "infinite",
            }}
          />
          {/* Scanner travelling along the bottom (horizontal) border */}
          <div
            className="absolute"
            style={{
              bottom: "-1px",
              left: 0,
              width: "75px",
              height: "2px",
              background:
                "linear-gradient(to right, transparent, #0082F0 50%, transparent)",
              animationName: "about-scan-bottom",
              animationDuration: "2s",
              animationTimingFunction: "ease-in-out",
              animationDelay: "2.5s",
              animationIterationCount: "infinite",
            }}
          />
        </div>

        {/* Centred header */}
        <div className="text-center max-w-155 mx-auto mb-14">
          <p className="type-body-light">{t("about.eyebrow")}</p>
          <h2 className="type-heading-md">{t("about.title")}</h2>
        </div>

        {/* Two-column content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left — port image + body1 + tags */}
          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/arbitrateAD/arbitrate-about-1.png"
              alt=""
              className="w-full h-85 object-cover rounded-lg"
            />
            <p className="type-body-light">{t("about.body1")}</p>
            <div className="flex flex-wrap gap-2">
              {([0, 1, 2] as const).map((i) => (
                <span
                  key={i}
                  className="border border-black/12 rounded-full px-4 py-1.5 text-[12px] text-black/50  font-medium"
                >
                  {t(`about.tag${i}`)}
                </span>
              ))}
            </div>
          </div>

          {/* Right — meeting image + body2 + CTAs */}
          <div className="flex flex-col gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/arbitrateAD/arbitrate-about-2.png"
              alt=""
              className="w-full h-140.5 object-cover rounded-lg"
            />
            <p className="type-body-light">{t("about.body2")}</p>
            <div className="flex gap-4 items-center flex-wrap">
              <button className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg hover:bg-black/[0.03] transition-colors">
                {t("about.visitCta")}
              </button>
              <a
                href="https://arbitratead.ae"
                className="text-[13px] text-black/40 hover:text-black transition-colors"
              >
                {t("about.registerCta")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 VISION & MISSION ── */}
      <VisionMissionTab />

      {/* ── 05 CORE OFFERINGS (client component with tabs) ── */}
      <OfferingsTab />

      {/* ── 06 PROCESS STEPS ── */}
      <section className="relative page-x py-24 border-b border-black/8">
        {/* Header */}
        <div className="mb-16">
          <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-3">
            {t("process.eyebrow")}
          </p>
          <h2 className="text-[42px] font-bold leading-tight max-w-130">
            {t("process.title")}
          </h2>
        </div>

        {/* 4-column step grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {([0, 1, 2, 3] as const).map((i) => (
            <div key={i} className="flex flex-col">
              {/* Step number — large, very light */}
              <p
                className="font-bold leading-none mb-5"
                style={{ fontSize: "56px", color: "rgba(0,0,0,0.08)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </p>

              {/* Dot + horizontal rule */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="shrink-0 rounded-full"
                  style={{
                    width: "6px",
                    height: "6px",
                    backgroundColor: "#0082F0",
                  }}
                />
                <div className="flex-1 h-px bg-black/15" />
              </div>

              {/* Step image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/arbitratead-process-0${i + 1}.png`}
                alt=""
                className="w-full rounded-lg object-cover mb-6"
                style={{ height: "200px" }}
              />

              {/* Step title */}
              <h4 className="text-[16px] font-bold leading-snug mb-2">
                {t(`process.step${i}Title`)}
              </h4>

              {/* Step body */}
              <p className="text-[14px] font-light text-black/55 leading-relaxed">
                {t(`process.step${i}Body`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 07 KEY STRENGTHS ── */}
      <KeyStrengthsTab />

      {/* ── 08 STATS BAR ── */}
      <section className="page-x border-b border-black/8">
        {([0, 1, 2, 3] as const).map((i) => (
          <div
            key={i}
            className="flex items-center border-t border-black/8 py-8 gap-8"
          >
            {/* Label */}
            <p
              className="text-[13px] text-black/40 shrink-0"
              style={{ width: "28%" }}
            >
              {t(`stats.stat${i}Label`)}
            </p>

            {/* Value + desc */}
            <div className="flex-1">
              <p
                className="font-light leading-none mb-1.5"
                style={{ fontSize: "clamp(32px, 4vw, 52px)", color: "#000" }}
              >
                {t(`stats.stat${i}Value`)}
              </p>
              <p className="text-[13px] text-black/40">
                {t(`stats.stat${i}Desc`)}
              </p>
            </div>
          </div>
        ))}
      </section>

      {/* ── 09 LEADERSHIP ── */}
      <section className="page-x py-20 border-b border-black/8">
        {/* Two-column header */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-14 items-start">
          <h2 className="text-[34px] font-bold leading-tight text-black">
            {t("leadership.title")}
          </h2>
          <div>
            <p className="text-[14px] text-black/55 leading-relaxed pt-1">
              {t("leadership.description")}
            </p>

            {/* "Leadership" divider label */}
            <div>
              <div className="flex items-center gap-6 mb-10">
                <span className="text-[13px] text-black shrink-0">
                  {t("leadership.eyebrow")}
                </span>
                <div className="flex-1 h-px bg-black/15" />
              </div>

              {/* 3-column member grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {([0, 1, 2] as const).map((i) => {
                  const imgs = [
                    "/images/arbitratead-process-01.png",
                    "/images/arbitrateAD/arbitrate-about-1.png",
                    "/images/arbitrateAD/arbitrate-about-2.png",
                  ];
                  return (
                    <div key={i} className="group">
                      {/* Portrait image */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgs[i]}
                        alt=""
                        className="w-full rounded-lg object-cover object-top mb-4"
                        style={{ height: "240px" }}
                      />
                      {/* Name */}
                      <h4 className="text-[16px] font-bold text-black leading-snug mb-0.5">
                        {t(`leadership.member${i}Name`)}
                      </h4>
                      {/* Role */}
                      <p className="text-[13px] text-black/45 mb-4">
                        {t(`leadership.member${i}Role`)}
                      </p>
                      {/* View Profile link */}
                      <a
                        href="#"
                        className="text-[13px] text-black/40 hover:text-black transition-colors inline-flex items-center gap-1"
                      >
                        {t("leadership.viewProfile")}
                      </a>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 10 EVENTS & NEWS ── */}
      <EventsCarousel />

      {/* ── 11 ROLE IN ECOSYSTEM ── */}
      <section className="relative flex items-center overflow-hidden border-b border-black/8" style={{ minHeight: '480px' }}>
        {/* Full-bleed background image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitrateAD/ab-role-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Solid white panel — left portion */}
        <div className="absolute inset-y-0 inset-s-0 bg-white" style={{ width: '36%' }} />

        {/* Text content — sits above the white panel */}
        <div className="relative z-10 w-full py-16" style={{ paddingInlineStart: 'clamp(32px, 8vw, 120px)' }}>
          <div style={{ maxWidth: '290px' }}>
            <p className="text-[11px] uppercase tracking-[.18em] text-black/40 mb-4">
              {t('ecosystem.eyebrow')}
            </p>
            <h3 className="text-[24px] font-bold leading-snug text-black mb-5">
              {t('ecosystem.title')}
            </h3>
            <p className="text-[13px] font-light text-black/60 leading-relaxed mb-2">
              {t('ecosystem.body1')}
            </p>
            <p className="text-[13px] font-light text-black/60 leading-relaxed mb-7">
              {t('ecosystem.body2')}
            </p>
            <Link
              href={`/${locale}/affiliates-hub`}
              className="inline-block border border-black/20 text-black text-[13px] px-5 py-2.5 rounded-lg hover:bg-black/5 transition-colors"
            >
              {t('ecosystem.networkCta')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 12 CTA BANNER ── */}
      <section className="page-x py-20 border-b border-black/8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

          {/* Left — staggered image collage */}
          <div className="flex gap-3" style={{ height: '380px' }}>
            {/* Tall image — left */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/arbitratead-about-left.png"
              alt=""
              className="rounded-lg object-cover"
              style={{ width: '52%', height: '100%' }}
            />

            {/* Two stacked images — right column */}
            <div className="flex flex-col gap-3 flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/arbitrateAD/arbitrate-about-2.png"
                alt=""
                className="w-full rounded-lg object-cover flex-1"
                style={{ minHeight: 0 }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/arbitratead-process-01.png"
                alt=""
                className="w-full rounded-lg object-cover flex-1"
                style={{ minHeight: 0 }}
              />
            </div>
          </div>

          {/* Right — text content */}
          <div>
            <p className="text-[12px] uppercase tracking-[.16em] text-black/40 mb-4">
              {t('ctaBanner.eyebrow')}
            </p>
            <h2 className="text-[32px] font-bold leading-tight text-black mb-5">
              {t('ctaBanner.title')}
            </h2>
            <p className="text-[13px] font-light text-black/55 leading-relaxed mb-8">
              {t('ctaBanner.description')}
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <button className="border border-black/20 text-black text-[13px] px-5 py-2.5 rounded-lg hover:bg-black/5 transition-colors">
                {t('ctaBanner.visitCta')}
              </button>
              <Link
                href={`/${locale}/affiliates-hub`}
                className="text-[13px] text-black/45 hover:text-black transition-colors inline-flex items-center gap-1.5"
              >
                {t('ctaBanner.backCta')}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* ── 13 OTHER AFFILIATES STRIP ── */}
      <style>{`
        @keyframes aff-scan-h {
          0%   { transform: translateX(-80px); }
          100% { transform: translateX(1800px); }
        }
        @keyframes aff-scan-v {
          0%   { transform: translateY(-80px); }
          100% { transform: translateY(320px); }
        }
      `}</style>
      <section className="page-x py-20 border-b border-black/8">
        <div className="mb-10">
          <p className="text-[13px] text-black/40 mb-2">
            {t('otherAffiliates.eyebrow')}
          </p>
          <h2 className="text-[28px] font-bold leading-tight text-black">
            {t('otherAffiliates.title')}
          </h2>
        </div>

        {/* Mat grid wrapper — outer border + 4 animated edge scanners */}
        <div className="relative border border-black/10">

          {/* Top scanner */}
          <div className="absolute overflow-hidden pointer-events-none"
            style={{ top: '-1px', left: 0, right: 0, height: '2px', zIndex: 5 }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '80px', height: '2px',
              background: 'linear-gradient(to right, transparent, #0082F0 50%, transparent)',
              boxShadow: '0 0 10px 3px rgba(0,130,240,0.55)',
              animationName: 'aff-scan-h', animationDuration: '3.5s',
              animationTimingFunction: 'linear', animationIterationCount: 'infinite',
            }} />
          </div>

          {/* Bottom scanner */}
          <div className="absolute overflow-hidden pointer-events-none"
            style={{ bottom: '-1px', left: 0, right: 0, height: '2px', zIndex: 5 }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '80px', height: '2px',
              background: 'linear-gradient(to right, transparent, #0082F0 50%, transparent)',
              boxShadow: '0 0 10px 3px rgba(0,130,240,0.55)',
              animationName: 'aff-scan-h', animationDuration: '3.5s',
              animationTimingFunction: 'linear', animationDelay: '1.75s',
              animationIterationCount: 'infinite',
            }} />
          </div>

          {/* Left scanner */}
          <div className="absolute overflow-hidden pointer-events-none"
            style={{ left: '-1px', top: 0, bottom: 0, width: '2px', zIndex: 5 }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '2px', height: '80px',
              background: 'linear-gradient(to bottom, transparent, #0082F0 50%, transparent)',
              boxShadow: '0 0 10px 3px rgba(0,130,240,0.55)',
              animationName: 'aff-scan-v', animationDuration: '2s',
              animationTimingFunction: 'linear', animationDelay: '0.6s',
              animationIterationCount: 'infinite',
            }} />
          </div>

          {/* Right scanner */}
          <div className="absolute overflow-hidden pointer-events-none"
            style={{ right: '-1px', top: 0, bottom: 0, width: '2px', zIndex: 5 }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, width: '2px', height: '80px',
              background: 'linear-gradient(to bottom, transparent, #0082F0 50%, transparent)',
              boxShadow: '0 0 10px 3px rgba(0,130,240,0.55)',
              animationName: 'aff-scan-v', animationDuration: '2s',
              animationTimingFunction: 'linear', animationDelay: '1.6s',
              animationIterationCount: 'infinite',
            }} />
          </div>

          {/* 6-column logo grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {(
              [
                ['skea',  `/${locale}/network/skea`],
                ['adybc', `/${locale}/network/adybc`],
                ['adbwc', `/${locale}/network/adbwc`],
                ['efa',   `/${locale}/network/efa`],
                ['adsm',  `/${locale}/network/adsm`],
                ['adfbc', `/${locale}/network/adfbc`],
              ] as const
            ).map(([key, href], idx) => (
              <Link
                key={key}
                href={href}
                className="relative flex items-center justify-center h-36 border-e border-black/10 last:border-e-0 hover:bg-black/1.5 transition-colors group"
              >
                {/* Intersection dots at all 4 corners — z-20 floats above scanners */}
                <span className="absolute top-0 inset-s-0 z-20 w-1.25 h-1.25 rounded-full bg-white border border-black/15 -translate-x-1/2 -translate-y-1/2" />
                <span className="absolute top-0 inset-e-0 z-20 w-1.25 h-1.25 rounded-full bg-white border border-black/15 translate-x-1/2 -translate-y-1/2" />
                <span className="absolute bottom-0 inset-s-0 z-20 w-1.25 h-1.25 rounded-full bg-white border border-black/15 -translate-x-1/2 translate-y-1/2" />
                <span className="absolute bottom-0 inset-e-0 z-20 w-1.25 h-1.25 rounded-full bg-white border border-black/15 translate-x-1/2 translate-y-1/2" />

                <div className="text-center px-5">
                  <p className="text-[13px] font-semibold text-black leading-snug group-hover:text-brand-blue transition-colors">
                    {t(`otherAffiliates.item${idx}Name`)}
                  </p>
                  <p className="text-[10px] text-black/35 mt-1 leading-snug">
                    {t(`otherAffiliates.item${idx}Desc`)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 14 FOOTER ── */}
      <Footer />
    </>
  );
}
