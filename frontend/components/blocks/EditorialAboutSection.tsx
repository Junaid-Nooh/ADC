'use client';
import { motion, useReducedMotion } from 'framer-motion';
import { transitions, BEAM_DURATION } from '@/lib/motion';
import Image from 'next/image';
import Button from '@/components/Button';
import InfoPill from '@/components/InfoPill';
import TextLink from '@/components/TextLink';
import SectionHeader from '@/components/SectionHeader';
import MotionBeam from '@/components/primitives/MotionBeam';

export interface EditorialCta {
  label: string;
  href: string;
  target?: string;
  rel?: string;
}

export interface EditorialAboutSectionProps {
  eyebrow: string;
  title: string;
  leftImage: string;
  leftBody: string;
  leftTags?: string[];
  rightImage: string;
  rightBody: string;
  primaryCta?: EditorialCta;
  secondaryCta?: EditorialCta;
}

const VIEWPORT = { once: true, margin: '-80px 0px' } as const;

const colLeftV = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: transitions.modal },
};
const colRightV = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { ...transitions.modal, delay: 0.1 } },
};

/**
 * 2-column editorial about section used on every affiliate page.
 * Left column: image (landscape) + body + optional tag pills.
 * Right column: image (portrait) + body + optional CTA pair.
 * Includes the decorative L-border motif with scanning beams (top-right corner).
 */
export default function EditorialAboutSection({
  eyebrow,
  title,
  leftImage,
  leftBody,
  leftTags,
  rightImage,
  rightBody,
  primaryCta,
  secondaryCta,
}: EditorialAboutSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section className="relative page-x section-y-lg">
      {/* Decorative L-border with scanning lines (top-right corner) */}
      <div className="absolute z-10 pointer-events-none start-[85%] end-0 top-0 h-[230px] border border-divider/60 border-t-0 border-e-0 rounded-es-feature overflow-hidden">
        <MotionBeam axis="y" from={-75} to={250} duration={BEAM_DURATION.local} className="start-[-1px] top-0 w-0.5 h-[75px] bg-beam-v" />
        <MotionBeam axis="x" from={-75} to={300} duration={BEAM_DURATION.local} className="bottom-[-1px] start-0 w-[75px] h-0.5 bg-beam-h" />
      </div>

      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        align="center"
        size="xl"
        className="max-w-[620px] mx-auto mb-12"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        <motion.div
          className="flex flex-col gap-6"
          variants={reduced ? {} : colLeftV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <Image
            src={leftImage}
            alt=""
            width={800}
            height={336}
            className="w-full h-editorial-landscape object-cover rounded-card"
          />
          <p className="text-body-lg font-light text-foreground-muted">{leftBody}</p>
          {leftTags && leftTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {leftTags.map((tag, i) => (
                <InfoPill key={i}>{tag}</InfoPill>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div
          className="flex flex-col gap-6"
          variants={reduced ? {} : colRightV}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <Image
            src={rightImage}
            alt=""
            width={800}
            height={560}
            className="w-full h-editorial-portrait object-cover rounded-card"
          />
          <p className="text-body-lg font-light text-foreground-muted">{rightBody}</p>
          {(primaryCta || secondaryCta) && (
            <div className="flex gap-4 items-center flex-wrap">
              {primaryCta && (
                <Button
                  variant="outline-dark"
                  size="md"
                  href={primaryCta.href}
                  target={primaryCta.target}
                  rel={primaryCta.rel}
                >
                  {primaryCta.label}
                </Button>
              )}
              {secondaryCta && (
                <TextLink
                  href={secondaryCta.href}
                  size="md"
                  target={secondaryCta.target}
                  rel={secondaryCta.rel}
                >
                  {secondaryCta.label}
                </TextLink>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
