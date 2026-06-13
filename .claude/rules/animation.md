# Animation Rules

**Applies when:** any component uses Framer Motion.

## The one rule

**Import from `@/lib/motion`. Never inline transitions, durations, or easing curves in components.**

```ts
// ✓
import { transitions, spring, EASING, DURATION } from '@/lib/motion';
<motion.div animate={{ opacity: 1, transition: transitions.modal }} />

// ✗
<motion.div animate={{ opacity: 1 }} transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }} />
```

## Token definitions

Source of truth: `frontend/lib/motion.ts`

| Token | Type | Value |
|---|---|---|
| `EASING.out` | `[x1,y1,x2,y2]` | `[0.16, 1, 0.3, 1]` — natural deceleration (enters) |
| `EASING.in` | `[x1,y1,x2,y2]` | `[0.4, 0, 1, 1]` — fast start, fade out (exits) |
| `EASING.inOut` | `[x1,y1,x2,y2]` | `[0.4, 0, 0.2, 1]` — symmetric shift |
| `EASING.apple` | `[x1,y1,x2,y2]` | `[0.32, 0.72, 0, 1]` — premium feel; **opacity/transform only** — non-monotonic x2, causes bounce on height |
| `EASING.smooth` | `[x1,y1,x2,y2]` | `[0.25, 1, 0.5, 1]` — easeOutQuart; monotonic, zero overshoot; **safe for height/size animations** |
| `DURATION.instant` | `number` | `0.08` — micro hover fills |
| `DURATION.quick` | `number` | `0.14` — exits, icon crossfade |
| `DURATION.base` | `number` | `0.20` — toggles, standard feedback |
| `DURATION.medium` | `number` | `0.28` — panel reveals, modal enter |
| `DURATION.slow` | `number` | `0.40` — page-level, ambient |
| `transitions.hover` | object | `{ type:'tween', ease: out, duration: quick }` |
| `transitions.base` | object | `{ type:'tween', ease: out, duration: base }` |
| `transitions.modal` | object | `{ type:'tween', ease: out, duration: medium }` |
| `transitions.reveal` | object | `{ type:'tween', ease: apple, duration: slow (0.55s) }` — accordion/drawer height reveals |
| `transitions.dissolve` | object | `{ type:'tween', ease: out, duration: 0.35s }` — image crossfade exit (graceful, not a flash) |
| `transitions.exit` | object | `{ type:'tween', ease: in, duration: base (0.2s) }` |
| `spring` | object | `{ type:'spring', stiffness:400, damping:40, mass:0.8 }` |

## Asymmetric easing

Enters use `EASING.out` (decelerates into place — feels intentional). Exits use `EASING.in` (fast start — feels dismissive, not sluggish). This is the single biggest contributor to "premium feel."

**Use per-state transitions:**
```tsx
animate={{ height: 'auto', opacity: 1, transition: transitions.modal }}
exit={{ height: 0, opacity: 0, transition: transitions.exit }}
```

## What to animate

**Allowed:** `opacity`, `x`, `y`, `scale` (max 1.01 for enters), `rotate`

**Approved exceptions:**
- `height: 0 → auto` for accordions only (Framer Motion uses ResizeObserver, not CSS animation)
- Continuous loops: `ease: 'linear', repeat: Infinity` for `<MotionBeam>` and `<LogoMarquee>`. Comment inline: `// continuous loop — linear easing exception per animation rules (@/lib/motion)`

## useReducedMotion() is required

Every animated component must guard with `useReducedMotion()`:

```tsx
const reduced = useReducedMotion();
transition={reduced ? { duration: 0 } : transitions.modal}
```

For full suppression: return `null` early (see `MotionBeam`).

## Forbidden

- Bounce or overshoot — spring `stiffness < 300` or `damping < 20`
- Scale > 1.01 on hover/enter
- CSS `@keyframes` for interactive animations
- `animate-*` Tailwind utilities for interactive animations
- Animate `background-color`, `border-color`, `box-shadow` directly — use an opacity overlay instead
- Simultaneous conflicting transitions on the same element

