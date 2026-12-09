"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "./SmoothScroll";
import EnvelopeGate from "./EnvelopeGate";
import ParticleField from "./ParticleField";
import ConfettiBurst from "./ConfettiBurst";
import Hero from "./Hero";
import Countdown from "./Countdown";
import EventSection from "./EventSection";
import Closing from "./Closing";

/* The whole invitation. `invite` holds only this guest group's events,
   prepared on the server (see src/data/invites.js). */
export default function Invitation({ invite }) {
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
      <EnvelopeGate dates={invite.datesLine} onBurst={handleBurst} onDone={() => setOpened(true)} />
      <ConfettiBurst fire={confetti} />
      {opened && <ParticleField />}
      <main className="relative z-[3]">
        <Hero play={opened} />
        <Countdown target={invite.countdownTarget} title={invite.countdownTitle} sub={invite.countdownSub} />
        {invite.events.map((ev, i) => (
          <EventSection key={ev.name} event={ev} index={i} />
        ))}
        <Closing />
      </main>
    </SmoothScroll>
  );
}
