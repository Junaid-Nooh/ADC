'use client';

import AnimatedParagraph from '@/components/AnimatedParagraph';

interface TwoColumnBodySectionProps {
  body1: string;
  body2: string;
  /** Offset the second column downward — Figma-specified stagger between the two columns. */
  offsetSecond?: boolean;
}

export default function TwoColumnBodySection({
  body1,
  body2,
  offsetSecond = true,
}: TwoColumnBodySectionProps) {
  return (
    <section className="page-x section-y-md">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <AnimatedParagraph
          text={body1}
          startDelay={0}
          className="text-body-lg font-light text-foreground"
        />
        <AnimatedParagraph
          text={body2}
          startDelay={0.2}
          className={`text-body-lg font-light text-foreground${offsetSecond ? ' sm:pt-40' : ''}`}
        />
      </div>
    </section>
  );
}
