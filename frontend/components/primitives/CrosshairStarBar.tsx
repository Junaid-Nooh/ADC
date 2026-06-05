import Image from "next/image";
import {
  CROSSHAIR_END_OFFSET,
  CROSSHAIR_RIGHT_TRACK_W,
  CROSSHAIR_STAR_HALF,
  CROSSHAIR_STAR_SIZE,
  CROSSHAIR_STAR_SRC,
  CROSSHAIR_TRACK_CLASS,
} from "@/lib/crosshair";

interface CrosshairStarBarProps {
  /**
   * "bar"  — renders as a React fragment: [flex-1 connector] + [star] + [right track].
   *          Place after flex content in a flex row; no wrapper div added.
   * "star" — renders only the star, absolutely positioned at CROSSHAIR_END_OFFSET
   *          from the logical end. Suitable for section overlays.
   */
  variant?: "bar" | "star";
  /** Tailwind class for track colour. Default: CROSSHAIR_TRACK_CLASS ("bg-white/20"). */
  trackClass?: string;
  /** Star SVG path. Default: CROSSHAIR_STAR_SRC. */
  starSrc?: string;
  /** Star size in px. Default: CROSSHAIR_STAR_SIZE (56). */
  starSize?: number;
  /**
   * "star" variant only — vertical centre as a CSS percentage from the container
   * top (e.g. "50%"). Default: "50%" (vertically centred).
   */
  verticalCenter?: string;
}

export default function CrosshairStarBar({
  variant = "bar",
  trackClass = CROSSHAIR_TRACK_CLASS,
  starSrc = CROSSHAIR_STAR_SRC,
  starSize = CROSSHAIR_STAR_SIZE,
  verticalCenter = "50%",
}: CrosshairStarBarProps) {
  const half = starSize / 2;

  if (variant === "star") {
    return (
      <div
        data-global-line-star="true"
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          width: `${starSize}px`,
          height: `${starSize}px`,
          insetInlineEnd: `calc(${CROSSHAIR_END_OFFSET} - ${half}px)`,
          insetBlockStart: `calc(${verticalCenter} - ${half}px)`,
        }}
      >
        <Image src={starSrc} alt="" width={starSize} height={starSize} style={{ display: "block" }} aria-hidden="true" />
      </div>
    );
  }

  // "bar" variant — fragment, no wrapper
  return (
    <>
      {/* Connector — fills remaining flex space between left content and the star */}
      <div className={`h-0.5 flex-1 ${trackClass}`} aria-hidden="true" />

      {/* Star motif at CROSSHAIR_END_OFFSET */}
      <div
        data-global-line-star="true"
        className="shrink-0"
        style={{ width: `${starSize}px`, height: `${starSize}px` }}
        aria-hidden="true"
      >
        <Image src={starSrc} alt="" width={starSize} height={starSize} style={{ display: "block" }} aria-hidden="true" />
      </div>

      {/* Right track — from star tip to logical end edge */}
      <div
        className={`h-0.5 shrink-0 ${trackClass}`}
        style={{ width: CROSSHAIR_RIGHT_TRACK_W }}
        aria-hidden="true"
      />
    </>
  );
}
