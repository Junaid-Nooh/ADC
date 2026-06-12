'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';
import IconArrow from '../IconArrow';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

type Variant = 'dark' | 'brand' | 'light';

interface NewsletterBlockProps {
  eyebrow?: string;
  title: string;
  body?: string;
  placeholder: string;
  ariaLabel?: string;
  submitAriaLabel: string;
  variant?: Variant;
}

const BG: Record<Variant, string> = {
  dark: 'bg-foreground text-surface',
  brand: 'bg-brand text-surface',
  light: 'bg-surface text-foreground border-y border-divider',
};

const FIELD: Record<Variant, string> = {
  dark: 'border-surface/25 bg-surface/10 text-surface placeholder:text-surface/50',
  brand: 'border-surface/25 bg-scrim-10 text-surface placeholder:text-surface/50',
  light: 'border-divider bg-surface text-foreground placeholder:text-foreground-subtle',
};

const ARROW_BTN: Record<Variant, string> = {
  dark: 'border-surface/30 text-surface',
  brand: 'border-surface/30 text-surface',
  light: 'border-divider text-foreground',
};

export default function NewsletterBlock({
  eyebrow,
  title,
  body,
  placeholder,
  ariaLabel = 'Email address',
  submitAriaLabel,
  variant = 'brand',
}: NewsletterBlockProps) {
  const reduced = useReducedMotion();
  const eyebrowColor = variant === 'light' ? 'text-foreground-subtle' : 'text-surface/50';
  const bodyColor = variant === 'light' ? 'text-foreground-muted' : 'text-surface/70';

  return (
    <motion.section
      className={`page-x section-y-md ${BG[variant]}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0 } : transitions.modal}
      viewport={VIEWPORT}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          {eyebrow && (
            <p className={`text-ui-md uppercase tracking-[.14em] mb-4 ${eyebrowColor}`}>{eyebrow}</p>
          )}
          <h2 className="text-display-1">{title}</h2>
          {body && <p className={`text-body-lg font-light mt-4 ${bodyColor}`}>{body}</p>}
        </div>
        <form
          className={`border rounded-pill px-5 py-4 flex items-center justify-between ${FIELD[variant]}`}
          onSubmit={(e) => e.preventDefault()}
        >
          <label className="sr-only" htmlFor="newsletter-email">{ariaLabel}</label>
          <input
            id="newsletter-email"
            type="email"
            placeholder={placeholder}
            aria-label={ariaLabel}
            className="bg-transparent flex-1 text-body-lg outline-none"
          />
          <button
            type="submit"
            aria-label={submitAriaLabel}
            className={`w-9 h-9 border rounded-btn flex items-center justify-center ${ARROW_BTN[variant]}`}
          >
            <IconArrow direction="end" />
          </button>
        </form>
      </div>
    </motion.section>
  );
}
