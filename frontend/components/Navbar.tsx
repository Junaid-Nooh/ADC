"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import Image from "next/image";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  const isNetworkActive =
    pathname.includes("/affiliates-hub") || pathname.includes("/network");

  const navItems = [
    { href: `/${locale}/about`, label: t("explore") },
    { href: `/${locale}/connect-and-grow`, label: t("grow") },
    { href: `/${locale}/services`, label: t("services") },
    { href: `/${locale}/events-calendar`, label: t("whatsOn") },
    { href: `/${locale}/join`, label: t("join") },
    {
      href: `/${locale}/affiliates-hub`,
      label: t("network"),
      active: isNetworkActive,
    },
    { href: `/${locale}/directory`, label: t("directory") },
    { href: `/${locale}/contact`, label: t("contact") },
    { href: `/${locale}/faqs`, label: t("faqs") },
  ];

  return (
    <nav className="absolute top-0 inset-x-0 z-50 flex justify-between items-center px-10 pt-15 pointer-events-none ">
      {/* Logo */}
      <div className="pointer-events-auto">
        <Link href={`/${locale}`} style={{ width: "286px", height: "72px" }}>
          <Image
            width={100}
            height={100}
            src="/svg/logo.svg" 
            alt="arbitrateAD"
            className="h-10 w-auto"
          />
        </Link>
      </div>

      {/* Nav pill */}
      <div className="pointer-events-auto hidden sm:flex items-center gap-3 bg-black/40 backdrop-blur-md rounded-xl px-4 py-2.5">
        {navItems.map(({ href, label, active }) =>
          active ? (
            <Link
              key={href}
              href={href}
              className="text-white font-semibold text-[12px] border-b border-white/60 pb-px"
            >
              {label}
            </Link>
          ) : (
            <Link
              key={href}
              href={href}
              className="text-white/75 hover:text-white text-[12px] transition-colors"
            >
              {label}
            </Link>
          ),
        )}

        <div className="w-px h-4 bg-white/20 mx-1" />

        <Link
          href={`/${locale}/join`}
          className="bg-white text-black text-[12px] font-semibold px-4 py-1.5 rounded-lg"
        >
          {t("becomeMember")}
        </Link>
      </div>
    </nav>
  );
}
