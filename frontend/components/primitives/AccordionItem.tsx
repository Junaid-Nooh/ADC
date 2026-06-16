'use client';

import { type ReactNode } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

export interface AccordionItemProps {
  /** Matches the panel's id — wired to aria-controls / id. */
  id: string;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  /** Panel body — rendered inside the height-reveal container. */
  children: ReactNode;
  /** Padding on the trigger button. Default 'py-5' (FAQ). Override with 'pb-4' for image-beside layout. */
  triggerPadding?: string;
}

export default function AccordionItem({
  id,
  title,
  isOpen,
  onToggle,
  children,
  triggerPadding = 'py-5',
}: AccordionItemProps) {
  const reduced = useReducedMotion();

  return (
    <>
      <button
        id={`${id}-header`}
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        className={`w-full flex items-center justify-between gap-4 ${triggerPadding} text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2`}
      >
        <span
          className={`text-heading-1 transition-colors ${
            isOpen ? 'font-bold text-foreground' : 'font-medium text-foreground-muted'
          }`}
        >
          {title}
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isOpen ? 'open' : 'closed'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: reduced ? { duration: 0 } : transitions.hover }}
            exit={{ opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
            aria-hidden="true"
            className={`text-display-3 shrink-0 transition-colors ${
              isOpen ? 'text-foreground-muted' : 'text-foreground-subtle'
            }`}
          >
            {isOpen ? '−' : '+'}
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={id}
            role="region"
            aria-labelledby={`${id}-header`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1, transition: reduced ? { duration: 0 } : transitions.reveal }}
            exit={{ height: 0, opacity: 0, transition: reduced ? { duration: 0 } : transitions.exit }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
