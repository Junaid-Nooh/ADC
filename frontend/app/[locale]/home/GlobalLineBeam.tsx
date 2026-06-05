"use client";

import MotionBeam from "@/components/primitives/MotionBeam";
import { CROSSHAIR_TRACK_INSET } from "@/lib/crosshair";

// Fixed animated beam that always sweeps through the viewport, regardless of
// scroll depth. The static track in page.tsx provides the full-height line;
// this component handles the animated sweep only.
export default function GlobalLineBeam() {
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 h-screen w-0.5 overflow-hidden pointer-events-none z-[15]"
      style={{ insetInlineEnd: CROSSHAIR_TRACK_INSET }}
    >
      <MotionBeam
        axis="y"
        from={-200}
        to="calc(100vh + 200px)"
        duration={1.5}
        className="start-0 w-full h-15"
        style={{
          background:
            "linear-gradient(to bottom, transparent, white 50%, transparent)",
        }}
      />
    </div>
  );
}
