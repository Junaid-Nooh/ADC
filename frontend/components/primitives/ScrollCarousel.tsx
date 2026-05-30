import type { ReactNode } from 'react';

interface ScrollCarouselProps {
  children: ReactNode;
  /**
   * Gap between items. Defaults to 6 (24px). Use values from the 8pt grid.
   */
  gap?: 4 | 6 | 8 | 10 | 12;
  /**
   * Show the 2px brand-coloured right-edge scroll indicator. Defaults true.
   */
  showIndicator?: boolean;
  className?: string;
}

const GAP: Record<NonNullable<ScrollCarouselProps['gap']>, string> = {
  4: 'gap-4',
  6: 'gap-6',
  8: 'gap-8',
  10: 'gap-10',
  12: 'gap-12',
};

/**
 * Horizontal scroll carousel that bleeds to the right viewport edge while
 * respecting page-x padding on the left. Requires the parent section to have
 * both `page-x` and `overflow-hidden`.
 *
 * Pattern:
 *   <section className="page-x section-y-md overflow-hidden ...">
 *     <ScrollCarousel>
 *       {items.map(item => (
 *         <div className="shrink-0 snap-start w-[clamp(300px,40vw,440px)]">...</div>
 *       ))}
 *     </ScrollCarousel>
 *   </section>
 *
 * The -me-[clamp(32px,8vw,120px)] negative margin mirrors the page-x utility
 * (padding-inline: clamp(32px,8vw,120px)) to cancel the right padding only.
 * A trailing spacer restores right breathing room when fully scrolled.
 */
export default function ScrollCarousel({
  children,
  gap = 6,
  showIndicator = true,
  className = '',
}: ScrollCarouselProps) {
  return (
    <div className="-me-[clamp(32px,8vw,120px)] relative">
      {showIndicator && (
        <div className="absolute end-0 top-0 bottom-0 w-[2px] bg-brand z-10 pointer-events-none" />
      )}
      <div
        className={`flex overflow-x-auto scrollbar-none snap-x snap-mandatory ${GAP[gap]} ${className}`.trim()}
      >
        {children}
        {/* Trailing spacer: restores right padding when carousel is fully scrolled */}
        <div className="shrink-0 w-[clamp(32px,8vw,120px)]" aria-hidden="true" />
      </div>
    </div>
  );
}
