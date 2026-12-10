"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import LottieArt from "./LottieArt";
import { FlourishCorner } from "./Flourish";
import { petalShower } from "./celebrate";
import bouquet from "@/lottie/bouquet.json";
import divider from "@/lottie/divider.json";
import lantern from "@/lottie/lantern.json";

export default function Closing() {
  const [prayed, setPrayed] = useState(false);

  const sendDuas = () => {
    petalShower();
    setPrayed(true);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-deep to-maroon-night px-6 pb-32 pt-28 text-center">
      <FlourishCorner position="bl" />
      <FlourishCorner position="br" />
      {["left-[4%] sm:left-[12%]", "right-[4%] sm:right-[12%]"].map((pos, i) => (
        <div key={pos} aria-hidden="true" className={`pointer-events-none absolute top-0 w-[min(13vw,90px)] ${pos}`} style={{ aspectRatio: "160 / 420" }}>
          <LottieArt data={lantern} className="h-full w-full" speed={i ? 0.8 : 0.95} />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <div className="w-[min(70vw,320px)]" style={{ aspectRatio: `${bouquet.w} / ${bouquet.h}` }}>
          <LottieArt data={bouquet} loop={false} className="h-full w-full" />
        </div>

        <Reveal delay={0.05}>
          <p className="mx-auto mt-4 max-w-[440px] font-serif text-[clamp(16px,4vw,19px)] italic leading-[1.75] text-gold-soft/85">
            &ldquo;He put love and mercy between your hearts.&rdquo;
            <span className="mt-1 block font-display text-[10px] not-italic uppercase tracking-[0.35em] text-gold-soft/70">Surah Ar-Rum · 30:21</span>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mb-8 mt-6 max-w-[480px] font-serif text-[clamp(20px,5vw,26px)] italic leading-[1.75] text-cream/90">
            Your presence and prayers are the greatest blessing we could ask for as we begin this new
            chapter, by the grace of Allah.
          </p>
        </Reveal>

        {/* interactive: shower the couple with duas */}
        <Reveal delay={0.15}>
          <motion.button
            type="button"
            onClick={sendDuas}
            whileTap={{ scale: 0.95 }}
            className="relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-8 py-4 font-display text-[12px] uppercase tracking-[0.25em] text-maroon-deep shadow-[0_10px_30px_rgba(212,175,55,.35)]"
          >
            <span className="text-lg">🤲</span>
            {prayed ? "Send more duas" : "Send your duas"}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              animate={{ x: ["0%", "450%"] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.6, ease: "easeInOut" }}
            />
          </motion.button>
        </Reveal>
        <div className="min-h-[64px]">
          <AnimatePresence>
            {prayed && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="mt-5 font-serif text-lg italic text-gold-light"
              >
                JazakAllah khair! Your duas mean the world to us 💛
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-4 font-display text-[11px] uppercase tracking-[0.4em] text-gold-soft">With love &amp; gratitude</p>
        </Reveal>
        <Reveal delay={0.28}>
          <h2 className="script gold-text mt-3 whitespace-nowrap text-[clamp(38px,10.5vw,80px)]">Shahzaib &amp; Farda</h2>
        </Reveal>
        <div className="mt-4 h-9 w-[min(76vw,300px)]">
          <LottieArt data={divider} className="h-full w-full" />
        </div>
        <Reveal delay={0.35}>
          <p className="mt-6 font-display text-[11px] uppercase tracking-[0.3em] text-cream/40">
            We can&apos;t wait to celebrate with you 💛
          </p>
        </Reveal>
      </div>
    </section>
  );
}
