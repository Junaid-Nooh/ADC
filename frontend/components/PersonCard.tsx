import ImagePlaceholder from './ImagePlaceholder';
import Link from 'next/link';

interface PersonCardProps {
  name: string;
  role: string;
  bio?: string;
  ctaLabel?: string;
  href?: string;
}

export default function PersonCard({ name, role, bio, ctaLabel, href }: PersonCardProps) {
  return (
    <div className="border border-divider rounded-card overflow-hidden">
      <div className="h-[260px]">
        <ImagePlaceholder className="h-full" label={name} />
      </div>
      <div className="p-5">
        <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-1">{role}</p>
        <h3 className="text-display-3 font-medium mb-2 text-foreground">{name}</h3>
        {bio && <p className="text-body-md font-light text-foreground-muted">{bio}</p>}
        {href && ctaLabel && (
          <Link href={href} className="text-body-sm text-brand-accent mt-3 inline-block">
            {ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
