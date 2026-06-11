import { getTranslations } from "next-intl/server";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/blocks/PageHero";
import ChairmanMessageSection from "@/components/blocks/ChairmanMessageSection";
import AboutPageVisionComponent from "@/components/blocks/AboutPageVisionComponent";
import OurJourneySection from "@/components/blocks/OurJourneySection";
import LeadershipGrid from "@/components/blocks/LeadershipGrid";
import GlobalLineTrack from "@/components/GlobalLineTrack";
import GlobalLineBeam from "@/components/GlobalLineBeam";
import { NetworkAffiliatesStrip } from "@/components/blocks";
import TwoColumnBodySection from "@/components/blocks/TwoColumnBodySection";

interface Props {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  const leadershipGroup = {
    id: "leadership",
    label: t("board.leadershipLabel"),
    people: [
      {
        id: "m0",
        name: t("board.m0Name"),
        role: t("board.m0Role"),
        href: `/${locale}/about/leadership`,
        imageSrc:
          "/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png",
      },
      {
        id: "m1",
        name: t("board.m1Name"),
        role: t("board.m1Role"),
        href: `/${locale}/about/leadership`,
        imageSrc:
          "/images/arbitrateAD/leadership/leadership-ali-saeed-al-dhaheri-35bc12.png",
      },
      {
        id: "m2",
        name: t("board.m2Name"),
        role: t("board.m2Role"),
        href: `/${locale}/about/leadership`,
        imageSrc:
          "/images/arbitrateAD/leadership/leadership-shamis-ali-al-dhaheri-35bc12.png",
      },
    ],
  };

  const boardGroup = {
    id: "board",
    label: t("board.boardLabel"),
    people: [
      {
        id: "m3",
        name: t("board.m3Name"),
        role: t("board.m3Role"),
        href: `/${locale}/about/leadership`,
      },
      {
        id: "m4",
        name: t("board.m4Name"),
        role: t("board.m4Role"),
        href: `/${locale}/about/leadership`,
      },
      {
        id: "m5",
        name: t("board.m5Name"),
        role: t("board.m5Role"),
        href: `/${locale}/about/leadership`,
      },
      {
        id: "m6",
        name: t("board.m6Name"),
        role: t("board.m6Role"),
        href: `/${locale}/about/leadership`,
      },
      {
        id: "m7",
        name: t("board.m7Name"),
        role: t("board.m7Role"),
        href: `/${locale}/about/leadership`,
      },
      {
        id: "m8",
        name: t("board.m8Name"),
        role: t("board.m8Role"),
        href: `/${locale}/about/leadership`,
      },
    ],
  };

  return (
    <div className="relative overflow-x-clip">
      <GlobalLineTrack />
      <GlobalLineBeam />
      <Navbar />

      {/* Hero */}
      <PageHero
        title={t("hero.title")}
        size="full"
        imageLabel="Abu Dhabi Chamber — About"
        imageSrc="/images/about/about-page-bg.png"
        showCrosshair
        locale={locale}
      />

      {/* Post-hero: bg-surface + z-[20] makes this layer opaque, covering the global line (z-[15]) */}
      <div className="relative z-[20] bg-surface">

      {/* Intro — animated two-column body text */}
      <TwoColumnBodySection body1={t("intro.body1")} body2={t("intro.body2")} />

      {/* From Our Chairman */}
      <ChairmanMessageSection
        eyebrow={t("chairman.eyebrow")}
        title={t("chairman.title")}
        greeting={t("chairman.greeting")}
        body={t("chairman.body")}
        highlight={t("chairman.highlight")}
        name={t("chairman.name")}
        role={t("chairman.role")}
        ctaLabel={t("chairman.readMoreCta")}
        ctaHref={`/${locale}/about/chairmans-message`}
        imageSrc="/images/arbitrateAD/leadership/leadership-ahmed-jasim-al-zaabi-5021f2.png"
      />

      {/* Vision */}
      <AboutPageVisionComponent
        eyebrow={t("vision.eyebrow")}
        body={t("vision.body")}
        bgImage="/images/about/about-vision.png"
        contentBgImage="/images/about/about-vision-content-bg.png"
      />

      {/* Our Journey */}
      <OurJourneySection
        eyebrow={t("journey.eyebrow")}
        title={t("journey.title")}
        body={t("journey.body")}
        image1Src="/images/about/about-page-02.png"
        image2Src="/images/arbitrateAD/arbitrate-about-2.png"
      />

      {/* Leadership */}
      <LeadershipGrid
        header={{
          eyebrow: t("board.eyebrow"),
          title: t("board.title"),
          body: t("board.body"),
        }}
        groups={[leadershipGroup, boardGroup]}
        ctaLabel={t("board.viewProfile")}
      />

      {/* Affiliates & Partners */}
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
    </div>
  );
}
