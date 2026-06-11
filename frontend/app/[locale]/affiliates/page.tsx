import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImagePlaceholder from '@/components/ImagePlaceholder';

export default async function AffiliatesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'affiliatesHub' });

  const anchors = [
    'arbitratead',
    'skea',
    'adybc',
    'adbwc',
    'efa',
    'adsm',
    'adfbc',
  ] as const;

  return (
    <>
      <Navbar />

      {/* ── 01 HERO ── */}
      <section className="relative min-h-screen flex items-end pb-16 overflow-hidden">
        <ImagePlaceholder
          className="absolute inset-0"
          label="Hero Image — Full Bleed"
        />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
        <div className="relative z-10 page-x max-w-[700px]">
          <p className="text-[13px] uppercase tracking-[.14em] text-white/60 mb-4">
            {t('hero.eyebrow')}
          </p>
          <h1 className="text-[52px] font-medium leading-[1.1] text-white mb-6">
            {t('hero.title')}
          </h1>
          <button className="border border-white/40 text-white text-[16px] px-8 py-3.5 rounded-lg backdrop-blur-sm">
            {t('hero.cta')}
          </button>
        </div>
      </section>

      {/* ── 02 ANCHOR NAV ── */}
      <div className="sticky top-0 z-40 bg-white border-b border-black/10">
        <div className="page-x grid grid-cols-7 divide-x divide-black/10">
          {anchors.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="flex flex-col items-center gap-2 py-4 hover:bg-black/[0.03] transition-colors"
            >
              <div className="w-14 h-8 bg-black/[0.08] border border-black/10 rounded flex items-center justify-center text-[8px] text-black/30 uppercase tracking-wider">
                Logo
              </div>
              <span className="text-[11px] font-semibold text-center leading-tight">
                {t(`anchorNav.${id}`)}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* ── 03 arbitrateAD · image start / text end ── */}
      <section
        id="arbitratead"
        className="relative page-x py-24 border-b border-black/[0.08]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-5">
            <div className="w-40 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
              Logo
            </div>
            <ImagePlaceholder
              className="h-[400px] rounded-lg"
              label="Building / Hearing Room"
            />
          </div>
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('arbitratead.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('arbitratead.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('arbitratead.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('arbitratead.description')}
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {([0, 1, 2, 3] as const).map((i) => (
                <span
                  key={i}
                  className="border border-black/[0.12] rounded-full px-3 py-1 text-[12px] text-black/50 bg-black/[0.03]"
                >
                  {t(`arbitratead.tag${i}`)}
                </span>
              ))}
            </div>
            <div className="flex gap-4 items-center">
              <Link
                href={`/${locale}/affiliates/arbitratead`}
                className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg"
              >
                {t('arbitratead.learnMore')}
              </Link>
              <span className="text-[13px] text-black/40">
                {t('arbitratead.website')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 SKEA · text start / image end ── */}
      <section
        id="skea"
        className="relative page-x py-24 border-b border-black/[0.08] bg-black/[0.02]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('skea.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('skea.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('skea.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('skea.description')}
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {([0, 1, 2] as const).map((i) => (
                <span
                  key={i}
                  className="border border-black/[0.12] rounded-full px-3 py-1 text-[12px] text-black/50 bg-white"
                >
                  {t(`skea.tag${i}`)}
                </span>
              ))}
            </div>
            <div className="flex gap-4 items-center">
              <Link
                href={`/${locale}/affiliates/skea`}
                className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg"
              >
                {t('skea.learnMore')}
              </Link>
              <span className="text-[13px] text-black/40">
                {t('skea.website')}
              </span>
            </div>
          </div>
          <div className="space-y-5">
            <div className="w-40 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
              Logo
            </div>
            <ImagePlaceholder
              className="h-[400px] rounded-lg"
              label="Award Ceremony Image"
            />
          </div>
        </div>
      </section>

      {/* ── 05 ADYBC · image start / text end ── */}
      <section
        id="adybc"
        className="relative page-x py-24 border-b border-black/[0.08]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-5">
            <div className="w-40 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
              Logo
            </div>
            <ImagePlaceholder
              className="h-[400px] rounded-lg"
              label="Youth Entrepreneurs Image"
            />
          </div>
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('adybc.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('adybc.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('adybc.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('adybc.description')}
            </p>
            {/* 3-stage grid */}
            <div className="grid grid-cols-3 gap-3 mb-7">
              {([1, 2, 3] as const).map((n) => (
                <div
                  key={n}
                  className="border border-black/10 rounded-lg p-3 bg-black/[0.03]"
                >
                  <p className="text-[9px] uppercase tracking-widest text-black/40 mb-1">
                    {t(`adybc.stage${n}Label`)}
                  </p>
                  <p className="text-[13px] font-medium">
                    {t(`adybc.stage${n}Title`)}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex gap-4 items-center">
              <Link
                href={`/${locale}/affiliates/adybc`}
                className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg"
              >
                {t('adybc.learnMore')}
              </Link>
              <span className="text-[13px] text-black/40">
                {t('adybc.website')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 06 ADBWC · text start / image end ── */}
      <section
        id="adbwc"
        className="relative page-x py-24 border-b border-black/[0.08] bg-black/[0.02]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('adbwc.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('adbwc.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('adbwc.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('adbwc.description')}
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {([0, 1, 2, 3] as const).map((i) => (
                <span
                  key={i}
                  className="border border-black/[0.12] rounded-full px-3 py-1 text-[12px] text-black/50 bg-white"
                >
                  {t(`adbwc.tag${i}`)}
                </span>
              ))}
            </div>
            <Link
              href={`/${locale}/affiliates/adbwc`}
              className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg inline-block"
            >
              {t('adbwc.learnMore')}
            </Link>
          </div>
          <div className="space-y-5">
            <div className="w-40 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
              Logo
            </div>
            <ImagePlaceholder
              className="h-[400px] rounded-lg"
              label="Women Business Leaders"
            />
          </div>
        </div>
      </section>

      {/* ── 07 EFA · image start / text end ── */}
      <section
        id="efa"
        className="relative page-x py-24 border-b border-black/[0.08]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-5">
            <div className="w-40 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
              Logo
            </div>
            <ImagePlaceholder
              className="h-[400px] rounded-lg"
              label="Franchise / Retail Image"
            />
          </div>
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('efa.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('efa.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('efa.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('efa.description')}
            </p>
            {/* Franchisor / Franchisee grid */}
            <div className="grid grid-cols-2 gap-3 mb-7">
              {(['franchisors', 'franchisees'] as const).map((key) => (
                <div
                  key={key}
                  className="border border-black/10 rounded-lg p-3 bg-black/[0.03]"
                >
                  <p className="text-[9px] uppercase tracking-widest text-black/40 mb-1">
                    {t('efa.forLabel')}
                  </p>
                  <p className="text-[13px] font-medium">{t(`efa.${key}`)}</p>
                </div>
              ))}
            </div>
            <Link
              href={`/${locale}/affiliates/efa`}
              className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg inline-block"
            >
              {t('efa.learnMore')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 08 ADSM & UAE Academy · text start / image end ── */}
      <section
        id="adsm"
        className="relative page-x py-24 border-b border-black/[0.08] bg-black/[0.02]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('adsm.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('adsm.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('adsm.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('adsm.description')}
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {([0, 1, 2, 3] as const).map((i) => (
                <span
                  key={i}
                  className="border border-black/[0.12] rounded-full px-3 py-1 text-[12px] text-black/50 bg-white"
                >
                  {t(`adsm.tag${i}`)}
                </span>
              ))}
            </div>
            <Link
              href={`/${locale}/affiliates/adsm`}
              className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg inline-block"
            >
              {t('adsm.learnMore')}
            </Link>
          </div>
          <div className="space-y-5">
            {/* Dual logos */}
            <div className="flex gap-3">
              <div className="flex-1 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
                ADSM Logo
              </div>
              <div className="flex-1 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
                UAE Academy Logo
              </div>
            </div>
            <ImagePlaceholder
              className="h-[360px] rounded-lg"
              label="Training / Campus Image"
            />
          </div>
        </div>
      </section>

      {/* ── 09 ADFBC · image start / text end ── */}
      <section
        id="adfbc"
        className="relative page-x py-24 border-b border-black/[0.08]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-5">
            <div className="w-40 h-14 bg-black/[0.08] border border-black/10 rounded-lg flex items-center justify-center text-[11px] text-black/30 uppercase tracking-widest">
              Logo
            </div>
            <ImagePlaceholder
              className="h-[400px] rounded-lg"
              label="Family Business Image"
            />
          </div>
          <div>
            <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-2">
              {t('adfbc.eyebrow')}
            </p>
            <h2 className="text-[42px] font-medium leading-tight mb-2">
              {t('adfbc.title')}
            </h2>
            <p className="text-[14px] font-light text-black/40 mb-5">
              {t('adfbc.subtitle')}
            </p>
            <p className="text-[17px] font-light text-black/60 leading-relaxed mb-6">
              {t('adfbc.description')}
            </p>
            <div className="flex flex-wrap gap-2 mb-7">
              {([0, 1, 2, 3] as const).map((i) => (
                <span
                  key={i}
                  className="border border-black/[0.12] rounded-full px-3 py-1 text-[12px] text-black/50 bg-black/[0.03]"
                >
                  {t(`adfbc.tag${i}`)}
                </span>
              ))}
            </div>
            <Link
              href={`/${locale}/affiliates/adfbc`}
              className="border border-black/20 text-black text-[14px] px-6 py-2.5 rounded-lg inline-block"
            >
              {t('adfbc.learnMore')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 10 CTA BANNER ── */}
      <section className="relative page-x py-24 border-b border-black/[0.08]">
        <div className="max-w-[680px]">
          <p className="text-[13px] uppercase tracking-[.14em] text-black/40 mb-4">
            {t('cta.eyebrow')}
          </p>
          <h2 className="text-[48px] font-medium leading-[1.1] mb-6">
            {t('cta.title')}
          </h2>
          <p className="text-[17px] font-light text-black/60 leading-relaxed mb-8">
            {t('cta.description')}
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link
              href={`/${locale}/membership`}
              className="border border-black/20 text-black text-[15px] px-7 py-3 rounded-lg"
            >
              {t('cta.joinCta')}
            </Link>
            <Link
              href={`/${locale}/services`}
              className="text-black/50 text-[15px] px-7 py-3"
            >
              {t('cta.servicesCta')}
            </Link>
          </div>
        </div>
      </section>

      {/* ── 11 FOOTER ── */}
      <Footer />
    </>
  );
}
