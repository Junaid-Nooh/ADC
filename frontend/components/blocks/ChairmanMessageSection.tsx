'use client';

import Image from "next/image";
import AnimatedParagraph from "@/components/AnimatedParagraph";
import TextLink from "@/components/TextLink";
import SectionHeader from "@/components/SectionHeader";

export interface ChairmanMessageSectionProps {
  eyebrow: string;
  title: string;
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
  title,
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
    <section className="page-x section-y-lg min-h-screen" aria-label={eyebrow}>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 items-stretch">
        {/* Left: section title + portrait */}
        <div className="flex flex-col gap-10">
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            size="xl"
            className="mb-0"
          />

          {/* background-image via inline style — Next.js <Image> does not support CSS bg images */}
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
              {body.split('\n\n').map((para, i) => (
                <AnimatedParagraph
                  key={i}
                  text={para}
                  startDelay={i * 0.3}
                  className="text-body-lg font-light text-foreground-muted"
                />
              ))}
              {highlight && (
                <AnimatedParagraph
                  text={highlight}
                  startDelay={body.split('\n\n').length * 0.3}
                  className="text-body-lg font-light text-foreground-muted"
                />
              )}
            </div>

            {ctaLabel && ctaHref && (
              <TextLink href={ctaHref} direction="end" size="md">
                {ctaLabel}
              </TextLink>
            )}
          </div>

          <div className="border-t border-divider/60 pt-6 mt-8 flex justify-between flex-wrap">
            <p className="text-display-3 font-medium text-foreground mb-1">
              {name}
            </p>
            <p className="text-body-md font-light text-foreground-muted w-70">
              {role}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
