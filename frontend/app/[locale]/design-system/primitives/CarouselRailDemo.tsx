'use client';

import { useState } from 'react';
import CarouselRail from '@/components/primitives/CarouselRail';

const TOTAL = 3;

/** Interactive CarouselRail demo — both tones, with a working counter + nav. */
export default function CarouselRailDemo() {
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);
  const wrap = (cur: number, dir: 1 | -1) => (cur + dir + TOTAL) % TOTAL;

  return (
    <div className="flex flex-col gap-8">
      {/* Default tone — on a light surface */}
      <div>
        <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-3">tone = default (counter kicker)</p>
        <CarouselRail
          title="The quote is the visual"
          body="A framing rail beside the stage: counter, title, supporting line, and the nav anchored directly beneath."
          titleSize="lg"
          counter={{ current: a + 1, total: TOTAL }}
          onPrev={() => setA(wrap(a, -1))}
          onNext={() => setA(wrap(a, 1))}
          prevAriaLabel="Previous"
          nextAriaLabel="Next"
        />
      </div>

      {/* Light tone — on a dark surface */}
      <div className="bg-section-dark rounded-card p-8">
        <p className="text-ui-sm uppercase tracking-widest text-surface/50 mb-3">tone = light (eyebrow kicker, dark surface)</p>
        <CarouselRail
          tone="light"
          eyebrow="Market Intelligence"
          title="Sector reports"
          body="On a dark surface the rail switches to light text and a ghost-dark nav."
          titleSize="md"
          onPrev={() => setB(Math.max(0, b - 1))}
          onNext={() => setB(Math.min(TOTAL - 1, b + 1))}
          prevAriaLabel="Previous"
          nextAriaLabel="Next"
          prevDisabled={b === 0}
          nextDisabled={b === TOTAL - 1}
        />
      </div>
    </div>
  );
}
