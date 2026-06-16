# Animation Backlog

**Shipped in `feat/anim-normalization`:** beam normalization, LogoLoop, BlurText, ShinyText,
SpotlightCard primitive + wiring (ServiceCard, EditorialCard, KeyStrengthsSection glass panel),
AnimatedList stagger (Accordion/FAQ, KeyStrengthsSection accordion items), CountUp opt-in for
StatsBar editorial.

---

## Deferred — unblocked, ready to build

### Magnetic Button
**What it looks like:** A CTA button visibly drifts toward the cursor as the cursor enters an
~80px proximity zone around it. On mouse-leave, it snaps back with a spring. The effect
communicates responsiveness without clicking — a micro-pull that amplifies intent at the moment
the user is about to commit.

**Where to apply:** `<PageHero>` primary CTA, `<AffiliateHeroSection>` CTA,
`<ClosingCTASection>`. Do **not** apply to form submit buttons (precision-click expectation).

**Implementation:**
- New primitive: `frontend/components/primitives/MagneticButton.tsx`
- Wrap any `<Button>` children — pass-through for all Button props
- `onMouseMove` → compute delta from element centre → Framer Motion `x`/`y` motion values
- `useReducedMotion()` guard: skip the translate, still renders the button normally
- Spring snap-back on `onMouseLeave` (use `spring` token from `@/lib/motion`)
- RTL: x-delta sign is direction-agnostic; no adjustment needed

---

### GradualBlur (scroll-reveal blur)
**What it looks like:** Long editorial text containers (Chairman Message, TwoColumnBodySection)
start blurred (`blur(12px)`) when below the fold. As the section scrolls into view, the blur
progressively sharpens to zero over ~0.75s. The inverse of BlurText — it's the *container*,
not the text — so it works with any child content.

**Where to apply:** Long-form prose sections where the full text hitting at once feels heavy.

**Implementation:**
- New primitive: `frontend/components/primitives/GradualBlur.tsx`
- `IntersectionObserver` trigger → `useMotionValue(blur)` → `useTransform`
- Filter: `blur(12px)` → `blur(0px)` using `EASING.smooth` over `DURATION.slow`
- `useReducedMotion()` guard: render children immediately at `blur(0px)`
- Separate wrapper, not a `BlurText` option — composable with any child

---

## Deferred — blocked on external decision

### TrueFocus
**What it looks like:** A headline phrase cycles through its keywords one at a time. The focused
word is sharp at full opacity; the surrounding words are blurred and dim. Each cycle crossfades
from one word to the next (0.28s, `EASING.out`), pausing on each word for a configurable
duration. Creates a rhythmic editorial "spotlight on a word" effect — high impact on large
display type.

**Where to apply:** `HomeTabSection` headline, `<PageHero>` on the main landing.

**Blocker:** The home hero copy must be restructured into `prefix + [word array] + suffix` before
this can be wired. Words need editorial approval (e.g. ["excellence", "integrity", "innovation"]).

**Implementation (when unblocked):**
- New primitive: `frontend/components/primitives/TrueFocus.tsx`
- Port from ReactBits; uses Framer Motion for blur+opacity word crossfade
- Props: `words: string[]`, `focusDuration: number`, `blurAmount: number`
- `useReducedMotion()`: render all words at full opacity, no cycling
