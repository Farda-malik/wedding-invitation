"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Reveal, { EASE } from "./Reveal";
import LottieArt from "./LottieArt";
import { revealBurst } from "./celebrate";
import bouquet from "@/lottie/bouquet.json";

const REVEAL_AT = 0.45; // share of foil scratched away before it clears itself
const BRUSH = 26;

/* Gold scratch-off card that hides this invite's dates */
export default function ScratchReveal({ datesLine, eventNames }) {
  const wrap = useRef(null);
  const canvas = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [started, setStarted] = useState(false);

  // paint the gold foil
  useEffect(() => {
    const c = canvas.current;
    const box = wrap.current;
    if (!c || !box) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { width, height } = box.getBoundingClientRect();
    c.width = width * dpr;
    c.height = height * dpr;
    const ctx = c.getContext("2d");
    ctx.scale(dpr, dpr);

    const g = ctx.createLinearGradient(0, 0, width, height);
    g.addColorStop(0, "#a8791f");
    g.addColorStop(0.3, "#f3d98b");
    g.addColorStop(0.5, "#c99a2e");
    g.addColorStop(0.72, "#fff0b8");
    g.addColorStop(1, "#a8791f");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, width, height);

    // foil speckle
    for (let i = 0; i < width * height * 0.02; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.35)" : "rgba(120,80,10,0.25)";
      ctx.fillRect(Math.random() * width, Math.random() * height, 1, 1);
    }
    // engraved border + label
    ctx.strokeStyle = "rgba(74,13,31,0.45)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(10, 10, width - 20, height - 20);
    ctx.fillStyle = "rgba(74,13,31,0.85)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '600 13px "Cinzel", serif';
    ctx.fillText("✦  SCRATCH HERE  ✦", width / 2, height / 2 - 8);
    ctx.font = 'italic 15px "Cormorant Garamond", serif';
    ctx.fillText("to reveal our date", width / 2, height / 2 + 16);
  }, []);

  // scratching
  useEffect(() => {
    const c = canvas.current;
    if (!c || revealed) return;
    const ctx = c.getContext("2d");
    let drawing = false;
    let last = null;
    let moves = 0;

    const point = (e) => {
      const r = c.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const scratch = (p) => {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = BRUSH * 2;
      ctx.beginPath();
      ctx.moveTo((last || p).x, (last || p).y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      last = p;
      if (++moves % 6 === 0) check();
    };
    const check = () => {
      const { width, height } = c;
      const data = ctx.getImageData(0, 0, width, height).data;
      let clear = 0, total = 0;
      for (let i = 3; i < data.length; i += 4 * 24) {
        total++;
        if (data[i] < 40) clear++;
      }
      if (clear / total >= REVEAL_AT) finish();
    };
    const down = (e) => {
      drawing = true;
      setStarted(true);
      last = null;
      c.setPointerCapture?.(e.pointerId);
      scratch(point(e));
    };
    const move = (e) => drawing && scratch(point(e));
    const up = () => {
      drawing = false;
      last = null;
    };

    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [revealed]);

  const finish = () => {
    if (revealed) return;
    setRevealed(true);
    const r = wrap.current?.getBoundingClientRect();
    if (r) revealBurst({ x: (r.left + r.width / 2) / window.innerWidth, y: (r.top + r.height / 2) / window.innerHeight });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-maroon-deep via-maroon to-maroon-deep px-6 py-24 text-center">
      <div className="mx-auto flex max-w-xl flex-col items-center">
        <div className="w-[min(78vw,360px)]" style={{ aspectRatio: `${bouquet.w} / ${bouquet.h}` }}>
          <LottieArt data={bouquet} loop={false} className="h-full w-full" />
        </div>

        <Reveal>
          <p className="mt-2 font-display text-xs uppercase tracking-[0.4em] text-gold-soft">A little surprise for you</p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-3 font-serif text-lg italic text-cream/80">Scratch the gold card to reveal our date</p>
        </Reveal>

        <Reveal delay={0.2} className="mt-8">
          <div
            ref={wrap}
            className="relative h-[210px] w-[min(84vw,360px)] overflow-hidden rounded-2xl border border-gold/50 shadow-[0_24px_50px_rgba(0,0,0,.45)]"
          >
            {/* hidden content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-[#fffaf1] to-[#f1e2c0] px-4 text-maroon">
              <motion.div
                className="flex flex-col items-center"
                initial={false}
                animate={revealed ? { scale: [0.9, 1.06, 1], opacity: 1 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE }}
              >
                <span className="script text-[40px] leading-[1.25] text-maroon">Save the Date</span>
                <span className="mt-1 whitespace-nowrap font-display text-[clamp(17px,5vw,22px)] font-semibold tracking-[0.08em] text-[#7a1636]">
                  {datesLine}
                </span>
                <span className="mt-2 font-display text-[11px] uppercase tracking-[0.3em] text-[#9a6b1e]">{eventNames}</span>
                <span className="mt-1 font-serif text-sm italic text-maroon/70">Multan</span>
              </motion.div>
            </div>

            {/* gold foil */}
            <motion.canvas
              ref={canvas}
              data-lenis-prevent
              aria-label="Scratch card hiding the wedding date"
              className="absolute inset-0 h-full w-full cursor-pointer touch-none"
              animate={revealed ? { opacity: 0, scale: 1.04 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
              style={{ pointerEvents: revealed ? "none" : "auto" }}
            />

            {/* hint finger */}
            {!started && !revealed && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 left-1/2 text-2xl"
                animate={{ x: ["-120%", "40%", "-120%"], rotate: [-12, 8, -12] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              >
                👆
              </motion.span>
            )}
          </div>
        </Reveal>

        {!revealed && (
          <button
            type="button"
            onClick={finish}
            className="mt-5 font-display text-[10px] uppercase tracking-[0.3em] text-gold-soft/60 underline-offset-4 hover:underline"
          >
            or tap here to reveal
          </button>
        )}
      </div>
    </section>
  );
}
