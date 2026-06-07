'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';
import type { CSSProperties } from 'react';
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
  duration = 6,
  delay = 0,
  className = '',
  style,
}: MotionBeamProps) {
  const reducedMotion = useReducedMotion();
  // Mount guard: server renders null; client initial render matches; beam appears after hydration.
  // Prevents mismatch when useReducedMotion() returns null on server but true on client.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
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
