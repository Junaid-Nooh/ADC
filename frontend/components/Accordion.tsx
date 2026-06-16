'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { staggerContainer, staggerItem } from '@/lib/motion';
import AccordionItem from '@/components/primitives/AccordionItem';

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

interface AccordionItemData {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  /** Allow multiple items open simultaneously. Default: false (single-open). */
  multi?: boolean;
}

export default function Accordion({ items, multi = false }: AccordionProps) {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const reduced = useReducedMotion();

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
    <motion.div
      className="divide-y divide-divider"
      variants={staggerContainer.dense}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {items.map((item, i) => (
        <motion.div key={i} variants={reduced ? {} : staggerItem.item}>
          <AccordionItem
            id={`accordion-panel-${i}`}
            title={item.question}
            isOpen={open.has(i)}
            onToggle={() => toggle(i)}
          >
            <p className="pb-5 text-body-md font-light text-foreground-muted">{item.answer}</p>
          </AccordionItem>
        </motion.div>
      ))}
    </motion.div>
  );
}
