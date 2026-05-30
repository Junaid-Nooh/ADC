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

## Where to browse

Live demos: `/design-system/motion` in dev. Token source: `frontend/lib/motion.ts`.
