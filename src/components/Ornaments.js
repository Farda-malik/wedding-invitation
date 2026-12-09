"use client";

import { useEffect, useState } from "react";

/* ============================================================
   Hand-drawn SVG ornaments — gold florals, arches, seal, divider
   All pure vector, themeable via currentColor / gradients.
   ============================================================ */

const GoldDefs = () => (
  <defs>
    <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#b8882b" />
      <stop offset="35%" stopColor="#f3d98b" />
      <stop offset="55%" stopColor="#d4af37" />
      <stop offset="80%" stopColor="#fff3c4" />
      <stop offset="100%" stopColor="#b8882b" />
    </linearGradient>
    <radialGradient id="roseGrad" cx="40%" cy="35%" r="70%">
      <stop offset="0%" stopColor="#9a1b38" />
      <stop offset="60%" stopColor="#6b1230" />
      <stop offset="100%" stopColor="#3e0a1b" />
    </radialGradient>
    <radialGradient id="roseLight" cx="40%" cy="35%" r="70%">
      <stop offset="0%" stopColor="#fff8ec" />
      <stop offset="70%" stopColor="#f3e4c3" />
      <stop offset="100%" stopColor="#d9c390" />
    </radialGradient>
  </defs>
);

/* Thin gold double-line arch frame (the mehraab) */
export function ArchFrame({ className = "" }) {
  return (
    <svg
      viewBox="0 0 300 520"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      <GoldDefs />
      <g fill="none" stroke="url(#goldGrad)" strokeWidth="1.5">
        <path d="M18 512 L18 150 Q18 40 150 24 Q282 40 282 150 L282 512" />
        <path d="M26 512 L26 152 Q26 50 150 34 Q274 50 274 152 L274 512" opacity="0.7" />
      </g>
      {/* little diamond flourish mid-sides */}
      {[60, 240].map((y) =>
        [18, 282].map((x) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y + 180})`} fill="url(#goldGrad)">
            <path d="M0 -7 L5 0 L0 7 L-5 0 Z" />
          </g>
        ))
      )}
    </svg>
  );
}

/* Ornamental divider with center diamond */
export function Divider({ className = "" }) {
  return (
    <svg viewBox="0 0 220 24" className={`mx-auto my-6 w-[220px] ${className}`} aria-hidden="true">
      <GoldDefs />
      <g stroke="url(#goldGrad)" strokeWidth="1.4" fill="url(#goldGrad)">
        <line x1="10" y1="12" x2="92" y2="12" />
        <line x1="128" y1="12" x2="210" y2="12" />
        <path d="M110 4 L118 12 L110 20 L102 12 Z" />
        <circle cx="92" cy="12" r="2.2" stroke="none" />
        <circle cx="128" cy="12" r="2.2" stroke="none" />
      </g>
    </svg>
  );
}

/* Wax seal with monogram */
/* Measure the real ink box of the monogram so it is optically centred.
   (textAnchor="middle" centres the advance width, and script swashes throw that off.) */
function useInkCentre(text, font) {
  const [pos, setPos] = useState({ x: 50, y: 50, anchor: "middle", baseline: "central" });
  useEffect(() => {
    let alive = true;
    const measure = () => {
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = font;
      const m = ctx.measureText(text);
      if (!m.actualBoundingBoxAscent && !m.actualBoundingBoxRight) return;
      const x = 50 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2;
      const y = 50 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
      if (alive) setPos({ x, y, anchor: "start", baseline: "alphabetic" });
    };
    (document.fonts?.load(font) ?? Promise.resolve()).then(measure, measure);
    return () => {
      alive = false;
    };
  }, [text, font]);
  return pos;
}

/* Wax seal with monogram */
export function WaxSeal({ text = "S&F", size = 86 }) {
  const FONT_SIZE = 24;
  const pos = useInkCentre(text, `${FONT_SIZE}px "Great Vibes"`);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <GoldDefs />
      <radialGradient id="wax" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#9a1b38" />
        <stop offset="70%" stopColor="#5e0f24" />
        <stop offset="100%" stopColor="#3a0813" />
      </radialGradient>
      {/* scalloped edge */}
      <g fill="url(#wax)">
        <circle cx="50" cy="50" r="42" />
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <circle key={i} cx={50 + Math.cos(a) * 42} cy={50 + Math.sin(a) * 42} r="5" />;
        })}
      </g>
      <circle cx="50" cy="50" r="36" fill="none" stroke="url(#goldGrad)" strokeWidth="1.4" opacity="0.8" />
      <text
        x={pos.x}
        y={pos.y}
        textAnchor={pos.anchor}
        dominantBaseline={pos.baseline}
        fontFamily="'Great Vibes', cursive"
        fontSize={FONT_SIZE}
        fill="url(#goldGrad)"
      >
        {text}
      </text>
    </svg>
  );
}
