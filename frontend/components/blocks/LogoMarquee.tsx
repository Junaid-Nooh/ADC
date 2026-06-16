'use client';
import type React from 'react';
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
  /** 'light' (default) — white bg, grayscale logos. 'dark' — foreground bg, inverted logos, editorial strip. */
  tone?: 'light' | 'dark';
}

function LogoTile({ item, dark }: { item: LogoItem; dark: boolean }) {
  // On dark bg: white/inverted logos — brightness-0 + invert makes any PNG/SVG white.
  // On light bg: grayscale treatment.
  const TILE = dark
    ? 'flex shrink-0 items-center opacity-50 transition-opacity duration-300 hover:opacity-100'
    : 'flex shrink-0 items-center opacity-60 grayscale transition-[opacity,filter] duration-300 hover:opacity-100 hover:grayscale-0';

  const mark = item.imageSrc ? (
    <Image
      src={item.imageSrc}
      alt={item.label}
      width={180}
      height={40}
      className={`h-10 w-auto object-contain${dark ? ' brightness-0 invert' : ''}`}
    />
  ) : (
    <span className={`text-heading-1 whitespace-nowrap ${dark ? 'text-surface' : 'text-foreground'}`}>
      {item.label}
    </span>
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
  tone = 'light',
}: LogoMarqueeProps) {
  const dark = tone === 'dark';
  const fadeColor = dark ? 'var(--color-foreground)' : 'var(--color-surface)';
  const sectionBg = dark ? 'bg-foreground' : '';

  const loopItems: NodeLogoItem[] = items.map(item => ({
    node: <LogoTile item={item} dark={dark} />,
    title: item.label,
    href: undefined,
  }));

  if (!animated) {
    return (
      <section className={`page-x section-y-sm ${sectionBg}`} aria-label={ariaLabel}>
        <div className="flex flex-wrap items-center justify-center gap-16">
          {items.map(item => (
            <LogoTile key={item.id} item={item} dark={dark} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={`section-y-sm overflow-hidden ${sectionBg}`} aria-label={ariaLabel}>
      <LogoLoop
        logos={loopItems}
        speed={120}
        direction="left"
        logoHeight={40}
        gap={64}
        hoverSpeed={20}
        fadeOut={fade}
        fadeOutColor={fadeColor}
        style={!dark ? { '--logoloop-fadeColorEnd': 'rgba(255,255,255,0)' } as React.CSSProperties : undefined}
        ariaLabel={ariaLabel}
      />
    </section>
  );
}
