import Button from './Button';

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  body?: string;
  primaryCta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  variant?: 'dark' | 'brand' | 'light';
}

const BG = {
  dark: 'bg-foreground text-surface',
  brand: 'bg-brand text-surface',
  light: 'bg-scrim-5 text-foreground border-t border-divider',
} as const;

export default function CTABanner({
  eyebrow,
  title,
  body,
  primaryCta,
  secondaryCta,
  variant = 'dark',
}: CTABannerProps) {
  const isLight = variant === 'light';
  const eyebrowColor = isLight ? 'text-foreground-subtle' : 'text-surface/50';
  const titleColor = isLight ? 'text-foreground' : 'text-surface';
  const bodyColor = isLight ? 'text-foreground-muted' : 'text-surface/60';

  return (
    <section className={`relative page-x py-24 ${BG[variant]}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          {eyebrow && (
            <p className={`text-ui-md uppercase tracking-[.14em] ${eyebrowColor} mb-4`}>{eyebrow}</p>
          )}
          <h2 className={`text-display-1 ${titleColor}`}>{title}</h2>
          {body && (
            <p className={`text-body-lg font-light ${bodyColor} mt-4 max-w-[520px]`}>{body}</p>
          )}
        </div>
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap gap-4 md:justify-end">
            {primaryCta && (
              <Button
                variant={isLight ? 'solid-dark' : 'solid-light'}
                size="lg"
                href={primaryCta.href}
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button
                variant={isLight ? 'outline-dark' : 'outline-light'}
                size="lg"
                href={secondaryCta.href}
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
