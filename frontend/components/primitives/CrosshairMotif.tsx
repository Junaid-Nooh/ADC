import MotionBeam from "./MotionBeam";
import StarMotif, { STAR_ON_DARK } from "./StarMotif";
import {
  CROSSHAIR_END_OFFSET,
  CROSSHAIR_STAR_SIZE,
  CROSSHAIR_TRACK_CLASS,
} from "@/lib/crosshair";

export interface CrosshairMotifProps {
  /**
   * Locale string — used for RTL detection.
   */
  locale?: string;
  showLeftHorizontal?: boolean;
  showRightHorizontal?: boolean;
  /**
   * Tailwind bg utility for the static track lines.
   * Default 'bg-white/20' — correct for dark-background sections.
   * Pass 'bg-foreground/10' for light-background sections.
   */
  trackClassName?: string;
  /**
   * Distance from the logical end edge as a simple CSS percentage (e.g. '15%').
   * In LTR this is from the right; in RTL from the left.
   * Default '15%' — crosshair sits at end-[15%].
   */
  endOffset?: string;

  /**
   * Vertical position of the horizontal line and the star, as a CSS % from the
   * container's top edge. Default '50%'.
   */
  verticalCenter?: string;

  /**
   * false — render bare crosshair lines with no star. Default true.
   */
  showStar?: boolean;

  /** Width/height of the star in CSS px. Default 56. */
  starSize?: number;

  /** Stroke colour for the star. Default 'white' (STAR_ON_DARK). */
  starStroke?: string;

  /** Stroke opacity for the star (0–1). Default 0.2 (STAR_ON_DARK). */
  starStrokeOpacity?: number;

  /**
   * false (default) — vertical track is contained within the component's parent.
   * true — vertical track is very tall (200vh) so it escapes the parent bottom.
   *   The parent must NOT have overflow-hidden for the extension to render.
   *   Use this when the crosshair should span across multiple stacked sections.
   */
  extend?: boolean;

  /** Tailwind z-index class. Default 'z-20'. */
  zClass?: string;

  /**
   * Whether to render the vertical track + animated beam. Default true.
   * Set false when the page provides a single global vertical line so this
   * component only renders horizontal tracks + star.
   */
  showVertical?: boolean;
}

/**
 * Crosshair lines + animated scan beams + optional star motif.
 *
 * Drop into any `relative` container. The motif clips to its container by default.
 * Set extend + remove overflow-hidden from the parent for the page-spanning variant
 * (vertical line continues into subsequent sections).
 *
 * Track centering: h-0.5 / w-0.5 are 2 px. Positioning them by top/insetInlineEnd
 * would place the top-left corner at the crosshair point, leaving the track 1 px
 * off-centre. Both track divs (static + beam) are offset by 1 px so their centres
 * land exactly on the crosshair lines.
 *
 * RTL-safe: logical CSS properties handle direction. The mask gradient that hides
 * the animated beam at the star uses the physical left-edge position derived from
 * endOffset + isRTL.
 */
