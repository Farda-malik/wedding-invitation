"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LottieArt from "./LottieArt";
import { EASE } from "./Reveal";
import { COUPLE } from "@/data/couple";
import couple from "@/lottie/couple.json";

/* Opening scene: a one-line gold drawing of the couple sketches itself,
   the names fade in, then it lifts away to reveal the envelope.
   Tap anywhere to skip. */
export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState("drawing"); // drawing → named → leaving → gone
  const timers = useRef([]);
  const finished = useRef(false);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    setPhase("leaving");
    timers.current.push(setTimeout(() => setPhase("gone"), 1100));
    timers.current.push(setTimeout(() => onDone?.(), 500));
  };

  useEffect(() => {
    // names appear while the bride is being drawn; safety net if the drawing never reports completion
    timers.current.push(setTimeout(() => setPhase((p) => (p === "drawing" ? "named" : p)), 3000));
    timers.current.push(setTimeout(finish, 9000));
    const t = timers.current;
    return () => t.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {phase !== "gone" && (
        <motion.div
          className="velvet fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center px-6"
          onClick={finish}
          initial={{ opacity: 1 }}
          animate={phase === "leaving" ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.08),transparent_60%)]" />

          <div className="relative w-[min(88vw,560px)]" style={{ aspectRatio: `${couple.w} / ${couple.h}` }}>
            <LottieArt
              data={couple}
              loop={false}
              speed={1.25}
              className="h-full w-full drop-shadow-[0_0_10px_rgba(243,217,139,0.35)]"
              onComplete={() => {
                setPhase("named");
                timers.current.push(setTimeout(finish, 1300));
              }}
            />
          </div>

          <motion.div
            className="mt-6 flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 14 }}
            animate={phase === "drawing" ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: EASE }}
          >
            <span className="script gold-text whitespace-nowrap text-[clamp(38px,10vw,64px)]">
              {COUPLE.groomShort} &amp; {COUPLE.brideShort}
            </span>
            <span className="mt-1 font-display text-[10px] uppercase tracking-[0.45em] text-gold-soft/80">
              are getting married
            </span>
          </motion.div>

          <motion.p
            className="absolute bottom-8 font-display text-[10px] uppercase tracking-[0.35em] text-cream/40"
            animate={{ opacity: [0.25, 0.6, 0.25] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          >
            Tap to skip
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
