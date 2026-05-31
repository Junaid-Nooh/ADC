import Image from 'next/image';
import Button from '@/components/Button';
import IconArrow from '@/components/IconArrow';

export interface FullBleedGlassSectionProps {
  bgImage: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  ctaLabel: string;
  ctaHref: string;
}

/**
 * Full-bleed background image with a flush-start glass panel.
 * Used for "role in ecosystem / network context" sections on affiliate pages.
 */
export default function FullBleedGlassSection({
  bgImage,
  eyebrow,
  title,
  paragraphs,
  ctaLabel,
  ctaHref,
}: FullBleedGlassSectionProps) {
  return (
    <section className="relative overflow-hidden section-h-bleed">
      <Image
        src={bgImage}
        alt=""
        fill
        className="object-cover object-center"
        aria-hidden="true"
      />

      <div className="relative z-10 page-x flex section-h-bleed">
        <div className="bg-glass-35 backdrop-blur-overlay self-stretch shrink-0 flex flex-col justify-center p-8">
          <div className="max-w-sm">
            <p className="text-body-md font-light text-foreground-muted mb-4">{eyebrow}</p>
            <h2 className="text-display-3 font-bold text-foreground mb-6">{title}</h2>
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className={`text-body-sm text-foreground ${i < paragraphs.length - 1 ? 'mb-4' : 'mb-8'}`}
              >
                {para}
              </p>
            ))}
            <Button variant="outline-dark" size="sm" className="w-fit" href={ctaHref}>
              {ctaLabel}
              <IconArrow direction="end" size={12} />
            </Button>
          </div>
        </div>
        <div className="flex-1" />
      </div>
    </section>
  );
}
