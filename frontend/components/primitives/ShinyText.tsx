'use client';
// ReactBits ShinyText — ported to TypeScript with ADC motion token defaults.
// Metallic shine sweep via backgroundPosition animation. Works on any text node.
import { motion, useMotionValue, useAnimationFrame, useTransform, useReducedMotion } from 'framer-motion';

export interface ShinyTextProps {
  text: string;
  /** Base text color (CSS value or var()). Default: var(--color-foreground-muted). */
  color?: string;
  /** Shine highlight color. Default: var(--color-foreground). */
  shineColor?: string;
  /** Sweep angle in degrees. Default: 120. */
  spread?: number;
  /** Seconds for one sweep cycle. Default: 3. */
  speed?: number;
  /** Seconds before the sweep loop starts. Default: 2. */
  delay?: number;
  /** Ping-pong instead of looping. Default: false. */
  yoyo?: boolean;
  /** Pause shine while hovering. Default: false. */
  pauseOnHover?: boolean;
  /** Reverse sweep direction. Default: false. */
  direction?: 'left' | 'right';
  className?: string;
}

export default function ShinyText({
  text,
  color = 'var(--color-foreground-muted)',
  shineColor = 'var(--color-foreground)',
  spread = 120,
  speed = 3,
  delay = 2,
  yoyo = false,
  pauseOnHover = false,
  direction = 'right',
  className,
}: ShinyTextProps) {
  const reduced = useReducedMotion();
  const progress = useMotionValue(0);
  const hovered = useMotionValue(false);

  // Map 0→100 progress to backgroundPosition string
  const backgroundPosition = useTransform(progress, (p: number) => {
    const pos = direction === 'right'
      ? `${150 - p * 2}% center`
      : `${-50 + p * 2}% center`;
    return pos;
  });

  useAnimationFrame((t) => {
    if (reduced) return;
    if (pauseOnHover && hovered.get()) return;

    // t is milliseconds since mount
    const delayMs = delay * 1000;
    const elapsed = Math.max(0, t - delayMs);
    const cycleMs = speed * 1000;
    const raw = (elapsed % cycleMs) / cycleMs * 100; // 0..100

    if (yoyo) {
      const cycle2 = (elapsed % (cycleMs * 2)) / cycleMs * 100; // 0..200
      progress.set(cycle2 <= 100 ? cycle2 : 200 - cycle2);
    } else {
      progress.set(raw);
    }
  });

  const gradient = `linear-gradient(${spread}deg, ${color} 0%, ${color} 40%, ${shineColor} 50%, ${color} 60%, ${color} 100%)`;

  return (
    <motion.span
      className={`inline-block ${className ?? ''}`}
      style={reduced ? { color } : {
        backgroundImage: gradient,
        backgroundSize: '200% auto',
        backgroundClip: 'text',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundPosition,
      }}
      onHoverStart={() => hovered.set(true)}
      onHoverEnd={() => hovered.set(false)}
    >
      {text}
    </motion.span>
  );
}
