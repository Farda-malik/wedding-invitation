"use client";

import { motion } from "framer-motion";
import { WaxSeal } from "./Ornaments";
import { FlourishCorner } from "./Flourish";
import { EASE } from "./Reveal";
import { COUPLE } from "@/data/couple";

/* Shown at the bare address and at any unknown link.
   Deliberately reveals no events, dates or venues. */
export default function PersonalLinkNotice() {
  const fade = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.4, delay, ease: EASE },
  });

  return (
    <main className="velvet relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center">
      <FlourishCorner position="tl" />
      <FlourishCorner position="br" />

      <div className="relative z-10 flex max-w-md flex-col items-center">
        <motion.div {...fade(0.1)}>
          <WaxSeal text={COUPLE.monogram} size={110} />
        </motion.div>

        <motion.p {...fade(0.3)} className="mt-8 font-display text-[11px] uppercase tracking-[0.4em] text-gold-soft">
          The wedding of
        </motion.p>
        <motion.h1 {...fade(0.45)} className="script gold-text mt-2 whitespace-nowrap text-[clamp(40px,11vw,68px)]">
          {COUPLE.groomShort} &amp; {COUPLE.brideShort}
        </motion.h1>

        <motion.div {...fade(0.6)} className="my-6 flex items-center gap-3">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
          <span className="h-2 w-2 rotate-45 bg-gold-light" />
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <motion.p {...fade(0.75)} className="font-serif text-[clamp(18px,4.6vw,22px)] italic leading-relaxed text-cream/85">
          This invitation is personal.
          <br />
          Please open the link that was shared with you.
        </motion.p>
      </div>
    </main>
  );
}
