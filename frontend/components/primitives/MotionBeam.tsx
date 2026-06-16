'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import { BEAM_DURATION } from '@/lib/motion';
// continuous loop — linear easing exception per animation rules (@/lib/motion)

interface MotionBeamProps {
  /** 'x' for horizontal scan, 'y' for vertical scan */
  axis: 'x' | 'y';
  from: number | string;
  to: number | string;
  duration?: number;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Animated brand-blue scan beam. Place inside an `overflow-hidden` container.
 * Respects prefers-reduced-motion — renders nothing when motion is reduced.
 *
 * Gradient class:
 *   axis="x" → add `bg-beam-h`  (left-to-right gradient)
 *   axis="y" → add `bg-beam-v`  (top-to-bottom gradient)
 */
export default function MotionBeam({
  axis,
  from,
  to,
  duration = BEAM_DURATION.local,
  delay = 0,
  className = '',
  style,
}: MotionBeamProps) {
  const reducedMotion = useReducedMotion();
  // useSyncExternalStore SSR guard: server snapshot → false, client snapshot → true.
  // Avoids setState-in-effect and eliminates the hydration mismatch from useReducedMotion().
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  if (!mounted || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className={`absolute pointer-events-none ${className}`}
      initial={{ [axis]: from }}
      animate={{ [axis]: to }}
      transition={{ duration, ease: 'linear', repeat: Infinity, delay }}
      style={style}
    />
  );
}
