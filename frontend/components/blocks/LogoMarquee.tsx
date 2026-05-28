import ImagePlaceholder from '../ImagePlaceholder';
import Link from 'next/link';

interface LogoItem {
  id: string;
  label: string;
  href?: string;
  imageLabel?: string;
}

interface LogoMarqueeProps {
  items: LogoItem[];
  animated?: boolean;
  fade?: boolean;
}

function LogoTile({ item }: { item: LogoItem }) {
  const tile = (
    <div className="h-20 w-40 shrink-0 bg-glass-gray-35 rounded-pill flex items-center justify-center">
      <ImagePlaceholder className="h-full w-full rounded-pill" label={item.imageLabel ?? item.label} />
    </div>
  );
  if (item.href) {
    return (
      <Link href={item.href} aria-label={item.label}>
        {tile}
      </Link>
    );
  }
  return tile;
}

export default function LogoMarquee({
  items,
  animated = true,
  fade = true,
}: LogoMarqueeProps) {
  const doubled = animated ? [...items, ...items] : items;

  return (
    <section
      className={`relative page-x section-y-sm overflow-hidden ${fade ? 'bg-fade-h' : ''}`}
      aria-label="Affiliates"
    >
      <div
        className={`flex gap-8 ${animated ? 'animate-marquee w-max' : 'flex-wrap'}`}
      >
        {doubled.map((item, i) => (
          <LogoTile key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </section>
  );
}
