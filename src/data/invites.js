import { EVENTS } from "./events";

/* ─────────────────────────────────────────────────────────────
   The three private invitation links.

   Each code below becomes a link:  https://<site>/i/<code>
   The codes are random so nobody can guess another group's link.
   This file is only used on the server while building the site —
   it is never sent to guests' browsers.

   To change who sees what, edit the `events` arrays.
   To issue a new link (e.g. if one leaks), change its code and
   rename its preview image in /public to match.
   ───────────────────────────────────────────────────────────── */
export const INVITES = {
  pzqdtktpxv: { group: "All three events", events: ["Mehndi", "Barat", "Walima"] },
  "2a9n3p8fkq": { group: "Mehndi & Barat", events: ["Mehndi", "Barat"] },
  "96pkev9qc9": { group: "Barat only", events: ["Barat"] },
  "6k7k9gxtbq": { group: "Walima only", events: ["Walima"] },
};

export const SITE_URL = "https://farda-wedding-invitation.vercel.app";

export const inviteCodes = () => Object.keys(INVITES);
export const invitePath = (code) => `/i/${code}`;
export const ogImageFor = (code) => `/og-${code}.jpg`;

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = { Mehndi: "15 Jan", Barat: "16 Jan", Walima: "17 Jan" };

/* Only the data one invite needs — this is what gets passed to the page */
export function getInvite(code) {
  const invite = INVITES[code];
  if (!invite) return null;
  const events = invite.events.map((name) => EVENTS.find((e) => e.name === name));
  const first = events[0];
  const start = new Date(`${first.ics.start}+05:00`); // Pakistan time
  const year = start.getUTCFullYear();
  const month = MONTHS[start.getUTCMonth()];

  return {
    events,
    // e.g. "15 · 16 · 17 January 2027"  /  "17 January 2027"
    datesLine: `${events.map((e) => e.dateNum).join(" · ")} ${month} ${year}`,
    countdownTarget: start.getTime(),
    countdownTitle: events.length > 1 ? "Counting down to the celebrations" : `Counting down to the ${first.name}`,
    countdownSub: `${events.length > 1 ? "Beginning" : "On"} ${first.dateNum} ${month} ${year}`,
    shareSummary: events.map((e) => `${e.name} ${SHORT[e.name] || e.dateNum}`).join(" · ") + ` ${year} · Multan`,
  };
}

function previewMeta({ title, description, path, image, alt }) {
  const img = { url: image, width: 1200, height: 630, type: "image/jpeg", alt };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "Shahzaib & Farda", title, description, locale: "en_PK", images: [img] },
    twitter: { card: "summary_large_image", title, description, images: [img.url] },
  };
}

/* Link-preview metadata (WhatsApp, Facebook, iMessage…) for one invite */
export function inviteMetadata(code) {
  const inv = getInvite(code);
  const only = inv.events.length === 1;
  return previewMeta({
    title: only ? `Shahzaib & Farda — ${inv.events[0].name} Invitation` : "Shahzaib & Farda — Wedding Invitation",
    description: `Mr. & Mrs. Hanif invite you to the ${only ? inv.events[0].name + " of" : "wedding of"} Shahzaib Ijaz & Farda Malik · ${inv.shareSummary}`,
    path: invitePath(code),
    image: ogImageFor(code),
    alt: `Invitation of Shahzaib Ijaz & Farda Malik — ${inv.shareSummary}`,
  });
}

/* Neutral metadata for the main address — no events, no dates */
export const neutralMetadata = previewMeta({
  title: "Shahzaib & Farda",
  description: "The wedding of Shahzaib Ijaz & Farda Malik. Please open the personal invitation link you received.",
  path: "/",
  image: "/og-default.jpg",
  alt: "Shahzaib Ijaz & Farda Malik",
});