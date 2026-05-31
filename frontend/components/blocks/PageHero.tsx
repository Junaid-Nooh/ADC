import ImagePlaceholder from '../ImagePlaceholder';
import Button from '../Button';
import Breadcrumb from '../Breadcrumb';

type HeroSize = 'sm' | 'md' | 'full';

const SIZE_CLASSES: Record<HeroSize, string> = {
  sm: 'min-h-[50vh]',
  md: 'min-h-[60vh]',
  full: 'min-h-screen',
};

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  body?: string;
  cta?: { label: string; href?: string };
  secondaryCta?: { label: string; href?: string };
  size?: HeroSize;
  imageLabel?: string;
  breadcrumb?: { label: string; href?: string }[];
  breadcrumbNavAriaLabel?: string;
  dark?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  body,
  cta,
  secondaryCta,
  size = 'md',
  imageLabel = 'Hero Image',
  breadcrumb,
  breadcrumbNavAriaLabel,
  dark = true,
}: PageHeroProps) {
  return (
    <section className={`relative ${SIZE_CLASSES[size]} flex items-end pb-16 overflow-hidden`}>
      <div className="absolute inset-0">
        <ImagePlaceholder className="h-full w-full" label={imageLabel} />
      </div>
      {dark && (
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-scrim-40 to-transparent pointer-events-none" />
      )}
      <div className="relative z-10 page-x max-w-[680px]">
        {breadcrumb && breadcrumb.length > 0 && (
          <div className="mb-6">
            <Breadcrumb items={breadcrumb} navAriaLabel={breadcrumbNavAriaLabel} light />
          </div>
        )}
        {eyebrow && (
          <p className="text-body-md font-light text-surface/60 mb-4">{eyebrow}</p>
        )}
        <h1 className="text-display-1 text-surface mb-6">{title}</h1>
        {body && (
          <p className="text-body-lg font-light text-surface/70 mb-8">{body}</p>
        )}
        {(cta || secondaryCta) && (
          <div className="flex flex-wrap gap-4">
            {cta && (
              <Button variant="outline-light" size="lg" href={cta.href}>
                {cta.label}
              </Button>
            )}
            {secondaryCta && (
              <Button variant="outline-light" size="lg" href={secondaryCta.href}>
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
