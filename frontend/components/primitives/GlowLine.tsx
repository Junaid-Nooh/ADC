/**
 * GlowLine — a luminous vertical separator.
 *
 * A single-pixel-wide vertical line with a centre-bright gradient and a soft
 * outer glow. Drop it anywhere as a visual boundary marker between content
 * sections. All sizing and positioning come from the parent via className.
 */

export interface GlowLineProps {
  /** Tailwind utility classes for sizing and position (e.g. "h-64 self-center"). */
  className?: string;
}

export default function GlowLine({ className }: GlowLineProps) {
  return (
    <div
      className={`pointer-events-none w-px shrink-0 ${className ?? ''}`}
      aria-hidden="true"
      style={{
        background:
          'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.15) 12%, rgba(255,255,255,0.75) 35%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.75) 65%, rgba(255,255,255,0.15) 88%, transparent 100%)',
        boxShadow: '0 0 10px 2px rgba(255,255,255,0.25)',
      }}
    />
  );
}
