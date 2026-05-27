import ImagePlaceholder from './ImagePlaceholder';
import Button from './Button';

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
  size?: HeroSize;
  imageLabel?: string;
  dark?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  body,
  cta,
  size = 'md',
  imageLabel = 'Hero Image',
  dark = true,
}: PageHeroProps) {
  return (
    <section className={`relative ${SIZE_CLASSES[size]} flex items-end pb-16 overflow-hidden`}>
      <div className="absolute inset-0">
        <ImagePlaceholder className="h-full w-full" label={imageLabel} />
      </div>
      {dark && (
        <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
      )}
      <div className="relative z-10 page-x max-w-[680px]">
        {eyebrow && (
          <p className="text-[13px] uppercase tracking-[.14em] text-white/60 mb-4">{eyebrow}</p>
        )}
        <h1 className="text-[52px] font-medium leading-[1.1] text-white mb-6">{title}</h1>
        {body && (
          <p className="text-[18px] font-light text-white/70 leading-relaxed mb-8">{body}</p>
        )}
        {cta && (
          <Button variant="outline-light" size="lg" href={cta.href}>
            {cta.label}
          </Button>
        )}
      </div>
    </section>
  );
}
