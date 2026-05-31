import Image from 'next/image';
import MotionBeam from './MotionBeam';

export interface CrosshairMotifProps {
  /**
   * Locale string — used for RTL detection.
   */
  locale?: string;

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
   * Path to the star SVG placed at the intersection.
   * Pass null to render bare crosshair lines with no star.
   * Default '/svg/arbAD-star-motif.svg'
   */
  starSrc?: string | null;

  /** Width/height of the star image in CSS px. Default 56. */
  starSize?: number;

  /**
   * false (default) — vertical track is contained within the component's parent.
   * true — vertical track is very tall (200vh) so it escapes the parent bottom.
   *   The parent must NOT have overflow-hidden for the extension to render.
   *   Use this when the crosshair should span across multiple stacked sections.
   */
  extend?: boolean;

  /** Tailwind z-index class. Default 'z-20'. */
  zClass?: string;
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
  locale = 'en',
  endOffset = '15%',
  verticalCenter = '50%',
  starSrc = '/svg/arbAD-star-motif.svg',
  starSize = 56,
  extend = false,
  zClass = 'z-20',
}: CrosshairMotifProps) {
  const isRTL = locale === 'ar';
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
  ].join('');

  const maskBeamV = [
    `linear-gradient(to bottom,`,
    `  black calc(${verticalCenter} - ${half}px),`,
    `  transparent calc(${verticalCenter} - ${half}px),`,
    `  transparent calc(${verticalCenter} + ${half}px),`,
    `  black calc(${verticalCenter} + ${half}px))`,
  ].join('');

  const vHeight = extend ? '200vh' : '100%';
  const beamVTo = extend ? 'calc(200vh + 200px)' : 'calc(100% + 200px)';

  const base = `absolute ${zClass} pointer-events-none`;

  return (
    <>
      {/* ══ HORIZONTAL ══════════════════════════════════════════════════════════ */}

      {/* Animated beam — full width, masked at star gap */}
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
          to="calc(100% + 200px)"
          className="top-0 h-full w-[240px] bg-beam-h"
        />
      </div>

      {/* Static track — from start to star tip */}
      <div
        className={`${base} h-0.5 bg-white/25`}
        style={{
          top: hTop,
          insetInlineStart: 0,
          width: `calc(${starFromStart} - ${half}px)`,
        }}
      />

      {/* Static track — from star tip to end */}
      <div
        className={`${base} h-0.5 bg-white/25`}
        style={{
          top: hTop,
          insetInlineEnd: 0,
          width: `calc(${endOffset} - ${half}px)`,
        }}
      />

      {/* ══ VERTICAL ════════════════════════════════════════════════════════════ */}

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
          className="start-0 w-full h-[240px] bg-beam-v"
        />
      </div>

      {/* Static track — from top to star tip */}
      <div
        className={`${base} w-0.5 bg-white/25`}
        style={{
          insetInlineEnd: vEnd,
          top: 0,
          height: `calc(${verticalCenter} - ${half}px)`,
        }}
      />

      {/* Static track — from star tip to bottom (or 200vh if extending) */}
      <div
        className={`${base} w-0.5 bg-white/25`}
        style={{
          insetInlineEnd: vEnd,
          top: `calc(${verticalCenter} + ${half}px)`,
          height: extend ? '200vh' : `calc(${100 - parseFloat(verticalCenter)}% - ${half}px)`,
        }}
      />

      {/* ══ STAR ════════════════════════════════════════════════════════════════ */}

      {starSrc && (
        <div
          className={`${base}`}
          style={{
            width: `${starSize}px`,
            height: `${starSize}px`,
            insetBlockStart: `calc(${verticalCenter} - ${half}px)`,
            insetInlineEnd: `calc(${endOffset} - ${half}px)`,
          }}
          aria-hidden="true"
        >
          <Image
            src={starSrc}
            alt=""
            width={starSize}
            height={starSize}
            style={{ display: 'block' }}
            aria-hidden="true"
          />
        </div>
      )}
    </>
  );
}
