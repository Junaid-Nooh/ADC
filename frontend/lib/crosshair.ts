// Shared crosshair design constants.
// Every component that draws the 15%-from-end vertical/horizontal line or the
// star motif imports from here — no more copy-pasted "must match CrosshairMotif" comments.

export const CROSSHAIR_END_OFFSET = "15%";
export const CROSSHAIR_STAR_SIZE = 56; // px — standard 4-pointed white/gold star
export const CROSSHAIR_STAR_HALF = CROSSHAIR_STAR_SIZE / 2; // 28
export const CROSSHAIR_TRACK_CLASS = "bg-white/20"; // both vertical + horizontal tracks

// ── Derived CSS values ────────────────────────────────────────────────────────

// Centers a 2 px (w-0.5 / h-0.5) track on the 15% axis.
export const CROSSHAIR_TRACK_INSET = `calc(${CROSSHAIR_END_OFFSET} - 1px)`;

// Centers the star (STAR_SIZE × STAR_SIZE) on the 15% axis.
export const CROSSHAIR_STAR_INSET = `calc(${CROSSHAIR_END_OFFSET} - ${CROSSHAIR_STAR_HALF}px)`;

// Width of the right-side track segment: from the star's tip to the logical end edge.
export const CROSSHAIR_RIGHT_TRACK_W = `calc(${CROSSHAIR_END_OFFSET} - ${CROSSHAIR_STAR_HALF}px)`;

// Content end inset — the canonical "stop at the line" value. A content column
// (carousel rail, nav arrows, a service-info row) padded by this on the end side
// stops at the star's left tip, just shy of the vertical line, leaving the star +
// right track in a clean gutter. Apply as `paddingInlineEnd` / `insetInlineEnd` on
// any block that should align to the crosshair line, paired with `page-x-start`.
export const CROSSHAIR_CONTENT_INSET = `calc(${CROSSHAIR_END_OFFSET} + ${CROSSHAIR_STAR_HALF}px)`;
