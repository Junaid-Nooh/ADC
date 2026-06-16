'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { DURATION, EASING, staggerContainer, staggerItem } from '@/lib/motion';

type Variant = 'dark' | 'brand' | 'light';

/** Split "150K+" → { prefix:'', target:150, suffix:'K+' } for count-up. */
function parseStat(value: string): { prefix: string; target: number | null; suffix: string } {
  const m = value.match(/^(\D*)(\d[\d,]*)(.*)$/);
  if (!m) return { prefix: '', target: null, suffix: value };
  return { prefix: m[1], target: Number(m[2].replace(/,/g, '')), suffix: m[3] };
}

/** Counts the numeric part up from zero when scrolled into view (static under reduced motion). */
function CountUpValue({ value, className }: { value: string; className: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px 0px' });
  const { prefix, target, suffix } = parseStat(value);
  const [display, setDisplay] = useState(
    target === null || reduced ? value : `${prefix}0${suffix}`,
  );

  useEffect(() => {
    if (target === null || reduced || !inView) return;
    const controls = animate(0, target, {
      duration: DURATION.count,
      ease: EASING.out,
      onUpdate: (v) => setDisplay(`${prefix}${Math.round(v).toLocaleString()}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, target, reduced, prefix, suffix]);

  return (
    <p ref={ref} className={className}>
      {display}
    </p>
  );
}

interface Stat {
  label: string;
  value: string;
  desc?: string;
  /** Opt-in animated count-up. Use only for numbers ≥ 3 digits that convey scale (not years). */
  animated?: boolean;
}

interface StatsBarProps {
  stats: Stat[];
  variant?: Variant;
  layout?: 'grid' | 'editorial' | 'centered';
  ariaLabel?: string;
}

// Accent cell background for the grid layout (first stat gets this treatment)
const ACCENT_BG: Record<Variant, string> = {
  dark:  'bg-foreground',
  brand: 'bg-brand',
  light: 'bg-scrim-5',
};

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;


export default function StatsBar({ stats, variant = 'dark', layout = 'grid', ariaLabel }: StatsBarProps) {
  const reduced = useReducedMotion();

  if (layout === 'centered') {
    return (
      <section className="page-x section-y-md" aria-label={ariaLabel}>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-8 text-center"
          variants={staggerContainer.dense}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center"
              variants={reduced ? {} : staggerItem.card}
            >
              <CountUpValue
                value={stat.value}
                className="text-display-jumbo font-light leading-none text-foreground whitespace-pre-line"
              />
              <p className="text-body-md text-foreground-subtle mt-4">{stat.label}</p>
              {stat.desc && (
                <p className="text-body-sm text-foreground-muted mt-1 max-w-xs">{stat.desc}</p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>
    );
  }

  if (layout === 'editorial') {
    return (
      <section className="page-x section-y-md" aria-label={ariaLabel}>
        <motion.div
          className="border-b border-divider"
          variants={staggerContainer.dense}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="grid grid-cols-3 gap-40 py-8 items-center border-t border-divider"
              variants={reduced ? {} : staggerItem.card}
            >
              <p className="text-body-md text-foreground-subtle">{stat.label}</p>
              <div className="col-span-2">
                {stat.animated ? (
                  <CountUpValue value={stat.value} className="text-display-jumbo font-light whitespace-pre-line text-foreground" />
                ) : (
                  <p className="text-display-jumbo font-light whitespace-pre-line text-foreground">{stat.value}</p>
                )}
                {stat.desc && <p className="text-body-sm text-foreground-muted mt-2">{stat.desc}</p>}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    );
  }

  // grid layout — ruled horizontal band: dark/brand accent on the first stat, light cells for the rest.
  // Mobile: stacks vertically with border-t separators.
  // Desktop: N equal columns with border-s separators between cells.
  const COLS: Record<number, string> = {
    2: 'lg:grid-cols-2',
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
    5: 'lg:grid-cols-5',
  };
  const gridCols = COLS[stats.length] ?? 'lg:grid-cols-4';

  return (
    <section className="page-x section-y-sm" aria-label={ariaLabel}>
      <motion.div
        className={`grid grid-cols-1 ${gridCols} border-t border-divider`}
        variants={staggerContainer.dense}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {stats.map((stat, i) => {
          const isAccent = i === 0;
          const accentDark = isAccent && variant !== 'light';
          const numColor  = accentDark ? 'text-surface'         : 'text-foreground';
          const descColor = accentDark ? 'text-surface/70'      : 'text-foreground-muted';
          const description = stat.desc ?? stat.label;

          return (
            <motion.div
              key={i}
              className={[
                'flex flex-col gap-4 p-8 lg:p-10',
                isAccent ? ACCENT_BG[variant] : '',
                i > 0 ? 'border-t border-divider lg:border-t-0 lg:border-s' : '',
              ].filter(Boolean).join(' ')}
              variants={reduced ? {} : staggerItem.card}
            >
              <CountUpValue
                value={stat.value}
                className={`text-display-0 lg:text-display-jumbo font-bold leading-none ${numColor}`}
              />
              {description && (
                <p className={`text-body-md font-light ${descColor}`}>{description}</p>
              )}
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
