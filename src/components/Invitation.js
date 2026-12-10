"use client";

import { useState, useEffect } from "react";
import SmoothScroll from "./SmoothScroll";
import EnvelopeGate from "./EnvelopeGate";
import ParticleField from "./ParticleField";
import Preloader from "./Preloader";
import ScratchReveal from "./ScratchReveal";
import TapSparkles from "./TapSparkles";
import { envelopeBurst } from "./celebrate";
import Hero from "./Hero";
import Countdown from "./Countdown";
import EventSection from "./EventSection";
import Closing from "./Closing";

/* The whole invitation. `invite` holds only this guest group's events,
   prepared on the server (see src/data/invites.js). */
export default function Invitation({ invite }) {
  const [loaded, setLoaded] = useState(false); // opening scene finished
  const [opened, setOpened] = useState(false); // envelope opened

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);


  return (
    <SmoothScroll>
      <Preloader onDone={() => setLoaded(true)} />
      <EnvelopeGate dates={invite.datesLine} ready={loaded} onBurst={envelopeBurst} onDone={() => setOpened(true)} />
      {opened && <ParticleField />}
      {opened && <TapSparkles />}
      <main className="relative z-[3]">
        <Hero play={opened} />
        <ScratchReveal datesLine={invite.datesLine} eventNames={invite.events.map((e) => e.name).join(" · ")} />
        <Countdown target={invite.countdownTarget} title={invite.countdownTitle} sub={invite.countdownSub} />
        {invite.events.map((ev, i) => (
          <EventSection key={ev.name} event={ev} index={i} />
        ))}
        <Closing />
      </main>
    </SmoothScroll>
  );
}
