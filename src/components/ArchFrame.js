"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
const GOLD = "#d4af37";

/* Double gold "mehraab" arch. The domed top keeps its shape at any size
   (fixed 2:1 cap); only the straight sides stretch with the content. */
export default function ArchFrame({ play = true }) {
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex flex-col"
      initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0 }}
      animate={play ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 } : {}}
      transition={{ duration: 2.4, ease: EASE, delay: 0.1 }}
    >
      {/* dome */}
      <div className="relative w-full" style={{ aspectRatio: "2 / 1" }}>
        <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="archGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#b8882b" />
              <stop offset=".35" stopColor="#f3d98b" />
              <stop offset=".6" stopColor="#d4af37" />
              <stop offset="1" stopColor="#b8882b" />
            </linearGradient>
          </defs>
          <path
            d="M16 200 L16 192 C16 176 28 168 44 168 L58 168 C62 100 128 46 200 24 C272 46 338 100 342 168 L356 168 C372 168 384 176 384 192 L384 200 Z"
            fill="rgba(28,3,9,0.5)"
          />
          <path
            d="M16 200 L16 192 C16 176 28 168 44 168 L58 168 C62 100 128 46 200 24 C272 46 338 100 342 168 L356 168 C372 168 384 176 384 192 L384 200"
            fill="none" stroke="url(#archGold)" strokeWidth="2"
          />
          <path
            d="M28 200 C28 188 36 182 50 182 L70 182 C76 118 138 68 200 48 C262 68 324 118 330 182 L350 182 C364 182 372 188 372 200"
            fill="none" stroke="url(#archGold)" strokeWidth="1" opacity=".75"
          />
        </svg>
        <Gem className="left-1/2 top-[12%] -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* straight body */}
      <div className="relative flex-1">
        <div className="absolute inset-x-[4%] bottom-0 top-0 border-x-2 border-b-2" style={{ borderColor: GOLD, background: "rgba(28,3,9,0.38)" }} />
        <div className="absolute inset-x-[7%] bottom-[10px] top-0 border-x border-b opacity-70" style={{ borderColor: GOLD }} />
        <Medallion className="left-[4%] top-[40%] -translate-x-1/2 -translate-y-1/2" />
        <Medallion className="right-[4%] top-[40%] -translate-y-1/2 translate-x-1/2" />
        <BaseOrnament className="bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2" />
      </div>
    </motion.div>
  );
}

function Medallion({ className }) {
  return (
    <svg viewBox="0 0 40 80" className={`absolute h-16 w-8 ${className}`}>
      <rect x="14" y="10" width="12" height="60" fill="#2e0613" />
      <g fill="none" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round">
        <path d="M20 4 C8 16 8 28 20 40 C32 28 32 16 20 4 Z" />
        <path d="M20 76 C8 64 8 52 20 40 C32 52 32 64 20 76 Z" />
        <path d="M6 40 C10 34 14 34 20 40 C26 34 30 34 34 40" />
      </g>
      <path d="M20 33 L25 40 L20 47 L15 40 Z" fill="#f3d98b" />
    </svg>
  );
}

function Gem({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={`absolute h-5 w-5 ${className}`}>
      <path d="M12 2 L20 12 L12 22 L4 12 Z" fill="#2e0613" stroke="#f3d98b" strokeWidth="1.4" />
      <circle cx="12" cy="12" r="2.4" fill="#f3d98b" />
    </svg>
  );
}

function BaseOrnament({ className }) {
  return (
    <svg viewBox="0 0 120 40" className={`absolute h-9 w-28 ${className}`}>
      <rect x="40" y="12" width="40" height="16" fill="#2e0613" />
      <g fill="none" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round">
        <path d="M60 20 C48 8 36 8 30 16 C26 22 32 28 38 24" />
        <path d="M60 20 C72 8 84 8 90 16 C94 22 88 28 82 24" />
        <path d="M60 20 C48 32 36 32 30 24" opacity=".6" />
        <path d="M60 20 C72 32 84 32 90 24" opacity=".6" />
      </g>
      <path d="M60 11 L67 20 L60 29 L53 20 Z" fill="#2e0613" stroke="#f3d98b" strokeWidth="1.4" />
      <circle cx="60" cy="20" r="2.6" fill="#f3d98b" />
    </svg>
  );
}
