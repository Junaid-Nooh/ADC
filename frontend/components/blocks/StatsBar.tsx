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

const BG: Record<Variant, string> = {
  dark: 'bg-foreground text-surface',
  brand: 'bg-brand text-surface',
  light: 'bg-scrim-5 border-y border-divider text-foreground',
};

const DIVIDER: Record<Variant, string> = {
  dark: 'divide-surface/10',
  brand: 'divide-surface/20',
  light: 'divide-divider',
};

const LABEL: Record<Variant, string> = {
  dark: 'text-surface/40',
  brand: 'text-surface/60',
  light: 'text-foreground-subtle',
};

const DESC: Record<Variant, string> = {
  dark: 'text-surface/40',
  brand: 'text-surface/60',
  light: 'text-foreground-subtle',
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

  return (
    <section className={`relative page-x py-16 ${BG[variant]}`} aria-label={ariaLabel}>
      <motion.div
        className={`grid grid-cols-2 md:grid-cols-4 divide-x ${DIVIDER[variant]}`}
        variants={staggerContainer.dense}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="px-8 first:ps-0 last:pe-0"
            variants={reduced ? {} : staggerItem.card}
          >
            <p className={`text-ui-md uppercase tracking-widest ${LABEL[variant]} mb-2`}>{stat.label}</p>
            <p className="text-display-1 font-medium whitespace-pre-line">{stat.value}</p>
            {stat.desc && <p className={`text-body-sm ${DESC[variant]} mt-1`}>{stat.desc}</p>}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
