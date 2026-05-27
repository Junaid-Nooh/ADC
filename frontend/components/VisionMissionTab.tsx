"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function VisionMissionTab() {
  const t = useTranslations("arbitratead.visionMission");
  const [active, setActive] = useState<"vision" | "mission">("vision");

  const title = active === "vision" ? t("visionTitle") : t("missionTitle");
  const body = active === "vision" ? t("visionBody") : t("missionBody");

  return (
    <section
      className="relative page-x overflow-hidden "
      style={{ 
        display: "flex",
        height: "800px",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: "72px",
        paddingBottom: "72px", 
        background:
          "url('/images/arbitrateAD/background.png') lightgray 50% / cover no-repeat",
      }}
    >
      {/* ── World map — decorative, right-anchored ── */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 pointer-events-none"
        style={{
          right: 0,
          width: "60%",
          maskImage: "linear-gradient(to right, transparent 0%, white 32%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, white 32%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/arbitrateAD/world-map.png"
          alt=""
          className="w-full object-cover"
        />
      </div>

      {/* ── Top: eyebrow + tab indicator + tab buttons ── */}
      <div className="relative z-10">
        <p className="text-[11px] uppercase tracking-[.2em] text-white/45 mb-4">
          {t("eyebrow")}
        </p>

        {/* Indicator lines — one segment per tab */}
        <div className="flex mb-5" style={{ width: "300px" }}>
          <div
            className="h-[2px] flex-1 transition-colors duration-400"
            style={{
              backgroundColor:
                active === "vision" ? "white" : "rgba(255,255,255,0.22)",
            }}
          />
          <div
            className="h-[2px] flex-1 transition-colors duration-400"
            style={{
              backgroundColor:
                active === "mission" ? "white" : "rgba(255,255,255,0.22)",
            }}
          />
        </div>

        {/* Tab buttons */}
        <div className="flex gap-8">
          <button
            onClick={() => setActive("vision")}
            className="text-[22px] font-bold transition-colors duration-300 cursor-pointer"
            style={{
              color: active === "vision" ? "white" : "rgba(255,255,255,0.28)",
            }}
          >
            {t("visionLabel")}
          </button>
          <button
            onClick={() => setActive("mission")}
            className="text-[22px] font-bold transition-colors duration-300 cursor-pointer"
            style={{
              color: active === "mission" ? "white" : "rgba(255,255,255,0.28)",
            }}
          >
            {t("missionLabel")}
          </button>
        </div>
      </div>

      {/* ── Bottom: large title left + description right ── */}
      <div className="relative z-10 flex items-end justify-between gap-12">
        <div className="max-w-[50%]">
          <h2
            key={active}
            className="text-white font-bold leading-tight"
            style={{ fontSize: "38px" }}
          >
            {title}
          </h2>
        </div>
        <div className="max-w-[36%] pb-1">
          <p
            key={active + "-body"}
            className="text-white/60 leading-relaxed"
            style={{ fontSize: "14px" }}
          >
            {body}
          </p>
        </div>
      </div>
    </section>
  );
}
