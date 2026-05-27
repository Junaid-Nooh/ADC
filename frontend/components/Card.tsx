import ImagePlaceholder from './ImagePlaceholder';
import Link from 'next/link';

type CardVariant = 'service' | 'event' | 'news' | 'person';

interface CardProps {
  variant?: CardVariant;
  imageLabel?: string;
  badge?: string;
  eyebrow?: string;
  title: string;
  body?: string;
  date?: string;
  location?: string;
  href?: string;
  ctaLabel?: string;
  name?: string;
  role?: string;
}

function Wrap({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) {
  if (href) return <Link href={href} className={className}>{children}</Link>;
  return <div className={className}>{children}</div>;
}

export default function Card({
  variant = 'service',
  imageLabel = 'Image',
  badge,
  eyebrow,
  title,
  body,
  date,
  location,
  href,
  ctaLabel = '→',
  name,
  role,
}: CardProps) {
  if (variant === 'person') {
    return (
      <div className="border border-black/8 rounded-lg overflow-hidden">
        <div className="h-[260px] relative">
          <ImagePlaceholder className="h-full" label={name ?? 'Person'} />
        </div>
        <div className="p-5">
          {role && <p className="text-[12px] uppercase tracking-widest text-black/40 mb-1">{role}</p>}
          <h3 className="text-[20px] font-medium mb-2">{title}</h3>
          {body && <p className="text-[14px] font-light text-black/50 leading-relaxed">{body}</p>}
          {href && ctaLabel && (
            <Link href={href} className="text-[13px] text-brand-accent mt-3 inline-block">{ctaLabel}</Link>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'event' || variant === 'news') {
    return (
      <Wrap href={href} className="group block border border-black/8 rounded-lg overflow-hidden hover:shadow-sm transition-shadow">
        <div className="h-[200px] relative">
          <ImagePlaceholder className="h-full" label={imageLabel} />
          {badge && (
            <span className="absolute top-3 start-3 bg-white/90 backdrop-blur-sm text-[11px] font-medium px-2.5 py-1 rounded">
              {badge}
            </span>
          )}
        </div>
        <div className="p-5">
          {(date || location) && (
            <div className="flex gap-3 text-[12px] text-black/40 mb-2">
              {date && <span>{date}</span>}
              {location && <span>· {location}</span>}
            </div>
          )}
          <h3 className="text-[17px] font-medium leading-snug group-hover:text-brand-blue transition-colors">{title}</h3>
          {body && <p className="text-[14px] font-light text-black/50 mt-2 leading-relaxed">{body}</p>}
        </div>
      </Wrap>
    );
  }

  return (
    <Wrap href={href} className="group block">
      <div className="h-56 relative rounded-lg overflow-hidden mb-4">
        <ImagePlaceholder className="h-full" label={imageLabel} />
        {badge && (
          <span className="absolute bottom-3 start-3 bg-white/30 backdrop-blur-sm text-[11px] px-2.5 py-1 rounded text-white">
            {badge}
          </span>
        )}
      </div>
      {eyebrow && <p className="text-[11px] uppercase tracking-widest text-black/35 mb-1">{eyebrow}</p>}
      <h3 className="text-[18px] font-normal mb-2">{title}</h3>
      {body && <p className="text-[14px] font-light text-black/50 mb-3 leading-relaxed">{body}</p>}
      <span className="text-[14px] text-brand-accent">{ctaLabel}</span>
    </Wrap>
  );
}
