"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import EnvelopeGate from "@/components/EnvelopeGate";
import ParticleField from "@/components/ParticleField";
import ConfettiBurst from "@/components/ConfettiBurst";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import EventSection from "@/components/EventSection";
import Closing from "@/components/Closing";
import { EVENTS } from "@/data/events";

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleBurst = () => {
    setConfetti(true);
    setTimeout(() => setConfetti(false), 5000); // let the burst finish, then unmount
  };

  return (
    <SmoothScroll>
      <EnvelopeGate onBurst={handleBurst} onDone={() => setOpened(true)} />
      <ConfettiBurst fire={confetti} />
      {opened && <ParticleField />}
      <main className="relative z-[3]">
        <Hero play={opened} />
        <Countdown />
        {EVENTS.map((ev, i) => (
          <EventSection key={ev.name} event={ev} index={i} />
        ))}
        <Closing />
      </main>
    </SmoothScroll>
  );
}
