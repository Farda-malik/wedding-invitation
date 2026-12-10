"use client";

/* Celebration effects built on @tsparticles/confetti.
   Loaded on demand so they never slow down the first paint. */

const GOLDS = ["#d4af37", "#f3d98b", "#e9c767", "#fff3c4", "#b8882b"];
const ROSES = ["#8f1b38", "#b0284e", "#f4c6c9", "#e89aa6"];

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

async function fire(opts) {
  if (reduced()) return;
  const { confetti } = await import("@tsparticles/confetti");
  return confetti({ zIndex: 70, disableForReducedMotion: true, ...opts });
}

/* Envelope opens: two side cannons + a centre pop */
export function envelopeBurst() {
  const base = { colors: [...GOLDS, ...ROSES], shapes: ["circle", "square", "star"], ticks: 260, scalar: 0.9 };
  fire({ ...base, particleCount: 70, spread: 70, angle: 60, startVelocity: 55, origin: { x: 0, y: 0.7 } });
  fire({ ...base, particleCount: 70, spread: 70, angle: 120, startVelocity: 55, origin: { x: 1, y: 0.7 } });
  setTimeout(() => fire({ ...base, particleCount: 90, spread: 110, startVelocity: 38, origin: { x: 0.5, y: 0.45 } }), 250);
}

/* Scratch card revealed: a gold pop from the card's position */
export function revealBurst(origin = { x: 0.5, y: 0.5 }) {
  fire({ particleCount: 110, spread: 90, startVelocity: 34, origin, colors: GOLDS, shapes: ["star", "circle"], scalar: 1, ticks: 220 });
}

/* "Send your duas": rose petals and hearts drifting down from the top */
export function petalShower() {
  const end = Date.now() + 2600;
  (function frame() {
    fire({
      particleCount: 4,
      angle: 270,
      spread: 50,
      startVelocity: 8,
      gravity: 0.45,
      drift: (Math.random() - 0.5) * 1.6,
      ticks: 420,
      origin: { x: Math.random(), y: -0.05 },
      shapes: ["emoji", "heart"],
      shapeOptions: { emoji: { value: ["🌹", "🌸", "💮"] } },
      colors: ROSES,
      scalar: 1.6,
    });
    if (Date.now() < end) setTimeout(frame, 90);
  })();
}
