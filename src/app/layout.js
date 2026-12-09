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

export const metadata = {
  title: "Shahzaib & Farda — Wedding Invitation",
  description:
    "You are cordially invited to the wedding celebrations of Shahzaib Ijaz & Farda Malik — Mehndi, Barat & Walima, January 2027, Multan.",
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
