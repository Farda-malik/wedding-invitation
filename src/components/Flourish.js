"use client";

import LottieArt from "./LottieArt";
import corner from "@/lottie/flourish-corner.json";

/* Gold line-art floral corner (Lottie) — draws itself in, then sways */
export function FlourishCorner({ position = "tl", size = "min(44vw, 340px)", className = "", active = true }) {
  const place = {
    tl: { top: 0, left: 0, transform: "none" },
    tr: { top: 0, right: 0, transform: "scaleX(-1)" },
    bl: { bottom: 0, left: 0, transform: "scaleY(-1)" },
    br: { bottom: 0, right: 0, transform: "scale(-1,-1)" },
  };
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-[1] opacity-90 ${className}`}
      style={{ width: size, aspectRatio: "1 / 1", ...place[position] }}
    >
      <LottieArt data={corner} className="h-full w-full" active={active} />
    </div>
  );
}
