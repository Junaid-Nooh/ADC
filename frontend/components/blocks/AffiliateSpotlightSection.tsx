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
  /** Which side the glass panel (dark-bleed) or image (light-editorial) sits on. Default: 'start'. */
  panelSide?: 'start' | 'end';
  /** Visual treatment. 'dark-bleed': full-bleed bg image + glass panel. 'light-editorial': light bg, image + text columns. */
  variant?: 'dark-bleed' | 'light-editorial';
  /** light-editorial only: apply bg-scrim-5 instead of bg-surface for alternating row tint. */
  tinted?: boolean;
  /** light-editorial only: render just the image/text grid with no section wrapper,
   *  padding, or background — so several can be stacked inside one parent container. */
  embedded?: boolean;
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
  variant = 'dark-bleed',
  tinted = false,
  embedded = false,
}: AffiliateSpotlightSectionProps) {
  const ctaRow = (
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
  );

  if (variant === 'light-editorial') {
    const imageCol = (
      <div className="relative h-[480px] rounded-2xl overflow-hidden">
        <Image
          src={bgImage}
          alt={bgAlt || title}
          fill
          className="object-cover object-center"
        />
        {tags.length > 0 && (
          <div
            className={`absolute bottom-6 z-10 flex max-w-[80%] flex-wrap gap-2 ${
              panelSide === 'start' ? 'start-6 justify-start' : 'end-6 justify-end'
            }`}
          >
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
    );

    const textCol = (
      <div className="flex flex-col gap-6">
        <p className="text-body-md font-light text-foreground-muted">{eyebrow}</p>
        <h2 className="text-display-2 text-foreground">{title}</h2>
        <p className="text-body-md font-light text-foreground-muted">{subtitle}</p>
        <p className="text-body-md text-foreground">{description}</p>
        {ctaRow}
      </div>
    );

    const grid = (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {panelSide === 'start' ? (
          <>{imageCol}{textCol}</>
        ) : (
          <>{textCol}{imageCol}</>
        )}
      </div>
    );

    // embedded: bare grid, so a parent can stack several in one container at a tight gap.
    if (embedded) return grid;

    return (
      <section
        id={id}
        className={`page-x section-y-lg ${tinted ? 'bg-scrim-5' : 'bg-surface'}`}
      >
        {grid}
      </section>
    );
  }

  // dark-bleed variant (default)
  const logoElement = logoSrc ? (
    <Image
      src={logoSrc}
      alt={logoAlt}
      width={logoWidth}
      height={logoHeight}
      className="object-contain object-start max-h-12"
    />
  ) : logoAlt ? (
    <p className="text-heading-1 font-semibold text-foreground">{logoAlt}</p>
  ) : null;

  const panel = (
    <div className="bg-glass-35 backdrop-blur-heavy rounded-card p-8 shrink-0 max-w-md w-full self-stretch flex flex-col justify-between gap-8">
      <div className="flex flex-col gap-4">
        {logoElement}
        <p className="text-body-md font-light text-foreground-muted">{eyebrow}</p>
      </div>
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
      {ctaRow}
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
      <div className="absolute inset-0 bg-black/45 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 page-x flex items-stretch section-h-bleed py-12">
        {panelSide === 'start' ? (
          <>{panel}<div className="flex-1" /></>
        ) : (
          <><div className="flex-1" />{panel}</>
        )}
      </div>
    </section>
  );
}
