/**
 * Motion token source of truth.
 * Import from here everywhere — never define transitions inline in components.
 * See .claude/rules/animation.md for the full rule set.
 */

export const EASING = {
  out:    [0.16, 1, 0.3, 1],   // default for entrances (Linear's signature)
  in:     [0.4, 0, 1, 1],      // exits
  inOut:  [0.4, 0, 0.2, 1],    // return trips
  apple:  [0.32, 0.72, 0, 1],  // subtle spring feel — opacity/transform only; NOT for height
  smooth: [0.25, 1, 0.5, 1],   // easeOutQuart — monotonic, zero overshoot; safe for height/size
} as const;

export const DURATION = {
  instant: 0.08,  // immediate state changes (selection, toggle)
  quick:   0.14,  // hover, focus, micro-interactions
  base:    0.2,   // default UI changes
  medium:  0.28,  // panels, sheets, popovers
  slow:    0.75,  // accordion/panel reveals — deliberate physical weight
  count:   1.2,   // numeric count-up (StatsBar) — long enough to read the tally rising
} as const;

export const transitions = {
  hover:    { type: 'tween', ease: EASING.out,   duration: DURATION.quick  },
  base:     { type: 'tween', ease: EASING.out,   duration: DURATION.base   },
  modal:    { type: 'tween', ease: EASING.out,   duration: DURATION.medium },
  // Accordion / drawer panel reveal — smooth (easeOutQuart) for height; apple would bounce.
  reveal:   { type: 'tween', ease: EASING.smooth, duration: DURATION.slow  },
  // Image crossfade exit — graceful dissolve. Longer than exit so images overlap cleanly.
  dissolve: { type: 'tween', ease: EASING.out,   duration: 0.55            },
  // Panel close / dismiss — still faster than open, but not a snap.
  exit:     { type: 'tween', ease: EASING.in,    duration: 0.35            },
  // Accordion swap — symmetric inOut, matched open/close duration eliminates the
  // "pushed then snaps back" artefact caused by mismatched open/close timings.
  // Height-only (no opacity) for a clean panel-slide feel.
  accordionSwap: { type: 'tween', ease: EASING.inOut, duration: 0.4 },
  // Drawer / off-canvas panel slide — slightly longer than modal to convey physical travel.
  drawer: { type: 'tween', ease: EASING.out, duration: 0.32 },
  // Mega nav panel enter — apple easing for premium feel; opacity/transform only (no height).
  panel:  { type: 'tween', ease: EASING.apple, duration: DURATION.medium },
  // Full-screen nav overlay — fade + soft 20px drop; apple easing; conveys presence, not theatrical travel.
  navSlide: { type: 'tween', ease: EASING.apple, duration: 0.36 },
  // Full-screen nav overlay exit — rockets up through full viewport; inverse of navSlide.
  navSlideExit: { type: 'tween', ease: EASING.in, duration: 0.38 },
  // Per-item stagger exit for nav section list — quick snap dismiss.
  navItemExit: { type: 'tween', ease: EASING.in, duration: DURATION.quick },
  // Cinematic SVG line-draw (pathLength) for signature section beams — slow, monotonic.
  draw:    { type: 'tween', ease: EASING.smooth, duration: 1.6 },
  // Cinematic column / panel slide-in for signature sections — heavier travel than modal.
  slideIn: { type: 'tween', ease: EASING.smooth, duration: 0.9 },
} as const;

// Use only when a physical interaction genuinely warrants spring (drag, swipe).
// Heavily damped — will not overshoot.
export const spring = {
  type: 'spring',
  stiffness: 400,
  damping: 40,
  mass: 0.8,
} as const;
