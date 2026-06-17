"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import IconArrow from "@/components/IconArrow";
import FadeUp from "@/components/primitives/FadeUp";
import { spring, transitions, staggerContainer } from "@/lib/motion";

export interface StoryRowItem {
  id: string;
  /** Small label in the leading column — a category, date, or kicker. */
  label?: string;
  headline: string;
  /** Optional secondary line beneath the headline (type · venue, read time). */
  meta?: string;
  imageSrc: string;
  imageAlt?: string;
  href: string;
  /** Facet values for live filtering (facetId → values). */
  facets?: Record<string, string[]>;
}

interface StoryRowIndexProps {
  header?: { eyebrow?: string; title: string; body?: string };
  /** Top-end action (e.g. "View all stories"). */
  cta?: { label: string; href?: string };
  items: StoryRowItem[];
  /** Render only the rows (no `<section>`, no `page-x`, no header) — for embedding
   *  inside a caller-owned layout (e.g. `FilteredListing`). */
  bare?: boolean;
  /** Caller-set surface/stacking — e.g. the homepage's `relative z-[20] bg-surface`. */
  className?: string;
}

// Default and expanded image widths (px) — JS constants because Framer Motion
// animates between numeric values; these are layout values, not design tokens.
const IMG_W_DEFAULT = 288;
const IMG_W_HOVER = 420;

// Stagger-container reveal — mandated pattern (see .claude/rules/animation.md).
// y:24 has no staggerItem token equivalent — keep inline
const itemV = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};
const VIEWPORT = { once: true, margin: "-80px 0px" } as const;

// ── Single story row ───────────────────────────────────────────────────────

function StoryRow({
  item,
  isLast,
  reduced,
}: {
  item: StoryRowItem;
  isLast: boolean;
  reduced: boolean | null;
}) {
  const [imageHovered, setImageHovered] = useState(false);

  return (
    <motion.div
      variants={reduced ? {} : itemV}
      className={`flex flex-col sm:flex-row gap-6 py-6 ${!isLast ? "border-b border-divider" : ""}`}
    >
      {/* ── Leading label (category / date) ─────────────── */}
      {item.label && (
        <div className="w-36 shrink-0">
          <span className="inline-flex px-3 py-1 rounded-full bg-scrim-5 text-badge uppercase tracking-widest font-medium text-foreground-subtle">
            {item.label}
          </span>
        </div>
      )}

      {/* ── Expandable image ────────────────────────────── */}
      <motion.div
        onMouseEnter={() => setImageHovered(true)}
        onMouseLeave={() => setImageHovered(false)}
        animate={{ width: !reduced && imageHovered ? IMG_W_HOVER : IMG_W_DEFAULT }}
        transition={reduced ? { duration: 0 } : spring}
        className="relative h-44 shrink-0 overflow-hidden rounded-media cursor-pointer"
      >
        <Image
          src={item.imageSrc}
          alt={item.imageAlt || item.headline}
          fill
          className="object-cover object-center"
        />
      </motion.div>

      {/* ── Headline + meta + arrow ─────────────────────── */}
      <div className="flex-1 max-w-sm flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Link href={item.href} className="group focus-visible:outline-none">
            <h3 className="text-heading-1 text-foreground group-hover:text-brand transition-colors duration-200">
              {item.headline}
            </h3>
          </Link>
          {item.meta && <p className="text-body-sm text-foreground-subtle">{item.meta}</p>}
        </div>
        {/* Arrow button — opacity overlay for the brand fill (no bg-color animation) */}
        <Link
          href={item.href}
          aria-label={item.headline}
          className="relative w-11 h-11 shrink-0 rounded-full border border-divider flex items-center justify-center group overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 min-h-[44px]"
        >
          <span
            className="absolute inset-0 bg-brand opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full"
            aria-hidden="true"
          />
          <IconArrow direction="end" size={16} className="relative z-10 text-foreground group-hover:text-surface transition-colors" />
        </Link>
      </div>
    </motion.div>
  );
}

// ── Section ────────────────────────────────────────────────────────────────

/**
 * Story row index — full-width story rows separated by hairline rules: a leading
 * label, an expand-on-hover thumbnail, a headline + optional meta, and a circular
 * arrow link. The "Real Business. Real Results." pattern, extracted so the
 * homepage impact strip and editorial archives share one implementation.
 *
 * Borderless by design (only internal row rules). Token-only, RTL-safe (logical
 * props), staggered scroll reveal, reduced-motion guarded. `className` lets the
 * caller own the surface/stacking (the homepage paints `bg-surface z-[20]` over
 * the global line; editorial pages leave it transparent on the page floor).
 */
export default function StoryRowIndex({ header, cta, items, bare = false, className = "" }: StoryRowIndexProps) {
  const reduced = useReducedMotion();

  const rows = (
    <motion.div variants={staggerContainer.type} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
      {items.map((item, i) => (
        <StoryRow key={item.id} item={item} isLast={i === items.length - 1} reduced={reduced} />
      ))}
    </motion.div>
  );

  if (bare) return rows;

  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      {(header || cta) && (
        <FadeUp className="flex items-start justify-between gap-6 mb-12">
          <div className="flex flex-col gap-4">
            {header?.eyebrow && <p className="text-badge uppercase tracking-widest font-medium text-foreground-muted">{header.eyebrow}</p>}
            {header && <h2 className="text-display-0 font-medium text-foreground">{header.title}</h2>}
            {header?.body && (
              <p className="text-body-lg font-light text-foreground-muted max-w-2xl">{header.body}</p>
            )}
          </div>
          {cta && (
            <Button variant="outline-dark" size="sm" href={cta.href} className="shrink-0">
              {cta.label}
            </Button>
          )}
        </FadeUp>
      )}

      {rows}
    </section>
  );
}
