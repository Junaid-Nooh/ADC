import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/blocks/PageHero";
import ChairmanMessageSection from "@/components/blocks/ChairmanMessageSection";
import EditorialPullQuoteSection from "@/components/blocks/EditorialPullQuoteSection";
import VisionMissionPanel from "@/components/blocks/VisionMissionPanel";
import KeyStrengthsSection from "@/components/blocks/KeyStrengthsSection";
import GlobalLineTrack from "@/components/GlobalLineTrack";
import GlobalLineBeam from "@/components/GlobalLineBeam";
import { NetworkAffiliatesStrip } from "@/components/blocks";

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />
      <Navbar />

      {/* Hero */}
      <PageHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        body={t("hero.body")}
        size="full"
        imageLabel={t("hero.imageLabel")}
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">

      {/* Chairman pull quote — single focused line before the full letter */}
      <EditorialPullQuoteSection
        quote={t("chairman.highlight")}
        name={t("chairman.name")}
        role={t("chairman.role")}
      />

      {/* From Our Chairman */}
      <ChairmanMessageSection
        eyebrow={t("chairman.eyebrow")}
        title={t("chairman.title")}
        greeting={t("chairman.greeting")}
        body={t("chairman.body")}
        highlight={t("chairman.highlight")}
        name={t("chairman.name")}
        role={t("chairman.role")}
        imageSrc="/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png"
      />

      {/* Vision / Mission / Values */}
      <VisionMissionPanel
        eyebrow={t("vmPanel.eyebrow")}
        visionLabel={t("vmPanel.visionLabel")}
        missionLabel={t("vmPanel.missionLabel")}
        valuesLabel={t("vmPanel.valuesLabel")}
        vision={{ title: t("vmPanel.visionTitle"), body: t("vmPanel.visionBody") }}
        mission={{ title: t("vmPanel.missionTitle"), body: t("vmPanel.missionBody") }}
        values={{
          intro: t("vmPanel.valuesIntro"),
          items: [
            { label: t("vmPanel.v0Label"), body: t("vmPanel.v0Body") },
            { label: t("vmPanel.v1Label"), body: t("vmPanel.v1Body") },
            { label: t("vmPanel.v2Label"), body: t("vmPanel.v2Body") },
            { label: t("vmPanel.v3Label"), body: t("vmPanel.v3Body") },
          ],
        }}
        bgImage="/images/about/about-vision.png"
      />

      {/* Strategic Objectives */}
      <KeyStrengthsSection
        eyebrow={t("objectives.eyebrow")}
        title={t("objectives.title")}
        items={[
          { title: t("objectives.i0Title"), body: t("objectives.i0Body"), image: "/images/about/about-page-01.png" },
          { title: t("objectives.i1Title"), body: t("objectives.i1Body"), image: "/images/about/about-page-02.png" },
          { title: t("objectives.i2Title"), body: t("objectives.i2Body"), image: "/images/about/about-vision.png" },
          { title: t("objectives.i3Title"), body: t("objectives.i3Body"), image: "/images/arbitrateAD/arbitrate-about-1.png" },
          { title: t("objectives.i4Title"), body: t("objectives.i4Body"), image: "/images/arbitrateAD/arbitrate-about-2.png" },
        ]}
      />

      {/* Affiliates & Partners */}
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
    </div>
  );
}
