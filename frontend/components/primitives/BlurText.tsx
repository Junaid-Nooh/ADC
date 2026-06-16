'use client';
// ReactBits BlurText — ported to TypeScript with ADC motion token defaults.
// Blur-to-focus word/character reveal on scroll entry. Replaces plain opacity+y stagger.
import { type Easing, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, useMemo } from 'react';
import { EASING, DURATION } from '@/lib/motion';

// ── Types ─────────────────────────────────────────────────────────────────────

type AnimateFrom = { filter?: string; opacity?: number; y?: number };
type AnimateTo   = AnimateFrom[];

export interface BlurTextProps {
  text: string;
  className?: string;
  animateBy?: 'words' | 'characters';
  direction?: 'top' | 'bottom';
  /** Milliseconds between each word/character. Default 80ms. */
  delay?: number;
  /** Seconds before the first word starts, for sequencing multiple BlurTexts. Default 0. */
  startDelay?: number;
  /** Duration of each animation step in seconds. Default DURATION.medium (0.28). */
  stepDuration?: number;
  /** Framer Motion easing. Default EASING.out. */
  easing?: Easing;
  /** IntersectionObserver rootMargin. Default '-80px'. */
  rootMargin?: string;
  threshold?: number;
  animationFrom?: AnimateFrom;
  animationTo?: AnimateTo;
  onAnimationComplete?: () => void;
}

// ── Internal helpers ──────────────────────────────────────────────────────────

type KeyframeValue = string | number;

function buildKeyframes(from: AnimateFrom, steps: AnimateTo) {
  const keys = new Set([...Object.keys(from), ...steps.flatMap(s => Object.keys(s))]) as Set<keyof AnimateFrom>;
  const keyframes: Record<string, KeyframeValue[]> = {};
  keys.forEach(k => {
    const fromVal  = from[k];
    const stepVals = steps.map(s => s[k]);
    // Only include this key if all values are defined
    if (fromVal === undefined || stepVals.some(v => v === undefined)) return;
    keyframes[k] = [fromVal as KeyframeValue, ...(stepVals as KeyframeValue[])];
  });
  return keyframes;
}

// ── Component ─────────────────────────────────────────────────────────────────

// Mutable copy of EASING.out — Framer Motion requires mutable arrays for easing.
const DEFAULT_EASING = [...EASING.out] as [number, number, number, number];

export default function BlurText({
  text = '',
  className,
  animateBy = 'words',
  direction = 'bottom',
  delay = 80,
  startDelay = 0,
  stepDuration = DURATION.medium,
  easing = DEFAULT_EASING,
  rootMargin = '-80px',
  threshold = 0.1,
  animationFrom,
  animationTo,
  onAnimationComplete,
}: BlurTextProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const defaultFrom = useMemo<AnimateFrom>(
    () =>
      direction === 'top'
        ? { filter: 'blur(10px)', opacity: 0, y: -24 }
        : { filter: 'blur(10px)', opacity: 0, y: 24 },
    [direction],
  );

  const defaultTo = useMemo<AnimateTo>(
    () => [
      { filter: 'blur(4px)', opacity: 0.5, y: direction === 'top' ? 4 : -4 },
      { filter: 'blur(0px)', opacity: 1, y: 0 },
    ],
    [direction],
  );

  const from = animationFrom ?? defaultFrom;
  const to   = animationTo   ?? defaultTo;
  const stepCount     = to.length + 1;
  const totalDuration = stepDuration * (stepCount - 1);
  const times = Array.from({ length: stepCount }, (_, i) =>
    stepCount === 1 ? 0 : i / (stepCount - 1),
  );
  const elements = animateBy === 'words' ? text.split(' ') : text.split('');

  // Static render under reduced motion
  if (reduced) return <p className={className}>{text}</p>;

  // flex + columnGap provides word spacing reliably — CSS collapses text-node spaces in flex containers
  const gapStyle = animateBy === 'words'
    ? { display: 'flex' as const, flexWrap: 'wrap' as const, columnGap: '0.3em', rowGap: '0.15em' }
    : { display: 'flex' as const, flexWrap: 'wrap' as const };

  return (
    <p ref={ref} className={className} style={gapStyle}>
      {elements.map((segment, index) => {
        const animateKeyframes = inView ? buildKeyframes(from, to) : undefined;
        return (
          <motion.span
            key={index}
            className="inline-block will-change-[transform,filter,opacity]"
            initial={from}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            animate={animateKeyframes as any}
            // multi-keyframe inline — no named token covers per-word stagger delay or times array; exception per animation rules (@/lib/motion)
            transition={{
              duration: totalDuration,
              times,
              ease: easing,
              delay: startDelay + (index * delay) / 1000,
            }}
            onAnimationComplete={index === elements.length - 1 ? onAnimationComplete : undefined}
          >
            {segment}
          </motion.span>
        );
      })}
    </p>
  );
}
