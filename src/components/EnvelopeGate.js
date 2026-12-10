"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WaxSeal } from "./Ornaments";
import { FlourishCorner } from "./Flourish";
import { COUPLE } from "@/data/couple";
import LottieArt from "./LottieArt";
import bouquet from "@/lottie/bouquet.json";

const EASE = [0.22, 1, 0.36, 1];
const SMOOTH = [0.65, 0, 0.35, 1];
const W = 700, H = 460; // envelope proportions

/* stages: 0 sealed · 1 seal breaks, flap opens · 2 card rises out
           3 envelope falls away, card settles in centre · 4 gone */
const TIMELINE = [
  [1, 0],
  [2, 950],
  [3, 2450],
  [4, 4300],
];

export default function EnvelopeGate({ onBurst, onDone, dates = COUPLE.dates, ready = true }) {
  const [stage, setStage] = useState(0);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage) return;
    TIMELINE.forEach(([s, at]) => {
      timers.current.push(
        setTimeout(() => {
          setStage(s);
          if (s === 3) onBurst?.();
          if (s === 4) onDone?.();
        }, at)
      );
    });
  };

  const fallAway = stage >= 3 ? { opacity: 0, y: 40 } : { opacity: 1, y: 0 };
  const fallT = { duration: 1.1, ease: EASE };

  return (
    <AnimatePresence>
      {stage < 4 && (
        <motion.div
          className="velvet fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-6"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: EASE }}
        >
          <FlourishCorner position="tl" active={ready} />
          <FlourishCorner position="br" active={ready} />

          {/* rose bouquet blooming above the envelope */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-[2] w-[min(78vw,380px)]"
            style={{ aspectRatio: `${bouquet.w} / ${bouquet.h}`, x: "-50%", y: "calc(-90% - min(27.6vw, 151px))" }}
            animate={{ opacity: stage >= 1 ? 0 : 1, scale: stage >= 1 ? 0.92 : 1 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <LottieArt data={bouquet} loop={false} active={ready} className="h-full w-full" />
          </motion.div>

          <motion.div
            role="button"
            tabIndex={0}
            aria-label="Open the invitation"
            onClick={open}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open())}
            className="relative w-[min(84vw,460px)] cursor-pointer"
            style={{ aspectRatio: `${W} / ${H}`, perspective: 1600 }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              stage === 0
                ? { opacity: 1, scale: 1, y: ["0%", "-3%", "0%"] }
                : { opacity: 1, scale: 1, y: "40%" }
            }
            transition={
              stage === 0
                ? { opacity: { duration: 1 }, scale: { duration: 1.2, ease: EASE }, y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }
                : { y: { duration: 1.6, ease: SMOOTH } }
            }
          >
            {/* back */}
            <motion.div
              className="absolute inset-0 rounded-[10px]"
              style={{ background: "linear-gradient(160deg,#5a1027,#3a0816)", boxShadow: "0 50px 90px rgba(0,0,0,.55)" }}
              animate={fallAway}
              transition={fallT}
            />

            {/* card: behind the pocket while rising, in front once it is fully out */}
            <motion.div
              className="absolute left-[6%] right-[6%] top-[5%] h-[88%] rounded-md"
              style={{ zIndex: stage >= 3 ? 10 : 2, transformOrigin: "50% 50%" }}
              animate={
                stage >= 3 ? { y: "-45%", scale: 1.32 } : stage === 2 ? { y: "-112%", scale: 1 } : { y: "0%", scale: 1 }
              }
              transition={stage >= 3 ? { duration: 1.6, ease: SMOOTH } : { duration: 1.5, ease: SMOOTH }}
            >
              <InviteCard dates={dates} />
            </motion.div>

            {/* front pocket */}
            <motion.svg
              viewBox={`0 0 ${W} ${H}`}
              className="absolute inset-0 h-full w-full"
              style={{ zIndex: 3 }}
              aria-hidden="true"
              animate={fallAway}
              transition={fallT}
            >
              <defs>
                <linearGradient id="envL" x1="0" y1="0" x2="1" y2="0.6">
                  <stop offset="0" stopColor="#7d1838" />
                  <stop offset="1" stopColor="#5e1029" />
                </linearGradient>
                <linearGradient id="envR" x1="1" y1="0" x2="0" y2="0.6">
                  <stop offset="0" stopColor="#7a1636" />
                  <stop offset="1" stopColor="#5a0f27" />
                </linearGradient>
                <linearGradient id="envB" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#8a1c3f" />
                  <stop offset="1" stopColor="#6b1230" />
                </linearGradient>
                <linearGradient id="goldLine" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#b8882b" />
                  <stop offset=".5" stopColor="#f3d98b" />
                  <stop offset="1" stopColor="#b8882b" />
                </linearGradient>
              </defs>
              <path d={`M0 8 Q0 0 8 0 L${W * 0.52} ${H * 0.56} L8 ${H} Q0 ${H} 0 ${H - 8} Z`} fill="url(#envL)" />
              <path d={`M${W} 8 Q${W} 0 ${W - 8} 0 L${W * 0.48} ${H * 0.56} L${W - 8} ${H} Q${W} ${H} ${W} ${H - 8} Z`} fill="url(#envR)" />
              <path d={`M0 ${H - 8} L${W / 2} ${H * 0.5} L${W} ${H - 8} Q${W} ${H} ${W - 8} ${H} L8 ${H} Q0 ${H} 0 ${H - 8} Z`} fill="url(#envB)" />
              <path d={`M4 ${H - 6} L${W / 2} ${H * 0.5} L${W - 4} ${H - 6}`} fill="none" stroke="url(#goldLine)" strokeWidth="1.5" opacity=".7" />
              <rect x="1" y="1" width={W - 2} height={H - 2} rx="9" fill="none" stroke="url(#goldLine)" strokeWidth="1.5" opacity=".55" />
            </motion.svg>

            {/* top flap — folds back in 3D, then drops behind the card */}
            <motion.div
              className="absolute inset-x-0 top-0"
              style={{ height: "58%", transformOrigin: "top center", transformStyle: "preserve-3d", zIndex: stage >= 2 ? 1 : 4 }}
              animate={{ rotateX: stage >= 1 ? 178 : 0, opacity: stage >= 3 ? 0 : 1 }}
              transition={{ rotateX: { duration: 1.1, ease: SMOOTH, delay: 0.2 }, opacity: fallT }}
            >
              <svg viewBox={`0 0 ${W} ${H * 0.58}`} className="h-full w-full" aria-hidden="true">
                <defs>
                  <linearGradient id="flap" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#6b1230" />
                    <stop offset="1" stopColor="#4a0d1f" />
                  </linearGradient>
                </defs>
                <path d={`M0 8 Q0 0 8 0 L${W - 8} 0 Q${W} 0 ${W} 8 L${W / 2 + 14} ${H * 0.58 - 6} Q${W / 2} ${H * 0.58 + 4} ${W / 2 - 14} ${H * 0.58 - 6} Z`} fill="url(#flap)" />
                <path d={`M2 6 L${W / 2 - 14} ${H * 0.58 - 8} M${W - 2} 6 L${W / 2 + 14} ${H * 0.58 - 8}`} stroke="url(#goldLine)" strokeWidth="1.5" opacity=".75" />
              </svg>
            </motion.div>

            {/* wax seal */}
            <motion.div
              className="absolute left-1/2 top-[56%]"
              style={{ x: "-50%", y: "-50%", zIndex: 5 }}
              animate={stage >= 1 ? { scale: 1.25, opacity: 0, rotate: -20 } : { scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <WaxSeal text={COUPLE.monogram} size={84} />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute bottom-[7%] left-0 right-0 text-center"
            animate={{ opacity: stage ? 0 : [0.5, 1, 0.5] }}
            transition={stage ? { duration: 0.4 } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="font-display text-xs uppercase tracking-[0.4em] text-gold-soft">Tap to open</p>
            <p className="mt-2 font-serif text-base italic text-cream/75">You&apos;re invited to our celebration</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* The little invitation card that comes out of the envelope */
function InviteCard({ dates }) {
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-md text-center"
      style={{
        background: "linear-gradient(170deg,#fffaf1 0%,#f6ead0 60%,#efdcb4 100%)",
        boxShadow: "0 18px 40px rgba(0,0,0,.35)",
      }}
    >
      <div className="pointer-events-none absolute inset-[5px] rounded-[4px] border border-[#c9a24a]/70" />
      <div className="pointer-events-none absolute inset-[9px] rounded-[3px] border border-[#c9a24a]/35" />
      <span className="font-display text-[clamp(6px,1.6vw,9px)] uppercase tracking-[0.35em] text-[#9a6b1e]">
        The wedding of
      </span>
      <span className="mt-[2%] whitespace-nowrap px-4 font-script text-[clamp(22px,6.4vw,38px)] leading-[1.3] text-maroon">
        {COUPLE.groomShort} <span className="font-serif text-[0.55em] italic text-[#9a6b1e]">&amp;</span> {COUPLE.brideShort}
      </span>
      <span className="mt-[2%] h-px w-1/3 bg-gradient-to-r from-transparent via-[#c9a24a] to-transparent" />
      <span className="mt-[3%] font-display text-[clamp(6px,1.6vw,9px)] uppercase tracking-[0.3em] text-[#9a6b1e]">
        {dates}
      </span>
      <span className="mt-[1.5%] font-serif text-[clamp(8px,2vw,12px)] italic text-maroon/70">Multan</span>
    </div>
  );
}
