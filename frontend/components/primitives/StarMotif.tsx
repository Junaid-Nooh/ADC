import { CROSSHAIR_STAR_SIZE } from "@/lib/crosshair";

export const STAR_PATH =
  "M0 50C27.5 50 50 27.5 50 0C50 27.5 72.5 50 100 50C72.5 50 50 72.5 50 100C50 72.5 27.5 50 0 50Z";

// Visual stroke weight in px — constant at every rendered size.
export const STAR_STROKE_PX = 2.5;

// Named color presets — import these instead of hardcoding hex values.
export const STAR_ON_DARK  = { stroke: "white",    strokeOpacity: 0.2 } as const;
export const STAR_ON_LIGHT = { stroke: "var(--color-brand-accent)", strokeOpacity: 1 } as const;

interface StarMotifProps {
  size?:          number;
  stroke?:        string;
  strokeOpacity?: number;
}

export default function StarMotif({
  size          = CROSSHAIR_STAR_SIZE,
  stroke        = STAR_ON_DARK.stroke,
  strokeOpacity = STAR_ON_DARK.strokeOpacity,
}: StarMotifProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block" }}
    >
      <path
        d={STAR_PATH}
        stroke={stroke}
        strokeOpacity={strokeOpacity}
        strokeWidth={STAR_STROKE_PX * (100 / size)}
        strokeLinejoin="bevel"
      />
    </svg>
  );
}
