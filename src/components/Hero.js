"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import LottieArt from "./LottieArt";
import ArchFrame from "./ArchFrame";
import { FlourishCorner } from "./Flourish";
import { EASE } from "./Reveal";
import { COUPLE } from "@/data/couple";
import mandala from "@/lottie/mandala.json";
import divider from "@/lottie/divider.json";
import lantern from "@/lottie/lantern.json";

export default function Hero({ play = true }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 60, damping: 20, mass: 0.6 });
  const y = useTransform(smooth, [0, 1], [0, 90]);
  const opacity = useTransform(smooth, [0, 0.85], [1, 0]);
  const haloRotate = useTransform(smooth, [0, 1], [0, 40]);

  // everything waits for the envelope, then plays in sequence
  const fade = (delay, yy = 20) => ({
    initial: { opacity: 0, y: yy },
    animate: play ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.5, delay: 0.3 + delay, ease: EASE },
  });

  return (
    <section ref={ref} className="velvet relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 py-20 sm:px-6">
      <FlourishCorner position="bl" active={play} />
      <FlourishCorner position="br" active={play} />

      {/* hanging lanterns */}
      {["left-[3%] sm:left-[8%]", "right-[3%] sm:right-[8%]"].map((pos, i) => (
        <motion.div
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 z-[5] w-[min(15vw,110px)] ${pos}`}
          style={{ aspectRatio: "160 / 420" }}
          initial={{ y: "-100%" }}
          animate={play ? { y: "0%" } : {}}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 + i * 0.25 }}
        >
          <LottieArt data={lantern} className="h-full w-full" speed={i ? 0.85 : 1} active={play} />
        </motion.div>
      ))}

      <motion.div
        aria-hidden="true"
        style={{ rotate: haloRotate, x: "-50%", y: "-50%" }}
        className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(130vw,820px)] opacity-25"
      >
        <LottieArt data={mandala} className="h-full w-full" speed={0.6} active={play} />
      </motion.div>

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-[600px]">
        <div className="relative px-[11%] pb-20 pt-[34%] sm:pt-[39%]">
          <ArchFrame play={play} />

          <div className="relative flex flex-col items-center text-center">
            {/* Bismillah + meaning */}
            <motion.p {...fade(0.2)} dir="rtl" lang="ar"
              className="gold-text px-3 font-quran text-[clamp(22px,5.6vw,34px)] leading-[2.1]">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
            </motion.p>
            <motion.p {...fade(0.35)} className="mt-1 max-w-[320px] font-display text-[10px] uppercase leading-relaxed tracking-[0.18em] text-gold-soft/90 sm:text-[11px]">
              In the name of Allah, the Most Gracious, the Most Merciful
            </motion.p>

            {/* Ayah in calligraphy */}
            <motion.p {...fade(0.55, 26)} dir="rtl" lang="ar"
              className="gold-text mt-4 px-4 font-quran text-[clamp(36px,9.5vw,62px)] leading-[2.1]">
              وَخَلَقْنَاكُمْ أَزْوَاجًا
            </motion.p>
            <motion.p {...fade(0.7)} className="-mt-2 font-serif text-[15px] italic text-cream/70">
              &ldquo;And We created you in pairs&rdquo; — An-Naba 78:8
            </motion.p>

            <motion.div {...fade(0.85, 0)} className="my-5 h-9 w-[min(70vw,280px)]">
              <LottieArt data={divider} className="h-full w-full" active={play} />
            </motion.div>

            {/* Hosts */}
            <motion.p {...fade(1.0)} className="font-display text-[clamp(17px,4.6vw,24px)] font-semibold uppercase leading-snug tracking-[0.08em] text-gold-light">
              {COUPLE.hosts}
            </motion.p>
            <motion.p {...fade(1.15)} className="mt-3 max-w-[440px] font-display text-[clamp(10px,2.6vw,12.5px)] uppercase leading-[1.9] tracking-[0.14em] text-gold-soft/90">
              {COUPLE.invitationLine}
            </motion.p>

            {/* Couple */}
            <motion.h1 {...fade(1.35, 30)} className="script mt-5 whitespace-nowrap text-[clamp(36px,10vw,80px)] text-cream [text-shadow:0_0_24px_rgba(243,217,139,0.35)]">
              {COUPLE.groom}
            </motion.h1>

            <motion.span {...fade(1.55, 10)} className="script -my-3 text-[clamp(26px,6vw,36px)] text-gold-soft">
              with
            </motion.span>

            <motion.h2 {...fade(1.7, 30)} className="script whitespace-nowrap text-[clamp(36px,10vw,80px)] text-cream [text-shadow:0_0_24px_rgba(243,217,139,0.35)]">
              {COUPLE.bride}
            </motion.h2>
            <motion.p {...fade(1.85)} className="-mt-1 font-display text-[clamp(11px,2.8vw,14px)] font-semibold uppercase tracking-[0.14em] text-gold-light">
              {COUPLE.brideParent}
            </motion.p>
          </div>
        </div>
        <motion.div
          className="mt-14 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={play ? { y: [0, 8, 0], opacity: [0.4, 0.9, 0.4] } : {}}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 2.8 }}
        >
          <span className="font-display text-[10px] uppercase tracking-[0.4em] text-gold-soft">Scroll</span>
          <span className="mt-1 text-lg text-gold-soft">⌄</span>
        </motion.div>
      </motion.div>

    </section>
  );
}
