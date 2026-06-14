import ImagePlaceholder from './ImagePlaceholder';
import Badge from './Badge';
import IconArrow from './IconArrow';
import Image from 'next/image';
import Link from 'next/link';

type CardVariant = 'service' | 'event' | 'news' | 'person' | 'affiliate' | 'business';

interface CardProps {
  variant?: CardVariant;
  imageLabel?: string;
  /** Real image path. Falls back to a labelled placeholder when omitted. */
  imageSrc?: string;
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

function Wrap({
  href,
  className,
  children,
}: {
  href?: string;
  className: string;
  children: React.ReactNode;
}) {
  if (href) return <Link href={href} className={className}>{children}</Link>;
  return <div className={className}>{children}</div>;
}

/** Real image when `src` is set, otherwise the labelled hatch placeholder. */
function CardMedia({ src, label }: { src?: string; label: string }) {
  if (src) {
    return (
      <Image
        src={src}
        alt={label}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
      />
    );
  }
  return <ImagePlaceholder className="h-full" label={label} />;
}

export default function Card({
  variant = 'service',
  imageLabel = 'Image',
  imageSrc,
  badge,
  eyebrow,
  title,
  body,
  date,
  location,
  href,
  ctaLabel,
  name,
  role,
}: CardProps) {
  if (variant === 'person') {
    return (
      <div className="rounded-card overflow-hidden bg-card shadow-card hover:shadow-card-hover transition-shadow">
        <div className="h-card-lg relative">
          <CardMedia src={imageSrc} label={name ?? 'Person'} />
        </div>
        <div className="p-5">
          {role && <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-1">{role}</p>}
          <h3 className="text-display-3 font-medium mb-2 text-foreground">{title}</h3>
          {body && <p className="text-body-md font-light text-foreground-muted">{body}</p>}
          {href && (
            <Link href={href} className="text-body-sm text-brand-accent mt-3 inline-flex items-center gap-1.5">
              {ctaLabel ?? 'View profile'}
              <IconArrow direction="end" size={12} />
            </Link>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'event' || variant === 'news') {
    return (
      <Wrap
        href={href}
        className="group block rounded-card overflow-hidden bg-card shadow-card hover:shadow-card-hover transition-shadow"
      >
        <div className="h-card-md relative">
          <CardMedia src={imageSrc} label={imageLabel} />
          {badge && (
            <span className="absolute top-3 start-3">
              <Badge variant="category">{badge}</Badge>
            </span>
          )}
        </div>
        <div className="p-5">
          {(date || location) && (
            <div className="flex gap-3 text-ui-md text-foreground-subtle mb-2">
              {date && <span>{date}</span>}
              {location && <span>· {location}</span>}
            </div>
          )}
          <h3 className="text-heading-1 font-medium leading-snug text-foreground group-hover:text-brand transition-colors">
            {title}
          </h3>
          {body && <p className="text-body-md font-light text-foreground-muted mt-2">{body}</p>}
        </div>
      </Wrap>
    );
  }

  if (variant === 'affiliate' || variant === 'business') {
    return (
      <Wrap
        href={href}
        className="group block rounded-card overflow-hidden bg-card shadow-card hover:shadow-card-hover transition-shadow"
      >
        <div className="h-card-sm relative">
          <CardMedia src={imageSrc} label={imageLabel} />
          {badge && (
            <span className="absolute top-3 end-3">
              <Badge variant="category">{badge}</Badge>
            </span>
          )}
        </div>
        <div className="p-5">
          {eyebrow && <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-1">{eyebrow}</p>}
          <h3 className="text-display-3 font-medium text-foreground mb-2">{title}</h3>
          {body && <p className="text-body-md font-light text-foreground-muted mb-3">{body}</p>}
          {(date || location) && (
            <p className="text-ui-md text-foreground-subtle">
              {[location, date].filter(Boolean).join(' · ')}
            </p>
          )}
          <span className="inline-flex items-center gap-1.5 text-body-sm text-brand-accent mt-3">
            {ctaLabel ?? 'Learn more'}
            <IconArrow direction="end" size={12} />
          </span>
        </div>
      </Wrap>
    );
  }

  return (
    <Wrap href={href} className="group block">
      <div className="h-56 relative rounded-card overflow-hidden mb-4">
        <CardMedia src={imageSrc} label={imageLabel} />
        {badge && (
          <span className="absolute bottom-3 start-3">
            <Badge variant="glass-dark">{badge}</Badge>
          </span>
        )}
      </div>
      {eyebrow && <p className="text-ui-sm uppercase tracking-widest text-foreground-subtle mb-1">{eyebrow}</p>}
      <h3 className="text-display-3 font-normal mb-2 text-foreground">{title}</h3>
      {body && <p className="text-body-md font-light text-foreground-muted mb-3">{body}</p>}
      <span className="inline-flex items-center gap-1.5 text-body-sm text-brand-accent">
        {ctaLabel ?? 'Learn more'}
        <IconArrow direction="end" size={12} />
      </span>
    </Wrap>
  );
}
