import Link from "next/link";
import { getTranslations, getLocale } from "next-intl/server";
import Image from "next/image";

export default async function Footer() {
  const t = await getTranslations("footer");
  const locale = await getLocale();

  return (
    <footer className="relative z-[20] bg-brand-blue text-white page-x pt-20 pb-12 min-h-screen flex flex-col justify-between">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 flex justify-between">
        {/* Column 1 — headline + email */}
        <div>
          <h2 className="text-[52px] font-medium leading-[1.1] mb-8">
            {t("headline")}
          </h2>
          <div className="border border-white/25 rounded-xl px-5 py-4 flex items-center justify-between bg-black/15">
            <span className="text-white/50 text-[15px]">
              {t("emailPlaceholder")}
            </span>
            <div className="w-8 h-8 border border-white/30 rounded-lg flex items-center justify-center text-white">
              →
            </div>
          </div>
        </div>

        {/* Column 2 — Our Network */}
        <div>
          <h5 className="text-[13px] font-semibold uppercase tracking-widest text-white/50 mb-6">
            {t("networkTitle")}
          </h5>
          <div className="space-y-4 text-[16px] text-white/80">
            {(
              [
                ["arbitratead", "/affiliates/arbitratead"],
                ["skea", "/affiliates/skea"],
                ["adybc", "/affiliates/adybc"],
                ["adbwc", "/affiliates/adbwc"],
                ["efa", "/affiliates/efa"],
                ["adsm", "/affiliates/adsm"],
                ["adfbc", "/affiliates/adfbc"],
              ] as const
            ).map(([key, href]) => (
              <div key={key}>
                <Link
                  href={`/${locale}${href}`}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {t(`links.${key}`)}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3 — Explore */}
        <div>
          <h5 className="text-[13px] font-semibold uppercase tracking-widest text-white/50 mb-6">
            {t("exploreTitle")}
          </h5>
          <div className="space-y-4 text-[16px] text-white/80">
            {(
              [
                ["contact", "/contact"],
                ["grow", "/connect-and-grow"],
                ["whatsOn", "/whats-on/events"],
                ["news", "/whats-on/news"],
                ["joinChamber", "/membership"],
              ] as const
            ).map(([key, href]) => (
              <div key={key}>
                <Link
                  href={`/${locale}${href}`}
                  className="text-white/80 hover:text-white transition-colors"
                >
                  {t(`links.${key}`)}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15 pt-6 flex justify-between items-center">
        <div className=" flex items-center justify-center text-[10px] text-white/50 uppercase tracking-widest">
          <div className="pointer-events-auto relative">
            <Link
              href={`/${locale}`}
              style={{  height: "62px", display: "block" }}
              className="w-35 sm:w-60"
            >
              <Image 
                src="/svg/logo.svg"
                alt="arbitrateAD"
                className="relative"
                fill
              />
            </Link>
          </div>
        </div>
        <div className="flex gap-8 text-[13px] font-medium text-white/60">
          <span>{t("privacy")}</span>
          <span>{t("terms")}</span>
        </div>
      </div>
    </footer>
  );
}
