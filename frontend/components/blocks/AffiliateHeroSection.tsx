import PageHero from './PageHero';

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
 * Affiliate hero — the full-screen `PageHero` (`size="full"`, Ken Burns image +
 * crosshair) rendered in its glass-panel variant: a logo-topped glassmorphic
 * card carrying the eyebrow + title + CTA. A thin wrapper over `PageHero` so the
 * affiliate pages keep their existing API; the canonical glass-panel spec lives
 * in `PageHero`'s `panel` branch.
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
    <PageHero
      locale={locale}
      size="full"
      imageSrc={bgImage}
      eyebrow={eyebrow}
      title={title}
      cta={{ label: ctaLabel, href: ctaHref }}
      showCrosshair
      panel={{ logoSrc, logoAlt, logoWidth, logoHeight }}
    />
  );
}