export default function CrosshairMotif({
  locale = "en",
  endOffset = CROSSHAIR_END_OFFSET,
  verticalCenter = "50%",
  showStar = true,
  starSize = CROSSHAIR_STAR_SIZE,
  starStroke = STAR_ON_DARK.stroke,
  starStrokeOpacity = STAR_ON_DARK.strokeOpacity,
  extend = false,
  zClass = "z-20",
  showLeftHorizontal = true,
  showRightHorizontal = true,
  showVertical = true,
  trackClassName = CROSSHAIR_TRACK_CLASS,
}: CrosshairMotifProps) {
  const isRTL = locale === "ar";
  const half = starSize / 2;
  const endPct = parseFloat(endOffset);

  // Physical left-to-right star centre — used only for the beam mask gradient,
  // which must always be expressed in physical coordinates.
  const starFromLeft = isRTL ? `${endPct}%` : `${100 - endPct}%`;

  // Logical distance of the star from the START edge — same in LTR and RTL.
  const starFromStart = `${100 - endPct}%`; // e.g. '85%'

  // h-0.5 = 2 px tall; offset by 1 px so the track centre lands on verticalCenter.
  const hTop = `calc(${verticalCenter} - 1px)`;

  // w-0.5 = 2 px wide; offset 1 px toward the end so the track centre lands on endOffset.
  // insetInlineEnd: calc(endOffset - 1px) shifts the right edge 1 px further from the end,
  // centering the 2 px width on the endOffset axis.
  const vEnd = `calc(${endOffset} - 1px)`;

  // Masks hide the animated beam at the star's bounding box so it doesn't
  // flash through the star's transparent fill.
  const maskBeamH = [
    `linear-gradient(to right,`,
    `  black calc(${starFromLeft} - ${half}px),`,
    `  transparent calc(${starFromLeft} - ${half}px),`,
    `  transparent calc(${starFromLeft} + ${half}px),`,
    `  black calc(${starFromLeft} + ${half}px))`,
  ].join("");

  const maskBeamV = [
    `linear-gradient(to bottom,`,
    `  black calc(${verticalCenter} - ${half}px),`,
    `  transparent calc(${verticalCenter} - ${half}px),`,
    `  transparent calc(${verticalCenter} + ${half}px),`,
    `  black calc(${verticalCenter} + ${half}px))`,
  ].join("");

  const vHeight = extend ? "200vh" : "100%";
  // Use viewport units so the beam always sweeps the full visible length regardless
  // of the element's own dimensions (calc(100%) would only be the beam's 60px width).
  const beamVTo = extend ? "calc(200vh + 200px)" : "calc(100vh + 200px)";

  const base = `absolute ${zClass} pointer-events-none`;

  return (
    <>
      {/* ══ HORIZONTAL ══════════════════════════════════════════════════════════ */}

      {/* Animated beam — full width, masked at star gap */}
      {showLeftHorizontal && showRightHorizontal && (
        <div
          className={`${base} h-0.5 overflow-hidden`}
          style={{
            top: hTop,
            insetInlineStart: 0,
            insetInlineEnd: 0,
            maskImage: maskBeamH,
            WebkitMaskImage: maskBeamH,
          }}
        >
          <MotionBeam
            axis="x"
            from={-200}
            to="calc(100vw + 200px)"
            duration={1.5}
            className="top-0 h-full w-15"
            style={{
              background:
                "linear-gradient(to right, transparent, white 50%, transparent)",
            }}
          />
        </div>
      )}
      {/* Static track — from start to star tip */}
      {showLeftHorizontal && (
        <div
          className={`${base} h-0.5 ${trackClassName}`}
          style={{
            top: hTop,
            insetInlineStart: 0,
            width: `calc(${starFromStart} - ${half}px)`,
          }}
        />
      )}

      {/* Static track — from star tip to end */}
      {showRightHorizontal && (
        <div
          className={`${base} h-0.5 ${trackClassName}`}
          style={{
            top: hTop,
            insetInlineEnd: 0,
            width: `calc(${endOffset} - ${half}px)`,
          }}
        />
      )}

      {/* ══ VERTICAL ════════════════════════════════════════════════════════════ */}

      {showVertical && (
        <>
          {/* Animated beam — full height (or extended), masked at star gap */}
          <div
            className={`${base} w-0.5 overflow-hidden`}
            style={{
              insetInlineEnd: vEnd,
              top: 0,
              height: vHeight,
              maskImage: maskBeamV,
              WebkitMaskImage: maskBeamV,
            }}
          >
            <MotionBeam
              axis="y"
              from={-200}
              to={beamVTo}
              duration={1.5}
              className="start-0 w-full h-15"
              style={{
                background:
                  "linear-gradient(to bottom, transparent, white 50%, transparent)",
              }}
            />
          </div>

          {/* Static track — from top to star tip */}
          <div
            className={`${base} w-0.5 ${trackClassName}`}
            style={{
              insetInlineEnd: vEnd,
              top: 0,
              height: `calc(${verticalCenter} - ${half}px)`,
            }}
          />

          {/* Static track — from star tip to bottom (or 200vh if extending) */}
          <div
            className={`${base} w-0.5 ${trackClassName}`}
            style={{
              insetInlineEnd: vEnd,
              top: `calc(${verticalCenter} + ${half}px)`,
              height: extend
                ? "200vh"
                : `calc(${100 - parseFloat(verticalCenter)}% - ${half}px)`,
            }}
          />
        </>
      )}

      {/* ══ STAR ════════════════════════════════════════════════════════════════ */}

      {showStar && (
        <div
          className={`${base}`}
          data-global-line-star="true"
          style={{
            width: `${starSize}px`,
            height: `${starSize}px`,
            insetBlockStart: `calc(${verticalCenter} - ${half}px)`,
            insetInlineEnd: `calc(${endOffset} - ${half}px)`,
          }}
          aria-hidden="true"
        >
          <StarMotif size={starSize} stroke={starStroke} strokeOpacity={starStrokeOpacity} />
        </div>
      )}
    </>
  );
}
