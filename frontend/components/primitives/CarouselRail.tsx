import CarouselNav from './CarouselNav';

type Tone = 'default' | 'light';
type TitleSize = 'md' | 'lg' | 'xl';

interface CarouselRailProps {
  /** Small kicker above the title (e.g. "Market Intelligence"). */
  eyebrow?: string;
  title: string;
  /** Supporting line under the title that frames the carousel. */
  body?: string;
  /** Hanging gutter counter (e.g. testimonial 01/03). Sits in a start gutter beside the stack. */
  counter?: { current: number; total: number };
  /** `md` → text-display-2 · `lg` → text-display-1 · `xl` → text-display-0 font-normal. */
  titleSize?: TitleSize;
  /** `light` for dark backgrounds — light text + ghost-dark nav. */
  tone?: Tone;
  onPrev: () => void;
  onNext: () => void;
  prevAriaLabel: string;
  nextAriaLabel: string;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  className?: string;
}

const TITLE_CLASS: Record<TitleSize, string> = {
  md: 'text-display-2',
  lg: 'text-display-1',
  xl: 'text-display-0 font-medium',
};

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Framing rail for a carousel / spotlight section: a kicker (eyebrow text or a
 * hanging counter) + title + supporting body, with the prev/next nav anchored
 * directly beneath — all one left-aligned vertical stack. Tone-aware (light = on
 * a dark surface) and RTL-safe. Type classes mirror `SectionHeader` so the rail
 * reads identically across sections.
 *
 * Pure layout — no entrance motion of its own; wrap it in the caller's own
 * reveal (FadeUp / motion.div). Consumed by `TestimonialSpotlight` (counter
 * kicker, light surface) and `SectorReportsSection` (eyebrow kicker, dark
 * surface). See design-system.md → "Carousel rail".
 */
export default function CarouselRail({
  eyebrow,
  title,
  body,
  counter,
  titleSize = 'md',
  tone = 'default',
  onPrev,
  onNext,
  prevAriaLabel,
  nextAriaLabel,
  prevDisabled,
  nextDisabled,
  className = '',
}: CarouselRailProps) {
  const isLight = tone === 'light';
  const titleColor = isLight ? 'text-surface' : 'text-foreground';
  const mutedColor = isLight ? 'text-surface/80' : 'text-foreground-muted';
  const counterColor = isLight ? 'text-surface/60' : 'text-foreground-subtle';

  return (
    <div className={`flex items-start gap-6 ${className}`.trim()}>
      {counter && (
        <span
          aria-hidden="true"
          className={`shrink-0 pt-1.5 text-body-md font-light tabular-nums ${counterColor}`}
        >
          {pad(counter.current)}/{pad(counter.total)}
        </span>
      )}
      <div className="flex flex-col gap-12">
        <div>
          {eyebrow && <p className={`text-badge uppercase tracking-widest font-medium ${mutedColor} mb-3`}>{eyebrow}</p>}
          <h2 className={`${TITLE_CLASS[titleSize]} ${titleColor} text-pretty`}>{title}</h2>
          {body && <p className={`text-body-lg font-light ${mutedColor} mt-4 text-pretty`}>{body}</p>}
        </div>
        <CarouselNav
          variant={isLight ? 'ghost-dark' : 'ghost'}
          onPrev={onPrev}
          onNext={onNext}
          prevAriaLabel={prevAriaLabel}
          nextAriaLabel={nextAriaLabel}
          prevDisabled={prevDisabled}
          nextDisabled={nextDisabled}
        />
      </div>
    </div>
  );
}
