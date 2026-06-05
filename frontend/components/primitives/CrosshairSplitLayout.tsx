import type { ReactNode } from "react";
import { CROSSHAIR_END_OFFSET } from "@/lib/crosshair";

interface CrosshairSplitLayoutProps {
  /** Main content — fills the zone left of the global vertical line (85%). */
  children: ReactNode;
  /** Content placed in the 15% gutter to the right of the global vertical line. */
  gutter: ReactNode;
  /** Vertical alignment of the outer flex row. Default: "start". */
  align?: "start" | "center" | "end";
  className?: string;
}

/**
 * Full-width flex row split at the global crosshair vertical line:
 *   [flex-1 main zone with page-x inline-start padding] [CROSSHAIR_END_OFFSET gutter]
 *
 * Use for any section that needs content in the main zone and nav / decorative
 * elements (arrows, labels) in the right gutter — e.g. HomeServicesSection,
 * LatestNewsEventsSection.
 *
 * The gutter column is centred horizontally by default; pass a flex container
 * as `gutter` if you need custom internal alignment.
 */
export default function CrosshairSplitLayout({
  children,
  gutter,
  align = "start",
  className = "",
}: CrosshairSplitLayoutProps) {
  const alignClass =
    align === "center"
      ? "items-center"
      : align === "end"
        ? "items-end"
        : "items-start";

  return (
    <div className={`flex ${alignClass} ${className}`}>
      {/* 85% main zone */}
      <div
        className="flex-1 min-w-0"
        style={{ paddingInlineStart: "var(--spacing-page-x)" }}
      >
        {children}
      </div>

      {/* 15% gutter — centred on the global vertical line */}
      <div
        className="shrink-0 flex items-center justify-center"
        style={{ width: CROSSHAIR_END_OFFSET }}
      >
        {gutter}
      </div>
    </div>
  );
}
