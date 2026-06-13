import Image from 'next/image';
import Button from '@/components/Button';
import CrosshairMotif from '@/components/primitives/CrosshairMotif';

export interface AffiliateHeroSectionProps {
  locale: string;
  bgImage: string;
  logoSrc: string;
  logoAlt: string;
  logoWidth?: number;
  logoHeight?: number;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref?: string;
}

/**
 * Full-screen affiliate hero: background image + crosshair motif + glassmorphic card.
 * Crosshair is positioned at end-[15%], vertically centred.
 */
export default function AffiliateHeroSection({
  locale,
  bgImage,
  logoSrc,
  logoAlt,
  logoWidth = 160,
  logoHeight = 160,
  eyebrow,
  title,
  ctaLabel,
  ctaHref,
}: AffiliateHeroSectionProps) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      <Image
        src={bgImage}
        alt=""
        fill
        priority
        className="object-cover object-center"
        aria-hidden="true"
      />

      <CrosshairMotif locale={locale} />

      {/* Glassmorphic info card — canonical spec from design-system.md */}
      <div className="relative z-20 page-x py-24">
        <div className="flex flex-col justify-between backdrop-blur-heavy bg-glass-35 rounded-card p-8 w-full max-w-md min-h-[560px] shrink-0">
          <div>
            <Image
              src={logoSrc}
              alt={logoAlt}
              width={logoWidth}
              height={logoHeight}
              loading="eager"
              className="h-40 w-auto"
            />
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-body-lg font-light text-foreground-muted">{eyebrow}</p>
            <h1 className="text-display-0">{title}</h1>
            {ctaHref ? (
              <Button variant="outline-dark" size="lg" className="self-start" href={ctaHref}>
                {ctaLabel}
              </Button>
            ) : (
              <Button variant="outline-dark" size="lg" className="self-start">
                {ctaLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
