"use client";

import { motion, useReducedMotion } from "framer-motion";
import { transitions } from "@/lib/motion";
import AISearchBar from "./AISearchBar";

// ── Types ──────────────────────────────────────────────────────────────────

interface Item {
  id: string;
  label: string;
}

interface AISearchSectionProps {
  eyebrow: string;
  title: string;
  placeholder: string;
  inputLabel: string;
  enterHint: string;
  examples: Item[];
  submitLabel?: string;
}

const VIEWPORT = { once: true, margin: "-80px 0px" as const };

// ── Component ──────────────────────────────────────────────────────────────

export default function AISearchSection({
  eyebrow,
  title,
  placeholder,
  inputLabel,
  enterHint,
  examples,
  submitLabel,
}: AISearchSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative z-[20] bg-surface page-x section-y-lg">
      {/* bg-scrim-10 tint creates a visible light-gray band, distinguishing this
          section from adjacent white sections; solid bg-surface base prevents the
          z-[15] global line from bleeding through the semi-transparent overlay. */}
      <div aria-hidden="true" className="absolute inset-0 bg-scrim-10 pointer-events-none" />

      <div className="relative">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={reduced ? { duration: 0 } : transitions.modal}
        >
          {/* Eyebrow — uppercase + tracked per design brief for this component */}
          <p className="text-ui-md font-semibold uppercase tracking-widest text-foreground-muted mb-3">
            {eyebrow}
          </p>
          <h2 className="text-display-0 font-bold tracking-tight text-foreground">
            {title}
          </h2>
        </motion.div>

        {/* Search widget */}
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={
            reduced ? { duration: 0 } : { ...transitions.modal, delay: 0.1 }
          }
        >
          <AISearchBar
            placeholder={placeholder}
            inputLabel={inputLabel}
            enterHint={enterHint}
            examples={examples}
            submitLabel={submitLabel}
          />
        </motion.div>

      </div>
    </section>
  );
}
