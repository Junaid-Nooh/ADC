import Link from "next/link";
import { getTranslations, getLocale } from "next-intl/server";
import Image from "next/image";
import IconArrow from "@/components/IconArrow";

export default async function Footer() {
  const t = await getTranslations("footer");
  const locale = await getLocale();
  const p = (path: string) => `/${locale}${path}`;

  return (
    <footer className="relative z-[20] bg-brand-blue text-white">
      <div className="page-x pt-16 pb-8">

        {/* Brand row: tagline + newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16">
          <p className="text-display-0 font-medium leading-tight">{t("tagline")}</p>
          <form className="flex items-center border border-white/25 rounded-xl ps-4 pe-2 py-2 bg-scrim-10 gap-3">
            {/* Newsletter — subscription handler pending (HUMAN-TASKS.md) */}
            <input
              type="email"
              name="email"
              placeholder={t("emailPlaceholder")}
              className="flex-1 bg-transparent text-body-sm text-white placeholder:text-white/40 outline-none"
            />
            <button
              type="submit"
              aria-label={t("subscribeAriaLabel")}
              className="w-11 h-11 shrink-0 border border-white/30 rounded-lg flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            >
              <IconArrow direction="end" size={12} />
            </button>
          </form>
        </div>

        {/* Sitemap: mirrors the nav — Explore / Grow / Services / What's On / Join / Network */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 mb-16">
          <FooterColumn heading={t("sections.explore")}>
            <FooterLink href={p("/explore/about-us")}>{t("explore.about")}</FooterLink>
            <FooterLink href={p("/explore/history")}>{t("explore.history")}</FooterLink>
            <FooterLink href={p("/explore/leadership")}>{t("explore.leadership")}</FooterLink>
            <FooterLink href={p("/explore/partners")}>{t("explore.partners")}</FooterLink>
          </FooterColumn>

          <FooterColumn heading={t("sections.grow")}>
            <FooterLink href={p("/grow/ecosystem/business-councils")}>{t("grow.ecosystem")}</FooterLink>
            <FooterLink href={p("/grow/shape-policy")}>{t("grow.shapePolicy")}</FooterLink>
            <FooterLink href={p("/grow/innovate")}>{t("grow.innovate")}</FooterLink>
            <FooterLink href={p("/grow/connect")}>{t("grow.connect")}</FooterLink>
            <FooterLink href={p("/grow/insights")}>{t("grow.insights")}</FooterLink>
          </FooterColumn>

          <FooterColumn heading={t("sections.services")}>
            <FooterLink href={p("/services")}>{t("services.overview")}</FooterLink>
            <FooterLink href={p("/contact")}>{t("services.contact")}</FooterLink>
          </FooterColumn>

          <FooterColumn heading={t("sections.whatsOn")}>
            <FooterLink href={p("/whats-on/events")}>{t("whatsOn.events")}</FooterLink>
            <FooterLink href={p("/whats-on/media/news")}>{t("whatsOn.news")}</FooterLink>
            <FooterLink href={p("/whats-on/media/publications")}>{t("whatsOn.publications")}</FooterLink>
            <FooterLink href={p("/whats-on/media/gallery")}>{t("whatsOn.gallery")}</FooterLink>
          </FooterColumn>

          <FooterColumn heading={t("sections.join")}>
            <FooterLink href={p("/membership")}>{t("join.overview")}</FooterLink>
            <FooterLink href={p("/membership/join")}>{t("join.apply")}</FooterLink>
          </FooterColumn>

          <FooterColumn heading={t("sections.network")}>
            <FooterLink href={p("/affiliates")}>{t("network.hub")}</FooterLink>
            <FooterLink href={p("/affiliates/arbitratead")}>{t("network.arbitratead")}</FooterLink>
            <FooterLink href={p("/affiliates/skea")}>{t("network.skea")}</FooterLink>
            <FooterLink href={p("/affiliates/adybc")}>{t("network.adybc")}</FooterLink>
            <FooterLink href={p("/affiliates/adbwc")}>{t("network.adbwc")}</FooterLink>
            <FooterLink href={p("/affiliates/efa")}>{t("network.efa")}</FooterLink>
            <FooterLink href={p("/affiliates/adsm")}>{t("network.adsm")}</FooterLink>
            <FooterLink href={p("/affiliates/adfbc")}>{t("network.adfbc")}</FooterLink>
          </FooterColumn>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-16 items-center">
          <div className="flex flex-col gap-3">
            <Link href={p("/")} className="relative block w-36 h-9 shrink-0">
              <Image
                src="/svg/logo.svg"
                alt={t("logoAlt")}
                fill
                className="object-contain object-start"
              />
            </Link>
            <span className="text-body-sm text-white/40">{t("copyright")}</span>
          </div>

          <div className="flex flex-col gap-3">
            <FooterLink href={p("/faq")}>{t("faqs")}</FooterLink>
            <div className="flex items-center gap-4">
              {/* Social URLs — placeholder hrefs, see HUMAN-TASKS.md */}
              <SocialLink href="#" label={t("social.linkedin")}>
                <LinkedInIcon />
              </SocialLink>
              <SocialLink href="#" label={t("social.x")}>
                <XIcon />
              </SocialLink>
              <SocialLink href="#" label={t("social.instagram")}>
                <InstagramIcon />
              </SocialLink>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <FooterLink href={p("/privacy-policy")}>{t("privacy")}</FooterLink>
            <FooterLink href={p("/terms")}>{t("terms")}</FooterLink>
          </div>
        </div>

      </div>
    </footer>
  );
}

function FooterColumn({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-body-sm font-medium text-white/50">{heading}</p>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-body-sm text-white/70 hover:text-white transition-colors">
      {children}
    </Link>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="text-white/60 hover:text-white transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.727-8.836L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}
