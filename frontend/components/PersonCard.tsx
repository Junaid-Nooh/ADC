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
    <div className="border border-black/8 rounded-lg overflow-hidden">
      <div className="h-[260px]">
        <ImagePlaceholder className="h-full" label={name} />
      </div>
      <div className="p-5">
        <p className="text-[12px] uppercase tracking-widest text-black/40 mb-1">{role}</p>
        <h3 className="text-[20px] font-medium mb-2">{name}</h3>
        {bio && <p className="text-[14px] font-light text-black/50 leading-relaxed">{bio}</p>}
        {href && ctaLabel && (
          <Link href={href} className="text-[13px] text-brand-accent mt-3 inline-block">
            {ctaLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
