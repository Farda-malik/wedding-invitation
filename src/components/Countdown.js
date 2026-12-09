"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import LottieArt from "./LottieArt";
import bloom from "@/lottie/rose-bloom.json";

const DEFAULT_TARGET = new Date("2027-01-15T19:00:00+05:00").getTime();

function diffParts(target) {
  let diff = target - Date.now();
  if (diff <= 0) return null;
  const d = Math.floor(diff / 86400000); diff -= d * 86400000;
  const h = Math.floor(diff / 3600000); diff -= h * 3600000;
  const m = Math.floor(diff / 60000); diff -= m * 60000;
  const s = Math.floor(diff / 1000);
  return { d, h, m, s };
}

const pad = (n) => String(n).padStart(2, "0");

/* each digit pair slides softly when it changes */
function Num({ value }) {
  return (
    <span className="relative block h-[1.1em] overflow-hidden font-display text-[clamp(30px,9vw,48px)] font-semibold leading-[1.1] tabular-nums text-cream">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={value}
          className="block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Countdown({
  target = DEFAULT_TARGET,
  title = "Counting down to the celebrations",
  sub = "Beginning 15 January 2027",
}) {
  const [t, setT] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setT(diffParts(target));
    const iv = setInterval(() => setT(diffParts(target)), 1000);
    return () => clearInterval(iv);
  }, [target]);

  const units = t ? [{ n: t.d, l: "Days" }, { n: t.h, l: "Hours" }, { n: t.m, l: "Minutes" }, { n: t.s, l: "Seconds" }] : [];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-deep via-maroon to-maroon-deep px-6 py-28 text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <LottieArt data={bloom} className="h-28 w-28" speed={0.8} />
        <Reveal>
          <p className="mt-6 font-display text-xs uppercase tracking-[0.4em] text-gold-soft">{title}</p>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-3 font-serif text-lg italic text-cream/80">{sub}</p>
        </Reveal>

        {mounted && t && (
          <Reveal delay={0.2} className="mt-10 w-full">
            <div className="mx-auto grid max-w-xl grid-cols-4 gap-3 sm:gap-5">
              {units.map((u) => (
                <div
                  key={u.l}
                  className="flex flex-col items-center rounded-2xl border border-gold/25 bg-gradient-to-b from-gold/[0.1] to-transparent px-1 py-5"
                  style={{ boxShadow: "0 20px 40px rgba(0,0,0,.35), inset 0 1px 0 rgba(243,217,139,.15)" }}
                >
                  <Num value={pad(u.n)} />
                  <span className="mt-3 font-display text-[9px] uppercase tracking-[0.2em] text-gold-soft sm:text-[10px]">{u.l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        )}
        {mounted && !t && <p className="script gold-text mt-8 text-5xl">The day is here!</p>}
      </div>
    </section>
  );
}
