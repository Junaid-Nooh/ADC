"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/Button";
import { spring, transitions } from "@/lib/motion";

export interface ImpactStoryItem {
  id: string;
  category: string;
  headline: string;
  imageSrc: string;
  href: string;
}

interface HomeImpactStoriesSectionProps {
  title: string;
  cta: string;
  ctaHref?: string;
  items: ImpactStoryItem[];
}

// ── Arrow icon ─────────────────────────────────────────────────────────────

function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

// ── Single story row ───────────────────────────────────────────────────────

function StoryRow({
  item,
  index,
  isLast,
  reduced,
}: {
  item: ImpactStoryItem;
  index: number;
  isLast: boolean;
  reduced: boolean | null;
}) {
  const [imageHovered, setImageHovered] = useState(false);

  // Default and expanded image widths (px) — kept as JS constants because
  // Framer Motion animates between numeric values; these are layout values,
  // not design tokens.
  const IMG_W_DEFAULT = 288;
  const IMG_W_HOVER = 420;

  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        reduced ? { duration: 0 } : { ...transitions.modal, delay: index * 0.1 }
      }
      className={`flex  gap-6 py-6 ${!isLast ? "border-b border-divider" : ""}`}
    >
      {/* ── Category label ──────────────────────────────── */}
      <div className="flex flex-col sm:flex-row gap-5">

        <div className="w-35 shrink-0">
          <p className="text-body-sm text-foreground-muted leading-snug">
            {item.category}
          </p>
        </div>

        {/* ── Expandable image ────────────────────────────── */}
        <motion.div
          onMouseEnter={() => setImageHovered(true)}
          onMouseLeave={() => setImageHovered(false)}
          animate={{
            width: !reduced && imageHovered ? IMG_W_HOVER : IMG_W_DEFAULT,
          }}
          transition={reduced ? { duration: 0 } : spring}
          className="relative h-44 shrink-0 overflow-hidden rounded-xl cursor-pointer"
        >
          <Image
            src={item.imageSrc}
            alt={item.headline}
            fill
            className="object-cover object-center"
          />
        </motion.div>
      </div>


      {/* ── Story headline ──────────────────────────────── */}
      <div className="flex-1 max-w-[340px] flex justify-around sm:justify-between flex-col ">
        <Link href={item.href} className="group focus-visible:outline-none">
          <h3 className="text-[16px] sm:text-[20px] text-foreground group-hover:text-brand transition-colors duration-200">
            {item.headline}
          </h3>
        </Link>
        {/* ── Arrow button: opacity overlay for blue bg ──── */}
        <Link
          href={item.href}
          aria-label={item.headline}
          className="relative w-11 h-11 shrink-0 rounded-full border border-divider flex items-center justify-center group overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 min-h-[44px]"
        >
          {/* Blue overlay — opacity-based per animation rules (no bg-color animation) */}
          <span
            className="absolute inset-0 bg-brand opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-full"
            aria-hidden="true"
          />
          <ArrowRight className="relative z-10 text-foreground group-hover:text-surface transition-colors duration-200" />
        </Link>
      </div>
    </motion.div>
  );
}

// ── Section ────────────────────────────────────────────────────────────────

export default function HomeImpactStoriesSection({
  title,
  cta,
  ctaHref = "/news",
  items,
}: HomeImpactStoriesSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="page-x section-y-md">
      {/* Section title */}
      <motion.h2
        initial={{ opacity: 0, y: reduced ? 0 : 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={reduced ? { duration: 0 } : transitions.modal}
        className="text-4xl font-bold text-foreground mb-12"
      >
        {title}
      </motion.h2>

      {/* Story rows */}
      <div>
        {items.map((item, i) => (
          <StoryRow
            key={item.id}
            item={item}
            index={i}
            isLast={i === items.length - 1}
            reduced={reduced}
          />
        ))}
      </div>

      {/* CTA — right-aligned */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={
          reduced
            ? { duration: 0 }
            : { ...transitions.base, delay: items.length * 0.1 + 0.1 }
        }
        className="flex justify-end mt-10"
      >
        <Button variant="outline-dark" size="md" href={ctaHref} className="w-full sm:w-52" >
          {cta}
        </Button>
      </motion.div>
    </section>
  );
}
