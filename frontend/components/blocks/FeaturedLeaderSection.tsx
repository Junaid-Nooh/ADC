'use client';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { transitions, BEAM_DURATION } from '@/lib/motion';
import TextLink from '@/components/TextLink';
import MotionBeam from '@/components/primitives/MotionBeam';

export interface FeaturedLeaderSectionProps {
  eyebrow: string;
  name: string;
  role: string;
  body: string;
  imageSrc: string;
  /** Quiet caption under the body, e.g. "Further board appointments to be announced." */
  note?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const colLeftV = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};
const colRightV = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { ...transitions.modal, delay: 0.1 } },
};

/**
 * Editorial spread for a single featured leader (e.g. the Board Chairman).
 * Asymmetric 2fr/3fr layout: portrait on the lead side, name + role + context on the other.
 * Carries the signature L-border + scanning-beam flourish (top-end corner) shared with
 * EditorialAboutSection. Use when one prominent person should anchor a section rather than
 * sit in a grid of cards.
 */
export default function FeaturedLeaderSection({
  eyebrow,
  name,
  role,
  body,
  imageSrc,
  note,
  ctaLabel,
  ctaHref,
}: FeaturedLeaderSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative page-x section-y-lg" aria-label={eyebrow}>
      {/* Decorative L-border with scanning lines (top-end corner) */}
      <div className="absolute z-10 pointer-events-none start-[85%] end-0 top-0 h-[230px] border border-divider/60 border-t-0 border-e-0 rounded-es-feature overflow-hidden">
        <MotionBeam axis="y" from={-75} to={250} duration={BEAM_DURATION.local} className="start-[-1px] top-0 w-0.5 h-[75px] bg-beam-v" />
        <MotionBeam axis="x" from={-75} to={300} duration={BEAM_DURATION.local} className="bottom-[-1px] start-0 w-[75px] h-0.5 bg-beam-h" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 items-center">
        {/* Portrait */}
        <motion.div
          className="relative rounded-card overflow-hidden h-editorial-portrait bg-scrim-5"
          variants={reduced ? {} : colLeftV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <Image
            src={imageSrc}
            alt={name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </motion.div>

        {/* Name + role + context */}
        <motion.div
          className="flex flex-col gap-6"
          variants={reduced ? {} : colRightV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <div className="flex flex-col gap-2">
            <p className="text-body-md font-light text-foreground-muted">{eyebrow}</p>
            <h2 className="text-display-1 text-foreground">{name}</h2>
            <p className="text-body-lg font-light text-brand">{role}</p>
          </div>

          <p className="text-body-lg font-light text-foreground-muted">{body}</p>

          {note && (
            <div className="flex items-center gap-3 pt-2">
              <span className="h-px w-8 bg-divider" aria-hidden="true" />
              <p className="text-body-sm font-light text-foreground-subtle">{note}</p>
            </div>
          )}

          {ctaLabel && ctaHref && (
            <div className="mt-2">
              <TextLink href={ctaHref} direction="end" size="md">
                {ctaLabel}
              </TextLink>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
