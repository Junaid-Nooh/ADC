'use client';
import Image from 'next/image';
import Link from 'next/link';
import LogoLoop from '@/components/primitives/LogoLoop';
import type { NodeLogoItem } from '@/components/primitives/LogoLoop';

interface LogoItem {
  id: string;
  label: string;
  href?: string;
  imageSrc?: string;
  imageLabel?: string;
}

interface LogoMarqueeProps {
  items: LogoItem[];
  ariaLabel: string;
  animated?: boolean;
  fade?: boolean;
}

// Per-item hover: each logo lifts to full opacity/colour independently.
// (The previous group-hover trick doesn't survive inside LogoLoop's internal wrapper.)
const TILE = 'flex shrink-0 items-center opacity-60 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0';

function LogoTile({ item }: { item: LogoItem }) {
  const mark = item.imageSrc ? (
    <Image
      src={item.imageSrc}
      alt={item.label}
      width={180}
      height={40}
      className="h-10 w-auto object-contain"
    />
  ) : (
    <span className="text-heading-1 text-foreground whitespace-nowrap">{item.label}</span>
  );

  if (item.href) {
    return (
      <Link href={item.href} aria-label={item.label} className={TILE}>
        {mark}
      </Link>
    );
  }
  return <div className={TILE}>{mark}</div>;
}

export default function LogoMarquee({
  items,
  ariaLabel,
  animated = true,
  fade = true,
}: LogoMarqueeProps) {
  // Map our LogoItem to LogoLoop's node-item format so we keep full control
  // over rendering (Image optimisation, Link, aria, hover styles).
  const loopItems: NodeLogoItem[] = items.map(item => ({
    node: <LogoTile item={item} />,
    title: item.label,
    href: undefined, // href is handled inside LogoTile; LogoLoop must not double-wrap
  }));

  if (!animated) {
    return (
      <section className="page-x section-y-sm" aria-label={ariaLabel}>
        <div className="flex flex-wrap items-center justify-center gap-16">
          {items.map(item => (
            <LogoTile key={item.id} item={item} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="page-x section-y-sm overflow-hidden" aria-label={ariaLabel}>
      <LogoLoop
        logos={loopItems}
        speed={120}
        direction="left"
        logoHeight={40}
        gap={64}
        hoverSpeed={20}
        fadeOut={fade}
        fadeOutColor="var(--color-surface)"
        ariaLabel={ariaLabel}
      />
    </section>
  );
}
