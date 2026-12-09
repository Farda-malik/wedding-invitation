"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

/* One-shot gold confetti + petal burst — mount it when the envelope opens */
export default function ConfettiBurst({ fire }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  if (!ready || !fire) return null;

  return (
    <Particles
      id="confetti"
      className="pointer-events-none fixed inset-0 z-[60]"
      options={{
        fullScreen: { enable: false },
        detectRetina: true,
        fpsLimit: 60,
        particles: { number: { value: 0 } },
        emitters: {
          position: { x: 50, y: 45 },
          rate: { quantity: 14, delay: 0 },
          life: { count: 1, duration: 0.5 },
          size: { width: 0, height: 0 },
          particles: {
            color: { value: ["#d4af37", "#f3d98b", "#8f1b38", "#fff3c4", "#e9c767"] },
            shape: { type: ["circle", "square"] },
            opacity: { value: { min: 0.6, max: 1 } },
            size: { value: { min: 3, max: 7 } },
            life: { duration: { sync: false, value: 4 }, count: 1 },
            move: {
              enable: true,
              gravity: { enable: true, acceleration: 14 },
              speed: { min: 22, max: 46 },
              decay: 0.08,
              direction: "none",
              outModes: { default: "destroy", top: "none" },
            },
            rotate: { value: { min: 0, max: 360 }, animation: { enable: true, speed: 60 } },
            tilt: { enable: true, value: { min: 0, max: 360 }, animation: { enable: true, speed: 60 } },
            roll: { enable: true, speed: { min: 5, max: 15 } },
          },
        },
      }}
    />
  );
}
