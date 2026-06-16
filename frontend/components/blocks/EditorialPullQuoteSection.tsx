import FadeUp from '../primitives/FadeUp';

interface EditorialPullQuoteSectionProps {
  quote: string;
  name: string;
  role: string;
  eyebrow?: string;
  className?: string;
}

/**
 * Single centered pull quote — editorial tone-setter, not a testimonial carousel.
 * No rail, no arrows, no Monogram. Extrapolated from TestimonialSpotlight's stage:
 * same oversized muted opening mark + display-weight blockquote. One fixed quote,
 * vertical attribution below. Token-only, RTL-safe (centered layout, no physical
 * direction classes), reduced-motion guarded via FadeUp.
 */
export default function EditorialPullQuoteSection({
  quote,
  name,
  role,
  eyebrow,
  className = '',
}: EditorialPullQuoteSectionProps) {
  return (
    <section className={`page-x section-y-md ${className}`.trim()}>
      <div className="max-w-4xl mx-auto">
        <FadeUp delay={0.05} distance={20}>
          <figure>
            {eyebrow && (
              <p className="text-body-md font-light text-foreground-subtle mb-6">{eyebrow}</p>
            )}
            <span aria-hidden="true" className="block text-display-jumbo leading-none text-scrim-20 mb-8">
              &ldquo;
            </span>
            <blockquote className="text-display-1 md:text-display-0 font-light leading-snug text-foreground text-balance">
              {quote}
            </blockquote>
            <figcaption className="mt-8 flex flex-col gap-1">
              <span className="text-body-md font-medium text-foreground">{name}</span>
              <span className="text-body-sm text-foreground-subtle">{role}</span>
            </figcaption>
          </figure>
        </FadeUp>
      </div>
    </section>
  );
}
