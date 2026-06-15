import Image from 'next/image';
import FadeUp from '@/components/primitives/FadeUp';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import Badge from '@/components/Badge';

interface LeadStoryProps {
  /** Neutral label above the headline — the date alone (e.g. "20 May 2025"). No accent. */
  eyebrow?: string;
  /** Optional status chip overlaid on the image top-start (e.g. "Featured"). */
  badge?: string;
  title: string;
  /** Lead paragraph beneath the headline. */
  standfirst?: string;
  /** Category / meta tags overlaid on the image (scrim-backed pills). */
  tags?: string[];
  image: string;
  imageAlt?: string;
  href: string;
  ctaLabel: string;
  /**
   * Optional secondary action beside the button. `external` (default true) opens a
   * new tab with a ↗; set `external: false` for an in-site next-step link.
   */
  secondaryCta?: { label: string; href: string; external?: boolean };
  /** Side the image sits on at desktop. Default `end` (image trails; flips in RTL). */
  imageSide?: 'start' | 'end';
  /** Render an accent rule beneath the eyebrow (editorial section-front touch). */
  accentRule?: boolean;
  /**
   * Visual treatment. `standard` is the 7/5 split with a centered text column.
   * `spotlight` is the bold section-front treatment: a `display-0` headline, a
   * full-width masthead rule under the eyebrow, and a bottom-anchored text column.
   */
  variant?: 'standard' | 'spotlight';
  /**
   * Render only the inner grid (no `<section>`, no `page-x`, no `section-y`) so a
   * caller can stack several in one container (affiliate / opportunity spotlights).
   */
  embedded?: boolean;
  /** Preload the image — only for a genuine above-the-fold LCP lead. Default false. */
  priority?: boolean;
  className?: string;
}

/**
 * Lead story — the single editorial spotlight block: an oversized linked image
 * (with scrim-backed category pills) paired with a neutral eyebrow, display-scale
 * headline, standfirst, and a primary button (+ optional secondary link).
 * Asymmetric 7/5 split at desktop, stacked image-first on mobile. Token-only,
 * RTL-safe (logical order classes), `FadeUp` entrance (reduced-motion guarded).
 *
 * Serves both What's On leads (News / Events / Publications / Reports) and the
 * affiliate / opportunity spotlights (`embedded`, stacked in a caller container).
 * Two variants: `standard` (centered split) and `spotlight` (bold section-front).
 * Supersedes the retired `AffiliateSpotlightSection`.
 */
export default function LeadStory({
  eyebrow,
  badge,
  title,
  standfirst,
  tags,
  image,
  imageAlt,
  href,
  ctaLabel,
  secondaryCta,
  imageSide = 'end',
  accentRule = false,
  variant = 'standard',
  embedded = false,
  priority = false,
  className = '',
}: LeadStoryProps) {
  const imageOrder = imageSide === 'end' ? 'lg:order-2' : 'lg:order-1';
  const textOrder = imageSide === 'end' ? 'lg:order-1' : 'lg:order-2';
  const spotlight = variant === 'spotlight';

  // Variant deltas — one text column; only these tokens differ by variant.
  // `standard` spaces children via column `gap-5`; `spotlight` via per-element `mt-*`.
  const gridAlign = spotlight ? 'items-stretch' : 'items-center';
  const colSpacing = spotlight ? 'justify-end' : 'gap-6'; // standard: uniform 8pt column rhythm
  const ruleWidth = spotlight ? 'w-full' : 'w-12';
  const titleSize = spotlight ? 'text-display-1 lg:text-display-0' : 'text-display-1';
  const titleMt = spotlight ? 'mt-6' : '';
  const standMt = spotlight ? 'mt-4' : '';
  const ctaMt = spotlight ? 'mt-8' : ''; // standard spaces via the column gap

  const imageColumn = (
    <FadeUp className={`lg:col-span-7 ${imageOrder}`}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-media">
        <Image
          src={image}
          alt={imageAlt || title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-center"
        />
        {badge && (
          <span className="absolute top-4 start-4">
            <Badge variant="category" className="shadow-card">{badge}</Badge>
          </span>
        )}
        {/* Category / meta pills, overlaid at the foot of the image (scrim-backed for legibility). */}
        {tags && tags.length > 0 && (
          <div className="absolute bottom-4 start-4 end-4 z-10 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-scrim-40 px-4 py-1.5 text-body-sm text-surface backdrop-blur-badge"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </FadeUp>
  );

  const external = secondaryCta && (secondaryCta.external ?? true);
  const ctaRow = (
    <div className={`flex items-center gap-4 flex-wrap ${ctaMt}`}>
      <Button variant="outline-dark" size="md" href={href}>{ctaLabel}</Button>
      {secondaryCta && (
        <TextLink
          href={secondaryCta.href}
          size="sm"
          direction={external ? 'northeast' : 'end'}
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {secondaryCta.label}
        </TextLink>
      )}
    </div>
  );

  const grid = (
    <div className={`grid grid-cols-1 ${gridAlign} gap-10 lg:grid-cols-12 lg:gap-16`}>
      {imageColumn}
      <FadeUp delay={0.08} className={`flex flex-col ${colSpacing} lg:col-span-5 ${textOrder}`}>
        {eyebrow && (
          <div className="flex flex-col gap-2">
            <p className="text-body-md font-light text-foreground-muted">{eyebrow}</p>
            {accentRule && <span className={`block h-px ${ruleWidth} bg-divider`} aria-hidden="true" />}
          </div>
        )}
        <h2 className={`${titleMt} ${titleSize} font-medium text-foreground`.trim()}>{title}</h2>
        {standfirst && (
          <p className={`${standMt} text-body-lg font-light leading-relaxed text-foreground-muted`.trim()}>
            {standfirst}
          </p>
        )}
        {ctaRow}
      </FadeUp>
    </div>
  );

  // embedded: bare grid, so a caller can stack several in one container.
  if (embedded) return grid;

  return <section className={`page-x section-y-md ${className}`.trim()}>{grid}</section>;
}
