"use client";

import Reveal from "./Reveal";
import LottieArt from "./LottieArt";
import { FlourishCorner } from "./Flourish";
import bloom from "@/lottie/rose-bloom.json";
import divider from "@/lottie/divider.json";
import lantern from "@/lottie/lantern.json";

export default function Closing() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-deep to-maroon-night px-6 py-32 text-center">
      <FlourishCorner position="bl" />
      <FlourishCorner position="br" />
      {["left-[4%] sm:left-[12%]", "right-[4%] sm:right-[12%]"].map((pos, i) => (
        <div key={pos} aria-hidden="true" className={`pointer-events-none absolute top-0 w-[min(13vw,90px)] ${pos}`} style={{ aspectRatio: "160 / 420" }}>
          <LottieArt data={lantern} className="h-full w-full" speed={i ? 0.8 : 0.95} />
        </div>
      ))}

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center">
        <LottieArt data={bloom} className="h-24 w-24" speed={0.8} />
        <Reveal delay={0.05}>
          <p className="mx-auto mt-6 max-w-[440px] font-serif text-[clamp(16px,4vw,19px)] italic leading-[1.75] text-gold-soft/85">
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
        <Reveal delay={0.2}>
          <p className="font-display text-[11px] uppercase tracking-[0.4em] text-gold-soft">With love &amp; gratitude</p>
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
