"use client";

import { useEffect } from "react";

/* Little gold sparkle burst wherever a guest taps or clicks.
   Skips buttons, links and the scratch card so it never gets in the way. */
export default function TapSparkles() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const GLYPHS = ["✦", "✧", "•", "✦"];
    const COLORS = ["#f3d98b", "#d4af37", "#fff3c4", "#e9c767"];

    const onTap = (e) => {
      if (e.target.closest?.("a, button, canvas, input, [role='button']")) return;
      for (let i = 0; i < 9; i++) {
        const s = document.createElement("span");
        const angle = (Math.PI * 2 * i) / 9 + Math.random() * 0.5;
        const dist = 26 + Math.random() * 30;
        s.textContent = GLYPHS[i % GLYPHS.length];
        s.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;z-index:75;pointer-events:none;
          font-size:${9 + Math.random() * 9}px;color:${COLORS[i % COLORS.length]};
          text-shadow:0 0 6px rgba(243,217,139,.8);transform:translate(-50%,-50%);will-change:transform,opacity`;
        document.body.appendChild(s);
        s.animate(
          [
            { transform: "translate(-50%,-50%) scale(.4)", opacity: 1 },
            { transform: `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(1) rotate(${90 * Math.random()}deg)`, opacity: 0 },
          ],
          { duration: 700 + Math.random() * 300, easing: "cubic-bezier(.22,1,.36,1)" }
        ).onfinish = () => s.remove();
      }
    };
    window.addEventListener("pointerdown", onTap, { passive: true });
    return () => window.removeEventListener("pointerdown", onTap);
  }, []);

  return null;
}
