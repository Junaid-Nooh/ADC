import type { ReactNode } from "react";
import IconArrow from "@/components/IconArrow";

const SIZE = {
  sm: { pad: "p-4",  title: "text-ui-md",    svg: "[&>svg]:w-24 [&>svg]:h-24", img: 110, cta: "px-4 py-2.5 text-badge" },
  lg: { pad: "p-12", title: "text-display-2", svg: "[&>svg]:w-40 [&>svg]:h-40", img: 200, cta: "px-5 py-2 text-body-sm" },
} as const;

const pad2 = (n: number) => String(n).padStart(2, "0");

export interface ReportCardProps {
  title: string;
  body?: string;
  meta?: string;
  reportTag?: string;
  icon?: ReactNode;
  iconSrc: string;
  readCtaLabel: string;
  ctaArrow?: boolean;
  size: "sm" | "lg";
  showCta: boolean;
  /** Light background variant — flips all text to dark tokens */
  isLight?: boolean;
  /** Slide counter shown bottom-left (lg only) */
  counter?: { current: number; total: number };
}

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
  isLight = false,
  counter,
}: ReportCardProps) {
  const s = SIZE[size];
  const titleColor  = isLight ? "text-[#0c1a2e]"      : "text-surface";
  const mutedColor  = isLight ? "text-[#0c1a2e]/70"   : "text-surface/80";
  const faintColor  = isLight ? "text-[#0c1a2e]/50"   : "text-surface/50";
  const ctaBg       = isLight ? "bg-[#0c1a2e] text-surface" : "bg-surface text-foreground";

  return (
    <div className={`relative z-10 flex flex-col h-full ${s.pad}`}>
      {reportTag && (
        <span className={`text-badge uppercase tracking-widest font-medium ${faintColor} mb-2`}>{reportTag}</span>
      )}

      <p className={`${s.title} font-medium ${titleColor} leading-tight line-clamp-2`}>{title}</p>

      {size === "lg" && body && (
        <p className={`text-body-sm font-light ${mutedColor} leading-snug line-clamp-2 mt-2`}>{body}</p>
      )}

      {/* Icon hero */}
      <div className={`flex-1 min-h-0 flex items-center justify-center ${isLight ? "text-[#0c1a2e]" : "text-surface"}`}>
        {icon ? (
          <span aria-hidden="true" className={s.svg}>{icon}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={iconSrc} alt="" width={s.img} height={s.img} className="object-contain" aria-hidden="true" />
        )}
      </div>

      {/* Bottom row: counter + meta + CTA */}
      <div className="flex flex-col gap-3">
        {meta && <p className={`text-badge ${faintColor}`}>{meta}</p>}
        <div className="flex items-center justify-between">
          {size === "lg" && counter && (
            <span className={`text-body-md font-light tabular-nums ${faintColor}`} aria-hidden="true">
              {pad2(counter.current)}/{pad2(counter.total)}
            </span>
          )}
          {showCta && (
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center gap-2 rounded-btn font-medium ${ctaBg} ${s.cta}`}
            >
              {readCtaLabel}
              {ctaArrow && <IconArrow direction="end" size={size === "lg" ? 14 : 12} />}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