## Common patterns

### Accordion panel
```tsx
<motion.div
  initial={{ height: 0, opacity: 0 }}
  animate={{ height: 'auto', opacity: 1, transition: reduced ? { duration: 0 } : transitions.reveal }}
  exit={{ height: 0, opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
  className="overflow-hidden"
/>
```

### Image crossfade
```tsx
<AnimatePresence mode="wait">
  <motion.div
    key={activeIndex}
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1, transition: reduced ? { duration: 0 } : transitions.modal }}
    exit={{ opacity: 0, scale: 0.98, transition: reduced ? { duration: 0 } : transitions.exit }}
    className="absolute inset-0"
  />
</AnimatePresence>
```

### Tab indicator
```tsx
<motion.div layoutId="tab-indicator" transition={reduced ? { duration: 0 } : spring} />
```

### Stagger list
```tsx
const container = { animate: { transition: { staggerChildren: 0.05 } } };
const item = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: transitions.modal },
};
```

## Scroll-reveal pattern

Every section-level block must have an entrance animation. Default to the `FadeUp` primitive for single elements; use the stagger container pattern for lists.

### FadeUp primitive (single elements)
```tsx
import FadeUp from '@/components/primitives/FadeUp';

<FadeUp delay={0.1} className="...">
  <p>Content</p>
</FadeUp>
// Pass as="section" to avoid a semantically wrong extra div wrapper

// Editorial slow rise (e.g. TimelineSection): bigger travel + transitions.reveal timing
<FadeUp as="h3" speed="slow" distance={40} delay={0.14} className="...">
  {heading}
</FadeUp>
```

`FadeUp` internally calls `useReducedMotion()`. Props:
- `as` — `div` (default) | `section` | `article` | `li` | `span` | `p` | `h2` | `h3`. Pick the semantic tag; avoids a wrapper div.
- `distance` — rise in px (default `24`); `0` = pure fade, no translate.
- `speed` — `'standard'` (default → `transitions.modal`, 0.28s) | `'slow'` (→ `transitions.reveal`, 0.75s easeOutQuart, for editorial reveals).
- `delay` — stagger offset in seconds.

Reach for `FadeUp` before hand-rolling `initial`/`whileInView`/`viewport` on a `motion.*` — it bakes in the mandated `{ once: true, margin: '-80px 0px' }` viewport and the reduced-motion guard.

### Viewport standard

All scroll-triggered `viewport` configs must use:
```ts
const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
```
- `once: true` — never re-plays on scroll-up
- `margin: '-80px 0px'` — fires 80px before the element top enters the screen; no horizontal inset
- Do NOT use `amount` instead of `margin` (`PageHero` is a legacy exception — it fires on load)

### Stagger container pattern (lists)
```tsx
// module-level
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const itemV = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };
const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

// in component
const reduced = useReducedMotion();
<motion.div variants={listV} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
  {items.map((item, i) => (
    <motion.div key={i} variants={reduced ? {} : itemV}>{item}</motion.div>
  ))}
</motion.div>
```

Recommended stagger intervals:
- `0.05s` — dense lists (StatsBar rows, card grids)
- `0.06–0.07s` — image grids (AsymmetricImageGrid, NetworkAffiliates)
- `0.08–0.09s` — large typographic elements (CTABanner, SectionHeader children)

### y-offset guide

| Context | y offset |
|---|---|
| Hero / page-level entrance | 40–60 |
| Section block entrance | 20–28 |
| Child item in stagger list | 12–18 |
| Inline caption / label | 8–12 |

Scale up the y-offset only for visually large elements (full-bleed panels, hero headings). Small elements look floaty with large y values.

### Server component rule

Framer Motion requires a client context. Any block that adds animations must include `'use client'` at line 1. Server-component pages that render an animated block remain valid — Next.js handles the boundary automatically.

## Where to browse

Live demos: `/design-system/motion` in dev. Token source: `frontend/lib/motion.ts`.
