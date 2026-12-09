// Self-hosted fonts (bundled from npm — no Google Fonts request, no build-time fetch)
import "@fontsource/great-vibes/400.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri-quran/arabic-400.css";
import "./globals.css";

import { SITE_URL, neutralMetadata } from "@/data/invites";

/* Site-wide defaults (neutral — no events). Each invitation page sets its own
   title, description and WhatsApp preview image on top of these. */
export const metadata = {
  // absolute URLs are needed for link previews (WhatsApp, Facebook, iMessage…)
  metadataBase: new URL(SITE_URL),
  ...neutralMetadata,
  applicationName: "Shahzaib & Farda",
  appleWebApp: { title: "Shahzaib & Farda", statusBarStyle: "black-translucent" },
  // a private family invite — keep it out of search engines
  robots: { index: false, follow: false },
};

export const viewport = {
  themeColor: "#2e0613",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body bg-maroon-deep text-cream antialiased">{children}</body>
    </html>
  );
}
