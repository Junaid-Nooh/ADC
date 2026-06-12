'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

type Variant = 'dark' | 'brand' | 'light';

interface Stat {
  label: string;
  value: string;
  desc?: string;
}

interface StatsBarProps {
  stats: Stat[];
  variant?: Variant;
  layout?: 'grid' | 'editorial';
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

const listV = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05 } },
};
const statV = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};

export default function StatsBar({ stats, variant = 'dark', layout = 'grid', ariaLabel }: StatsBarProps) {
  const reduced = useReducedMotion();

  if (layout === 'editorial') {
    return (
      <section className="page-x section-y-md" aria-label={ariaLabel}>
        <motion.div
          className="border-b border-divider"
          variants={listV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="grid grid-cols-3 gap-40 py-8 items-center border-t border-divider"
              variants={reduced ? {} : statV}
            >
              <p className="text-body-md text-foreground-subtle">{stat.label}</p>
              <div className="col-span-2">
                <p className="text-display-jumbo font-light whitespace-pre-line text-foreground">{stat.value}</p>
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
        variants={listV}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
      >
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            className="px-8 first:ps-0 last:pe-0"
            variants={reduced ? {} : statV}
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
