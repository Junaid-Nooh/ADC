import Image from "next/image";
import Badge from "./Badge";
import IconArrow from "./IconArrow";
import ImagePlaceholder from "./ImagePlaceholder";

export interface NewsEventCardProps {
  type: string;
  title: string;
  date: string;
  location: string;
  href?: string;
  imageSrc?: string;
  /** Width + snap class — e.g. "shrink-0 w-64 snap-start". Caller controls carousel sizing. */
  className?: string;
}

/**
 * Single card for the Latest News & Events carousel.
 * Animation wrapper (motion.a entrance) is applied by the parent — keeps this component
 * server-renderable and reusable outside animated contexts.
 */
export default function NewsEventCard({
  type,
  title,
  date,
  location,
  href = "#",
  imageSrc,
  className = "",
}: NewsEventCardProps) {
  return (
    <a href={href} className={`group flex flex-col ${className}`}>
      {/* Image — ~square aspect ratio per Figma (442×416 ≈ 0.94:1) */}
      <div className="relative overflow-hidden rounded-card mb-4 h-60">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-cover"
            sizes="260px"
          />
        ) : (
          <ImagePlaceholder className="w-full h-full" label={type} />
        )}
        <Badge variant="glass-light" className="absolute top-3 inset-s-3">
          {type}
        </Badge>
      </div>

      {/* Title */}
      <h3 className="text-heading-1 font-bold text-foreground leading-snug flex-1 mb-4">
        {title}
      </h3>

      {/* Divider + meta row */}
      <div className="border-t border-divider pt-3 flex items-start justify-between">
        <div className="text-ui-md text-foreground-subtle leading-snug">
          <p>{date}</p>
          {location && <p>{location}</p>}
        </div>
        <span className="text-foreground-subtle group-hover:text-foreground transition-colors ms-3 mt-0.5 shrink-0">
          <IconArrow direction="end" size={12} />
        </span>
      </div>
    </a>
  );
}
