'use client';

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { transitions } from '@/lib/motion';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Allow multiple items open simultaneously. Default: false (single-open). */
  multi?: boolean;
}

export default function Accordion({ items, multi = false }: AccordionProps) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const shouldReduceMotion = useReducedMotion();

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) {
        next.delete(i);
      } else {
        if (!multi) next.clear();
        next.add(i);
      }
      return next;
    });
  }

  return (
    <div className="divide-y divide-divider">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${i}`}
              className="w-full flex items-center justify-between gap-4 py-5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <span className={`text-heading-1 transition-colors ${isOpen ? 'font-bold text-foreground' : 'font-medium text-foreground-muted'}`}>
                {item.question}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isOpen ? 'open' : 'closed'}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={shouldReduceMotion ? { duration: 0 } : transitions.hover}
                  aria-hidden="true"
                  className={`text-display-3 shrink-0 transition-colors ${isOpen ? 'text-foreground-muted' : 'text-foreground-subtle'}`}
                >
                  {isOpen ? '−' : '+'}
                </motion.span>
              </AnimatePresence>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`accordion-panel-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1, transition: shouldReduceMotion ? { duration: 0 } : transitions.reveal }}
                  exit={{ height: 0, opacity: 0, transition: shouldReduceMotion ? { duration: 0 } : transitions.exit }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 text-body-md font-light text-foreground-muted">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
