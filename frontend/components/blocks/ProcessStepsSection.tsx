'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import Carousel from '@/components/Carousel';
import SectionHeader from '@/components/SectionHeader';

export interface ProcessStep {
  /** Optional per-step image. Present → media card; absent → text-only card with
   *  the same ordinal + dot-line header, so image and text steps read identically. */
  image?: string;
  title: string;
  body: string;
}

export interface ProcessStepsSectionProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  steps: ProcessStep[];
  className?: string;
}

/**
 * Canonical "how it works" block — numbered process steps in a horizontal
 * carousel (the arbitrateAD treatment): each card is a large ordinal → dot-line
 * divider → optional image → title → body, on the shared `Carousel` with
 * bottom-start nav. Text-only steps (no `image`) use the identical card minus
 * the media, so an image flow and a text flow look the same — just horizontal,
 * never a vertical list. Replaces the former `ProcessFlow` + `ProcessStepsSection`
 * pair with a single component.
 */
export default function ProcessStepsSection({
  eyebrow,
  title,
  body,
  steps,
  className = '',
}: ProcessStepsSectionProps) {
  const tc = useTranslations('common');

  return (
    <section className={`relative page-x section-y-md overflow-hidden ${className}`.trim()}>
      <SectionHeader
        eyebrow={eyebrow}
        title={title}
        body={body}
        size="xl"
        titleClassName="max-w-[520px]"
        className="mb-12"
      />

      <Carousel
        itemWidth={460}
        ariaLabel={title}
        prevAriaLabel={tc('carousel.prev')}
        nextAriaLabel={tc('carousel.next')}
      >
        {steps.map((step, i) => (
          <div key={i} className="shrink-0 snap-start carousel-item-process flex flex-col">
            <p className="text-display-jumbo font-light text-scrim-10 leading-none mb-5">
              {String(i + 1).padStart(2, '0')}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <div className="shrink-0 rounded-full w-1.5 h-1.5 bg-foreground" />
              <div className="flex-1 h-px bg-border-strong" />
            </div>

            {step.image && (
              <Image
                src={step.image}
                alt=""
                width={440}
                height={260}
                className="w-full rounded-card object-cover mb-6 h-card-lg"
              />
            )}

            <h3 className="text-heading-1 font-medium mb-4">{step.title}</h3>
            <p className="text-body-md text-foreground-muted">{step.body}</p>
          </div>
        ))}
      </Carousel>
    </section>
  );
}
