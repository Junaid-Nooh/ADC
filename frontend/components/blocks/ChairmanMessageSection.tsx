'use client';

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import TextLink from "@/components/TextLink";
import SectionHeader from "@/components/SectionHeader";
import { EASING } from "@/lib/motion";

// ── Word-level stagger animation ───────────────────────────────────────────

const paraV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const wordV = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "tween" as const, ease: EASING.out, duration: 0.35 },
  },
};

const VIEWPORT = { once: true, margin: "-50px" as const };

function AnimatedParagraph({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <p className={className}>{text}</p>;

  return (
    <motion.p
      className={className}
      variants={paraV}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {text.split(" ").map((word, i) => (
        <motion.span key={i} variants={wordV} className="inline-block me-[0.28em]">
          {word}
        </motion.span>
      ))}
    </motion.p>
  );
}

export interface ChairmanMessageSectionProps {
  eyebrow: string;
  greeting: string;
  body: string;
  highlight?: string;
  name: string;
  role: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc: string;
}

export default function ChairmanMessageSection({
  eyebrow,
  greeting,
  body,
  highlight,
  name,
  role,
  ctaLabel,
  ctaHref,
  imageSrc,
}: ChairmanMessageSectionProps) {
  return (
    <section className="page-x section-y-lg min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 items-stretch">
        {/* Left: eyebrow + portrait + identity */}
        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow={""}
            title="From Our Chairman"
            size="xl"
            className="mb-0"
          />

          <div
            className="relative rounded-card overflow-hidden h-90 sm:h-162"
            style={{
              backgroundImage: "url(/images/about/chairman-bg.png)",
              backgroundSize: "cover",
              backgroundPosition: "center center",
            }}
          >
            <Image
              src={imageSrc}
              alt={name}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>

        {/* Right: letter body */}
        <div className="flex flex-col justify-between lg:pt-20">
          <div className="flex flex-col gap-8">
            <p className="text-body-lg text-foreground">{greeting}</p>

            <div className="flex flex-col gap-6">
              <AnimatedParagraph
                text={body}
                className="text-body-lg font-light text-foreground-muted"
              />
              {highlight && (
                <AnimatedParagraph
                  text={highlight}
                  className="text-body-lg font-light text-foreground-muted"
                />
              )}
            </div>

            {/* {ctaLabel && ctaHref && (
              <TextLink href={ctaHref} direction="end" size="md">
                {ctaLabel}
              </TextLink>
            )} */}
          </div>

          <div className="flex justify-between flex-wrap mt-5 ">
            <p className="text-display-3 font-medium text-foreground mb-1">
              {name}
            </p>
            <p className="text-body-md font-light text-foreground-muted w-70 ">
              {role}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
