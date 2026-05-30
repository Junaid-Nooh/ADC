import Image from 'next/image';
import ImagePlaceholder from './ImagePlaceholder';
import TextLink from './TextLink';

interface PersonCardProps {
  name: string;
  role: string;
  ctaLabel?: string;
  href?: string;
  imageSrc?: string;
}

export default function PersonCard({ name, role, ctaLabel, href, imageSrc }: PersonCardProps) {
  return (
    <div>
      <div className="aspect-portrait rounded-card overflow-hidden mb-4 relative">
        {imageSrc ? (
          <Image src={imageSrc} alt={name} fill className="object-cover object-top" sizes="(max-width: 768px) 100vw, 33vw" />
        ) : (
          <ImagePlaceholder className="h-full" label={name} />
        )}
      </div>
      <h3 className="text-display-3 text-foreground mb-1">{name}</h3>
      <p className="text-display-3 font-light text-foreground-muted mb-3">{role}</p>
      {href && ctaLabel && (
        <TextLink href={href} direction="end" size="sm">{ctaLabel}</TextLink>
      )}
    </div>
  );
}
