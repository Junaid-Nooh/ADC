import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/blocks/PageHero";
import HomeTabSection from "./HomeTabSection";
import HomeAboutSection from "@/components/blocks/HomeAboutSection";
import HomeServicesSection from "@/components/blocks/HomeServicesSection";
import SectorReportsSection from "@/components/blocks/SectorReportsSection";
import HomeImpactStoriesSection from "@/components/blocks/HomeImpactStoriesSection";
import GlobalLatestNewsEvents from "@/components/blocks/GlobalLatestNewsEvents";
import AISearchBar from "@/components/blocks/AISearchBar";
import NetworkAffiliatesStrip from "@/components/blocks/NetworkAffiliatesStrip";
import GlobalLineBeam from "@/components/GlobalLineBeam";
import GlobalLineTrack from "@/components/GlobalLineTrack";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />

      <Navbar />

      <PageHero
        title={t("hero.title")}
        size="full"
        imageLabel="Abu Dhabi City — Full Bleed"
        body={t("hero.body")}
        videoSrc="/videos/video_bg.mp4"
        locale={locale}
        searchBar={
          <AISearchBar
            searchPlaceholder={t("aiSearch.searchPlaceholder")}
            searchAriaLabel={t("aiSearch.searchAriaLabel")}
            sendAriaLabel={t("aiSearch.sendAriaLabel")}
            suggestions={[
              { id: "s0", label: t("aiSearch.suggestion0") },
              { id: "s1", label: t("aiSearch.suggestion1") },
              { id: "s2", label: t("aiSearch.suggestion2") },
              { id: "s3", label: t("aiSearch.suggestion3") },
              { id: "s4", label: t("aiSearch.suggestion4") },
            ]}
            chips={[
              { id: "c0", label: t("aiSearch.chip0") },
              { id: "c1", label: t("aiSearch.chip1") },
              { id: "c2", label: t("aiSearch.chip2") },
              { id: "c3", label: t("aiSearch.chip3") },
            ]}
          />
        }
      />

      <HomeAboutSection
        eyebrow={t("about.eyebrow")}
        sectionTitle={t("about.sectionTitle")}
        sectionBody={t("about.sectionBody")}
        tabs={[
          {
            id: "policy",
            label: t("about.tab0Label"),
            title: t("about.tab0Title"),
            body: t("about.tab0Body"),
            ctaLabel: t("about.tab0Cta"),
            ctaHref: `/${locale}/explore/about-us`,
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
            ctaHref: `/${locale}/affiliates`,
            imageSrc: "/images/home/event-summit-02.png",
            imageAlt: t("about.tab2Label"),
          },
          {
            id: "diverse-voices",
            label: t("about.tab4Label"),
            title: t("about.tab4Title"),
            body: t("about.tab4Body"),
            ctaLabel: t("about.tab4Cta"),
            ctaHref: `/${locale}/affiliates`,
            imageSrc: "/images/home/event-summit-01.png",
            imageAlt: t("about.tab4Label"),
          },
          {
            id: "go-global",
            label: t("about.tab5Label"),
            title: t("about.tab5Title"),
            body: t("about.tab5Body"),
            ctaLabel: t("about.tab5Cta"),
            ctaHref: `/${locale}/grow`,
            imageSrc: "/images/home/event-summit-02.png",
            imageAlt: t("about.tab5Label"),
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

      <HomeServicesSection
        eyebrow={t("services.eyebrow")}
        sectionTitle={t("services.title")}
        locale={locale}
        prevAriaLabel={t("services.prevAriaLabel")}
        nextAriaLabel={t("services.nextAriaLabel")}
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

      <GlobalLatestNewsEvents
        locale={locale}
        eyebrow={t("events.eyebrow")}
        viewAllHref={`/${locale}/whats-on/events`}
        viewAllLabel={t("events.cta")}
      />

      {/* Editorial card: title + 3D glass icon + one line of copy + View Report pill. No tag/meta —
          the 3D glass renders cycle via the GLASS_ICONS fallback (sphere → atom → grid). */}
      <SectorReportsSection
        locale={locale}
        eyebrow={t("bei.eyebrow")}
        sectionTitle={t("bei.sectionTitle")}
        sectionBody={t("bei.sectionBody")}
        readCtaLabel={t("bei.readCta")}
        prevAriaLabel={t("bei.prevAriaLabel")}
        nextAriaLabel={t("bei.nextAriaLabel")}
        slides={[
          { id: "s0", title: t("bei.slide0Title"), body: t("bei.slide0Body"), href: "#" },
          { id: "s1", title: t("bei.slide1Title"), body: t("bei.slide1Body"), href: "#" },
          { id: "s2", title: t("bei.slide2Title"), body: t("bei.slide2Body"), href: "#" },
        ]}
      />

      <HomeTabSection />

      <HomeImpactStoriesSection
        title={t("impact.title")}
        cta={t("impact.cta")}
        ctaHref={`/${locale}/whats-on/media/news`}
        items={[
          {
            id: "s0",
            category: t("impact.s0Category"),
            headline: t("impact.s0Title"),
            imageSrc: "/images/home/event-summit-01.png",
            href: `/${locale}/whats-on/media/news`,
          },
          {
            id: "s1",
            category: t("impact.s1Category"),
            headline: t("impact.s1Title"),
            imageSrc: "/images/home/event-summit-02.png",
            href: `/${locale}/whats-on/media/news`,
          },
          {
            id: "s2",
            category: t("impact.s2Category"),
            headline: t("impact.s2Title"),
            imageSrc: "/images/home/event-summit-03.png",
            href: `/${locale}/whats-on/media/news`,
          },
        ]}
      />


      <NetworkAffiliatesStrip
        eyebrow={t("network.eyebrow")}
        title={t("network.title")}
        items={[
          {
            key: "arbitratead",
            href: `/${locale}/affiliates/arbitratead`,
            name: t("network.aff0Name"),
            logoSrc: "/images/affiliates/arbitratead.png",
            logoAlt: t("network.aff0Alt"),
            logoWidth: 200,
            logoHeight: 78,
          },
          {
            key: "skea",
            href: `/${locale}/affiliates/skea`,
            name: t("network.aff1Name"),
            desc: t("network.aff1Desc"),
          },
          {
            key: "efa",
            href: `/${locale}/affiliates/efa`,
            name: t("network.aff2Name"),
            logoSrc: "/images/affiliates/emirates-franchise.png",
            logoAlt: t("network.aff2Alt"),
            logoWidth: 196,
            logoHeight: 78,
          },
          {
            key: "adsm",
            href: `/${locale}/affiliates/adsm`,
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
