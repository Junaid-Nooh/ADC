import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/blocks/PageHero";
import HomeTabSection from "./HomeTabSection";
import HomeAboutSection from "@/components/blocks/HomeAboutSection";
import HomeServicesSection from "@/components/blocks/HomeServicesSection";
import EconomicOutlookSection from "@/components/blocks/EconomicOutlookSection";
import HomeImpactStoriesSection from "@/components/blocks/HomeImpactStoriesSection";
import GlobalLatestNewsEvents from "@/components/blocks/GlobalLatestNewsEvents";
import NetworkAffiliatesStrip from "@/components/blocks/NetworkAffiliatesStrip";
import GlobalLineBeam from "./GlobalLineBeam";
import GlobalLineTrack from "./GlobalLineTrack";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <div className="relative">
      {/* ── Global vertical line — full-page track with star-gap masking + fixed beam ── */}
      <GlobalLineTrack />
      <GlobalLineBeam />

      <Navbar />

      {/* Hero */}
      <PageHero
        title={t("hero.title")}
        cta={{ label: t("hero.cta"), href: "/about" }}
        size="full"
        imageLabel="Abu Dhabi City — Full Bleed"
        body="Your trusted hub for business services, trade support, and investment opportunities in Abu Dhabi. Discover everything you need to start, grow, or expand your business in one of the worlds most dynamic and fast-growing economies."
        videoSrc="/videos/video_bg.mp4"
        locale={locale}
      />

      {/* About — tabbed section */}
      <HomeAboutSection
        tabs={[
          {
            id: "policy",
            label: t("about.tab0Label"),
            title: t("about.tab0Title"),
            body: t("about.tab0Body"),
            ctaLabel: t("about.tab0Cta"),
            ctaHref: `/${locale}/about`,
            imageSrc: "/images/about/about-page-01.png",
            imageAlt: t("about.tab0Label"),
          },
          {
            id: "intelligence",
            label: t("about.tab1Label"),
            title: t("about.tab1Title"),
            body: t("about.tab1Body"),
            ctaLabel: t("about.tab1Cta"),
            ctaHref: `/${locale}/services`,
            imageSrc: "/images/home/event-summit-01.png",
            imageAlt: t("about.tab1Label"),
          },
          {
            id: "ecosystem",
            label: t("about.tab2Label"),
            title: t("about.tab2Title"),
            body: t("about.tab2Body"),
            ctaLabel: t("about.tab2Cta"),
            ctaHref: `/${locale}/affiliates-hub`,
            imageSrc: "/images/home/event-summit-02.png",
            imageAlt: t("about.tab2Label"),
          },
          {
            id: "innovation",
            label: t("about.tab3Label"),
            title: t("about.tab3Title"),
            body: t("about.tab3Body"),
            ctaLabel: t("about.tab3Cta"),
            ctaHref: `/${locale}/grow`,
            imageSrc: "/images/home/event-summit-03.png",
            imageAlt: t("about.tab3Label"),
          },
        ]}
      />

      {/* Services — animated carousel */}
      <HomeServicesSection
        eyebrow={t("services.eyebrow")}
        sectionTitle={t("services.title")}
        locale={locale}
        items={[
          {
            id: "s0",
            badge: t("services.s0Badge"),
            title: t("services.s0Title"),
            body: t("services.s0Body"),
          },
          {
            id: "s1",
            badge: t("services.s1Badge"),
            title: t("services.s1Title"),
            body: t("services.s1Body"),
          },
          {
            id: "s2",
            badge: t("services.s2Badge"),
            title: t("services.s2Title"),
            body: t("services.s2Body"),
          },
          {
            id: "s3",
            badge: t("services.s3Badge"),
            title: t("services.s3Title"),
            body: t("services.s3Body"),
          },
        ]}
      />

      {/* Tab section — How We Support You */}
      <GlobalLatestNewsEvents locale={locale} eyebrow={t("events.eyebrow")} />

      {/* Economic Outlook — card carousel */}
      <EconomicOutlookSection
        locale={locale}
        slides={[
          {
            id: "s0",
            title: t("outlook.slide0Title"),
            body: t("outlook.slide0Body"),
          },
          {
            id: "s1",
            title: t("outlook.slide1Title"),
            body: t("outlook.slide1Body"),
          },
          {
            id: "s2",
            title: t("outlook.slide2Title"),
            body: t("outlook.slide2Body"),
          },
          {
            id: "s3",
            title: t("outlook.slide3Title"),
            body: t("outlook.slide3Body"),
          },
        ]}
      />
      <HomeTabSection />

      {/* Impact stories */}
      <HomeImpactStoriesSection
        title={t("impact.title")}
        cta={t("impact.cta")}
        ctaHref={`/${locale}/news`}
        items={[
          {
            id: "s0",
            category: t("impact.s0Category"),
            headline: t("impact.s0Title"),
            imageSrc: "/images/home/event-summit-01.png",
            href: `/${locale}/news`,
          },
          {
            id: "s1",
            category: t("impact.s1Category"),
            headline: t("impact.s1Title"),
            imageSrc: "/images/home/event-summit-02.png",
            href: `/${locale}/news`,
          },
          {
            id: "s2",
            category: t("impact.s2Category"),
            headline: t("impact.s2Title"),
            imageSrc: "/images/home/event-summit-03.png",
            href: `/${locale}/news`,
          },
        ]}
      />



      {/* Affiliated institutions strip */}
      <NetworkAffiliatesStrip
        eyebrow={t("network.eyebrow")}
        title={t("network.title")}
        items={[
          {
            key: "arbitratead",
            href: `/${locale}/network/arbitratead`,
            name: t("network.aff0Name"),
            logoSrc: "/images/affiliates/arbitratead.png",
            logoAlt: t("network.aff0Alt"),
            logoWidth: 200,
            logoHeight: 78,
          },
          {
            key: "skea",
            href: `/${locale}/network/skea`,
            name: t("network.aff1Name"),
            desc: t("network.aff1Desc"),
          },
          {
            key: "efa",
            href: `/${locale}/network/efa`,
            name: t("network.aff2Name"),
            logoSrc: "/images/affiliates/emirates-franchise.png",
            logoAlt: t("network.aff2Alt"),
            logoWidth: 196,
            logoHeight: 78,
          },
          {
            key: "adsm",
            href: `/${locale}/network/adsm-uae-academy`,
            name: t("network.aff3Name"),
            logoSrc: "/images/affiliates/adsm.png",
            logoAlt: t("network.aff3Alt"),
            logoWidth: 271,
            logoHeight: 78,
          },
        ]}
      />

      <Footer />
    </div>
  );
}
