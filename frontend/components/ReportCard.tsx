import Image from "next/image";
import type { ReactNode } from "react";
import IconArrow from "@/components/IconArrow";

// Size deltas centralized — sm = mobile card, lg = desktop card. Same visual language,
// only padding / type / media scale. Keeps the two breakpoints from drifting.
const SIZE = {
  sm: { pad: "p-4", title: "text-ui-md", svg: "[&>svg]:w-24 [&>svg]:h-24", img: 110, cta: "px-4 py-2.5 text-badge" },
  lg: { pad: "p-6", title: "text-heading-1", svg: "[&>svg]:w-40 [&>svg]:h-40", img: 200, cta: "px-5 py-2 text-body-sm" },
} as const;

export interface ReportCardProps {
  title: string;
  body?: string;
  meta?: string;
  reportTag?: string;
  /** SVG/component icon (e.g. a Lucide icon); takes precedence over iconSrc. */
  icon?: ReactNode;
  /** Image icon — caller resolves the GLASS_ICONS fallback before passing. */
  iconSrc: string;
  readCtaLabel: string;
  /** When true, render a trailing arrow after the label. */
  ctaArrow?: boolean;
  size: "sm" | "lg";
  /** Render the View Report button (caller passes active state — only the active card shows it). */
  showCta: boolean;
}

/**
 * Presentational content for a Sector Report card. Returns a fragment that drops into the
 * carousel's `relative` `motion.button` shell — that shell owns sizing, motion, and interaction;
 * this component owns the card's visual content at both breakpoints.
 */
export default function ReportCard({
  title,
  body,
  meta,
  reportTag,
  icon,
  iconSrc,
  readCtaLabel,
  ctaArrow = false,
  size,
  showCta,
}: ReportCardProps) {
  const s = SIZE[size];

  return (
    <>
      {/* brightness lifts the navy base so the card reads less murky while keeping the 3D rim glow */}
      <Image src="/images/home/icon-bg.png" alt="" fill className="object-cover brightness-110" aria-hidden="true" />

      <div className={`relative z-10 flex flex-col h-full ${s.pad}`}>
        {/* Category badge (optional — omit for the editorial home card) */}
        {reportTag && (
          <span className="text-badge text-surface/60 uppercase tracking-widest mb-2">{reportTag}</span>
        )}

        {/* Title — clamped so varying title lengths keep the icon at a consistent height card-to-card */}
        <p className={`${s.title} font-medium text-surface leading-tight line-clamp-2`}>{title}</p>

        {/* Supporting body — sits under the title, above the icon hero. Desktop only; the small card's title is already tiny */}
        {size === "lg" && body && (
          <p className="text-body-sm font-light text-surface/80 leading-snug line-clamp-2 mt-2">{body}</p>
        )}

        {/* Icon hero — component icon takes precedence over the image. min-h-0 lets it shrink. */}
        <div className="flex-1 min-h-0 flex items-center justify-center text-surface">
          {icon ? (
            <span aria-hidden="true" className={s.svg}>{icon}</span>
          ) : (
            <Image src={iconSrc} alt="" width={s.img} height={s.img} className="object-contain" aria-hidden="true" />
          )}
        </div>

        {/* Anchored under the icon: optional meta + CTA */}
        <div className="flex flex-col gap-4">
          {meta && <p className="text-badge text-surface/50">{meta}</p>}
          {showCta && (
            // Styled as a primary button — the parent motion.button owns the interaction
            // (<button> inside <button> is invalid HTML, so this is an aria-hidden span).
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center gap-2 self-start rounded-btn bg-surface text-foreground font-medium ${s.cta}`}
            >
              {readCtaLabel}
              {ctaArrow && <IconArrow direction="end" size={size === "lg" ? 14 : 12} />}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
