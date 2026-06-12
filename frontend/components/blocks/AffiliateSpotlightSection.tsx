import Image from 'next/image';
import Button from '@/components/Button';
import TextLink from '@/components/TextLink';
import InfoPill from '@/components/InfoPill';
import IconArrow from '@/components/IconArrow';

export interface AffiliateSpotlightSectionProps {
  id?: string;
  bgImage: string;
  bgAlt?: string;
  logoSrc?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  learnMoreLabel: string;
  learnMoreHref: string;
  websiteLabel?: string;
  websiteHref?: string;
  /** Which side the glass panel sits on. Default: 'start' (left in LTR, right in RTL). */
  panelSide?: 'start' | 'end';
}

export default function AffiliateSpotlightSection({
  id,
  bgImage,
  bgAlt = '',
  logoSrc,
  logoAlt = '',
  logoWidth = 160,
  logoHeight = 48,
  eyebrow,
  title,
  subtitle,
  description,
  tags,
  learnMoreLabel,
  learnMoreHref,
  websiteLabel,
  websiteHref,
  panelSide = 'start',
}: AffiliateSpotlightSectionProps) {
  const panel = (
    <div className="bg-glass-35 backdrop-blur-heavy rounded-card p-8 shrink-0 max-w-md w-full self-stretch flex flex-col justify-between gap-8">
      {/* Top: logo + eyebrow */}
      <div className="flex flex-col gap-4">
        {logoSrc ? (
          <Image
            src={logoSrc}
            alt={logoAlt}
            width={logoWidth}
            height={logoHeight}
            className="object-contain object-start max-h-12"
          />
        ) : (
          <p className="text-heading-1 font-semibold text-foreground">{logoAlt}</p>
        )}
        <p className="text-body-md font-light text-foreground-muted">{eyebrow}</p>
      </div>

      {/* Middle: content */}
      <div className="flex flex-col gap-4 flex-1">
        <h2 className="text-display-3 text-foreground">{title}</h2>
        <p className="text-body-sm text-foreground-muted">{subtitle}</p>
        <p className="text-body-md font-light text-foreground">{description}</p>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <InfoPill key={tag}>{tag}</InfoPill>
            ))}
          </div>
        )}
      </div>

      {/* Bottom: CTAs */}
      <div className="flex items-center gap-4 flex-wrap">
        <Button variant="outline-dark" size="sm" href={learnMoreHref}>
          {learnMoreLabel}
          <IconArrow direction="end" size={12} />
        </Button>
        {websiteLabel && websiteHref && (
          <TextLink
            href={websiteHref}
            size="sm"
            direction="northeast"
            target="_blank"
            rel="noopener noreferrer"
          >
            {websiteLabel}
          </TextLink>
        )}
      </div>
    </div>
  );

  return (
    <section id={id} className="relative overflow-hidden section-h-bleed">
      <Image
        src={bgImage}
        alt={bgAlt}
        fill
        className="object-cover object-center"
        aria-hidden={bgAlt === ''}
      />
      {/* dark vignette so glass panel text remains legible */}
      <div className="absolute inset-0 bg-black/45 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 page-x flex items-stretch section-h-bleed py-12">
        {panelSide === 'start' ? (
          <>
            {panel}
            <div className="flex-1" />
          </>
        ) : (
          <>
            <div className="flex-1" />
            {panel}
          </>
        )}
      </div>
    </section>
  );
}
