"use client";

import Reveal from "./Reveal";
import LottieArt from "./LottieArt";
import bloom from "@/lottie/rose-bloom.json";
import rings from "@/lottie/rings.json";
import crescent from "@/lottie/crescent.json";

const ICONS = { bloom, rings, crescent };
import divider from "@/lottie/divider.json";

function icsHref({ title, start, end, location }) {
  const fmt = (d) => d.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const body = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Shahzaib & Farda//Wedding//EN",
    "BEGIN:VEVENT", `UID:${title.replace(/\s/g, "")}-shahzaib-farda@wedding`,
    `DTSTART:${fmt(start)}`, `DTEND:${fmt(end)}`,
    `SUMMARY:${title} — Shahzaib & Farda's Wedding`, `LOCATION:${location}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(body);
}

export default function EventSection({ event }) {
  const { name, icon, tagline, dateNum, dateLabel, day, time, venue, maps, ics } = event;

  return (
    <section className="velvet relative overflow-hidden px-6 py-28">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <LottieArt data={ICONS[icon] || bloom} className="h-28 w-28" speed={0.8} />

        {/* giant numeral sits behind the script name */}
        <div className="relative mt-4 flex w-full items-center justify-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none font-display text-[clamp(120px,36vw,240px)] font-semibold leading-none text-gold/[0.08]"
          >
            {dateNum}
          </span>
          <Reveal>
            <h3 className="script gold-text relative text-[clamp(56px,15vw,96px)]">{name}</h3>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <p className="mt-2 font-serif text-[clamp(17px,4vw,20px)] italic text-cream/80">{tagline}</p>
        </Reveal>

        <div className="mt-6 h-9 w-[min(76vw,300px)]">
          <LottieArt data={divider} className="h-full w-full" />
        </div>

        <Reveal delay={0.1} className="w-full">
          <div className="mx-auto mt-8 flex max-w-xl flex-col overflow-hidden rounded-2xl border border-gold/20 bg-maroon-deep/50 backdrop-blur-sm sm:flex-row">
            <Cell k="When" v={day} sub={time} />
            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent sm:mx-0 sm:my-6 sm:h-auto sm:w-px sm:bg-gradient-to-b" />
            <Cell k="Where" v={venue} sub={dateLabel} />
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-deep via-gold to-gold-light px-7 py-3 font-display text-[11px] uppercase tracking-[0.2em] text-maroon-deep shadow-[0_8px_22px_rgba(212,175,55,.3)] transition-transform duration-500 ease-out hover:-translate-y-0.5"
            >
              📍 View Location
            </a>
            <a
              href={icsHref(ics)}
              download={`${name}-Shahzaib-Farda.ics`}
              className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3 font-display text-[11px] uppercase tracking-[0.2em] text-gold-soft transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-gold/10"
            >
              🗓 Add to Calendar
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Cell({ k, v, sub }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1.5 px-6 py-7 text-center">
      <span className="font-display text-[10px] uppercase tracking-[0.3em] text-gold-soft">{k}</span>
      <span className="font-serif text-[20px] leading-snug text-cream">{v}</span>
      {sub && <span className="font-serif text-sm italic text-cream/60">{sub}</span>}
    </div>
  );
}
