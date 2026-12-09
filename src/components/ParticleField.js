"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

/* Two light layers: rising gold dust, and a few slow twinkling four-point stars. */
export default function ParticleField() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  if (!ready) return null;

  const base = { fullScreen: { enable: false }, fpsLimit: 60, detectRetina: true };

  return (
    <>
      <Particles
        id="goldDust"
        className="pointer-events-none fixed inset-0 z-[2]"
        options={{
          ...base,
          particles: {
            number: { value: 26, density: { enable: true, width: 1200, height: 900 } },
            color: { value: ["#d4af37", "#f3d98b", "#e9c767"] },
            shape: { type: "circle" },
            opacity: { value: { min: 0.1, max: 0.55 }, animation: { enable: true, speed: 0.35, sync: false, startValue: "random" } },
            size: { value: { min: 0.8, max: 2.4 } },
            move: { enable: true, direction: "top", speed: { min: 0.15, max: 0.5 }, random: true, outModes: { default: "out" } },
          },
        }}
      />
      <Particles
        id="twinkles"
        className="pointer-events-none fixed inset-0 z-[2]"
        options={{
          ...base,
          particles: {
            number: { value: 12, density: { enable: true, width: 1200, height: 900 } },
            color: { value: ["#fff3c4", "#f3d98b"] },
            shape: { type: "star", options: { star: { sides: 4, inset: 3.2 } } },
            opacity: { value: { min: 0, max: 0.9 }, animation: { enable: true, speed: 0.6, sync: false, startValue: "random" } },
            size: { value: { min: 3, max: 6 } },
            rotate: { value: 0 },
            move: { enable: true, speed: 0.08, random: true, outModes: { default: "out" } },
          },
        }}
      />
    </>
  );
}
