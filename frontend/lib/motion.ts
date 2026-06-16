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
  instant:   0.08,  // immediate state changes (selection, toggle)
  quick:     0.14,  // hover, focus, micro-interactions
  base:      0.2,   // default UI changes
  medium:    0.28,  // panels, sheets, popovers
  slow:      0.75,  // accordion/panel reveals — deliberate physical weight
  count:     1.2,   // numeric count-up (StatsBar) — long enough to read the tally rising
  cinematic: 2.2,   // Ken Burns depth zoom — PageHero background scale
  pathDraw:  1.8,   // SVG path-length reveal (HomeTabSection exit line)
} as const;

/**
 * Beam sweep durations — three tiers based on physical travel distance.
 * All beam animations use linear easing (continuous loop exception per animation rules).
 */
export const BEAM_DURATION = {
  local:   6,   // ≤ ~400px travel — corner beams, short fixed tracks
  section: 10,  // section-width / section-height sweeps
  global:  14,  // full-viewport crossing beams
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
  slideIn:      { type: 'tween', ease: EASING.smooth, duration: 0.9 },
  // 3-D perspective tilt entrance — content block over hero media. Heavier than modal.
  tilt:         { type: 'tween', ease: EASING.smooth, duration: 0.95 },
  // Ken Burns background scale — hero background depth zoom; imperceptibly slow.
  kenBurns:     { type: 'tween', ease: EASING.smooth, duration: DURATION.cinematic },
  // Section block slide-in — columns/panels with moderate horizontal/vertical travel.
  sectionSlide: { type: 'tween', ease: EASING.smooth, duration: 0.8 },
} as const;

// Use only when a physical interaction genuinely warrants spring (drag, swipe).
// Heavily damped — will not overshoot.
export const spring = {
  type: 'spring',
  stiffness: 400,
  damping: 40,
  mass: 0.8,
} as const;

/**
 * Stagger interval tokens — use as staggerChildren values.
 * nav: overlay items already in motion; dense: compact lists; grid: card/section lists; type: large type.
 * navExit is used with staggerDirection: -1 for the reverse cascade on nav close.
 */
export const STAGGER = {
  nav:     0.04,
  dense:   0.05,
  grid:    0.06,
  type:    0.08,
  navExit: 0.025,
} as const;

/**
 * delayChildren — head-start before first staggered child appears.
 * enter: items waiting for a parent to partially enter view (nav overlay, section fade-in).
 * panel: nested content inside a just-mounted panel (feature bullets inside accordion).
 */
export const STAGGER_DELAY = {
  enter: 0.12,
  panel: 0.20,
} as const;

/**
 * Pre-built stagger container variants — pass to variants= on the list wrapper.
 * Always pair with a staggerItem variant on each child.
 */
export const staggerContainer = {
  dense: { hidden: {}, visible: { transition: { staggerChildren: STAGGER.dense } } },
  grid:  { hidden: {}, visible: { transition: { staggerChildren: STAGGER.grid  } } },
  type:  { hidden: {}, visible: { transition: { staggerChildren: STAGGER.type  } } },
} as const;

/**
 * Pre-built stagger item variants — pass to variants= on each child element.
 * item: tight list items (12px rise) | card: card-grid items (18px) | block: large block entrances (20px).
 * All use transitions.modal for the visible transition.
 */
export const staggerItem = {
  item:  { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: transitions.modal } },
  card:  { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } },
  block: { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: transitions.modal } },
};
