'use client';

import { useState } from 'react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="divide-y divide-divider">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${i}`}
              className="w-full flex items-start justify-between gap-4 py-5 text-start"
            >
              <span className="text-heading-1 font-medium leading-snug">{item.question}</span>
              <span
                aria-hidden="true"
                className={`text-display-3 text-foreground-subtle shrink-0 mt-0.5 transition-transform duration-200 ${isOpen ? 'rotate-45' : 'rotate-0'}`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <p
                id={`accordion-panel-${i}`}
                className="pb-5 text-body-md font-light text-foreground-muted"
              >
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
