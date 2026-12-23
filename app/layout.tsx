import type { Metadata } from "next";
// @ts-expect-error -- Next.js handles global CSS imports at build time.
import "./globals.css";
import { SiteHeader, SiteFooter } from "./site-chrome";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.motolandadventure.com"),
  title: {
    default: "Motoland Adventure | Motorcycle Tours in Ladakh",
    template: "%s | Motoland Adventure",
  },
  description:
    "Ride the Himalayas with Motoland Adventure. Guided multi-day Royal Enfield motorcycle tours through Ladakh, Nubra Valley, Pangong and Zanskar.",
  keywords: [
    "motorcycle tours in Leh Ladakh",
    "Ladakh bike trip operator",
    "Royal Enfield Ladakh tour",
    "Leh to Zanskar motorcycle tour",
    "Himalayan motorcycle expedition",
  ],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Motoland Adventure — Find Your Way Into the Himalayas",
    description:
      "Small-group motorcycle expeditions across Ladakh. Big landscapes. Real riding. Stories that stay with you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
