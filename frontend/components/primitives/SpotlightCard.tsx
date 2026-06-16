'use client';
// ReactBits SpotlightCard — ported to TypeScript with RTL-safe layout.
// Cursor-following radial light via CSS custom properties; no Framer Motion.
// CSS rules for ::before live in globals.css under the `.spotlight-card` selector.
import { type ReactNode, type CSSProperties, useRef } from 'react';

export interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** Radial gradient color at the cursor. Default: rgba(255,255,255,0.12). */
  spotlightColor?: string;
}

export default function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(255,255,255,0.12)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--spotlight-x', `${x}px`);
    card.style.setProperty('--spotlight-y', `${y}px`);
  };

  const handleMouseEnter = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--spotlight-opacity', '1');
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--spotlight-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      className={`spotlight-card${className ? ` ${className}` : ''}`}
      style={{ '--spotlight-color': spotlightColor } as CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
