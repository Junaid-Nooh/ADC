'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;
const listV = { hidden: {}, visible: { transition: { staggerChildren: 0.06 } } };
const itemV = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: transitions.modal } };

export interface ReceiptStep {
  label: string;
}

interface ReceiptPanelProps {
  /** Small label above the selection, e.g. "Your selection". */
  eyebrow?: string;
  /** The selected item, e.g. the tier name. */
  title: string;
  /** Short monogram chip, e.g. "ADV". */
  badge?: string;
  /** Quiet caption under the title (price-TBC line, etc.). */
  caption?: ReactNode;
  /** Heading for the sequence, e.g. "What to expect". */
  stepsTitle?: string;
  steps?: ReceiptStep[];
  /** Footer content — a change link, etc. */
  footerSlot?: ReactNode;
  /** Render the dashed ticket tear-line with notch punch-outs. Default true. */
  perforated?: boolean;
  className?: string;
}

/**
 * Receipt panel — an elegant ticket/receipt surface that replaces the
 * "card-in-a-card dashboard sidebar" with one calm raised surface. A monogram
 * chip + selection sit above a dashed tear-line (notch punch-outs use `bg-page`
 * to read as a perforation), and "what to expect" renders as a connected
 * vertical sequence. Token-only, RTL-safe (logical props), reduced-motion guarded.
 *
 * The notch effect assumes the panel sits on a `bg-page` floor.
 */
export default function ReceiptPanel({
  eyebrow,
  title,
  badge,
  caption,
  stepsTitle,
  steps,
  footerSlot,
  perforated = true,
  className = '',
}: ReceiptPanelProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`relative rounded-card bg-surface-raised shadow-card-hover p-8 ${className}`.trim()}
      variants={listV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {/* Selection */}
      <motion.div variants={reduced ? {} : itemV}>
        {eyebrow && <p className="text-ui-md text-foreground-subtle mb-4">{eyebrow}</p>}
        <div className="flex items-center gap-3">
          {badge && (
            <span className="flex items-center justify-center shrink-0 w-11 h-11 rounded-card bg-brand text-surface text-ui-md font-medium uppercase">
              {badge}
            </span>
          )}
          <span className="flex flex-col">
            <span className="text-body-md font-medium text-foreground">{title}</span>
            {caption && <span className="text-ui-md text-foreground-subtle">{caption}</span>}
          </span>
        </div>
      </motion.div>

      {/* Tear-line — dashed rule with bg-page notch punch-outs at the card edges */}
      {perforated && (
        <div className="relative my-6">
          <div className="border-t border-dashed border-divider" />
          <span aria-hidden className="absolute top-1/2 -start-10 -translate-y-1/2 w-4 h-4 rounded-full bg-page" />
          <span aria-hidden className="absolute top-1/2 -end-10 -translate-y-1/2 w-4 h-4 rounded-full bg-page" />
        </div>
      )}

      {/* Sequence */}
      {steps && steps.length > 0 && (
        <motion.div variants={reduced ? {} : itemV}>
          {stepsTitle && <p className="text-ui-md text-foreground-subtle mb-4">{stepsTitle}</p>}
          <ol className="relative flex flex-col gap-4">
            {/* Connective line behind the node circles */}
            <span aria-hidden className="absolute top-3 bottom-3 start-3 w-px bg-divider" />
            {steps.map((step, i) => (
              <li key={i} className="relative flex items-start gap-3">
                <span className="flex items-center justify-center shrink-0 w-6 h-6 rounded-full bg-brand/10 text-brand text-ui-sm font-medium ring-4 ring-surface-raised">
                  {i + 1}
                </span>
                <p className="text-body-sm text-foreground-muted mt-0.5">{step.label}</p>
              </li>
            ))}
          </ol>
        </motion.div>
      )}

      {footerSlot && (
        <motion.div variants={reduced ? {} : itemV} className="mt-6">
          {footerSlot}
        </motion.div>
      )}
    </motion.div>
  );
}
