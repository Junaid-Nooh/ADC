import Button from './Button';

interface CTABannerProps {
  eyebrow?: string;
  title: string;
  body?: string;
  primaryCta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  variant?: 'dark' | 'brand' | 'light';
}

const BG: Record<string, string> = {
  dark: 'bg-black text-white',
  brand: 'bg-brand-blue text-white',
  light: 'bg-black/[0.03] text-black border-t border-black/8',
};

export default function CTABanner({
  eyebrow,
  title,
  body,
  primaryCta,
  secondaryCta,
  variant = 'dark',
}: CTABannerProps) {
  const isLight = variant === 'light';
  const eyebrowColor = isLight ? 'text-black/40' : 'text-white/50';
  const titleColor = isLight ? 'text-black' : 'text-white';
  const bodyColor = isLight ? 'text-black/55' : 'text-white/60';

  return (
    <section className={`relative page-x py-24 ${BG[variant]}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          {eyebrow && (
            <p className={`text-[13px] uppercase tracking-[.14em] ${eyebrowColor} mb-4`}>{eyebrow}</p>
          )}
          <h2 className={`text-[48px] font-medium leading-[1.1] ${titleColor}`}>{title}</h2>
          {body && (
            <p className={`text-[17px] font-light ${bodyColor} leading-relaxed mt-4 max-w-[520px]`}>{body}</p>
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
