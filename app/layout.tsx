import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "./site-chrome";
import BusinessSchema from "./components/business-schema";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.motolandadventure.com"),
  title: {
    default: "Ladakh Motorcycle Tours 2027 | Motoland Adventure",
    template: "%s | Motoland Adventure",
  },
  description:
    "Explore Ladakh on guided motorcycle tours with Motoland Adventure. Discover Nubra Valley, Pangong Lake, Zanskar and the Himalayas on a Royal Enfield Himalayan 450.",
  alternates: {
    canonical: "/",
  },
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
    title: "Ladakh Motorcycle Tours | Motoland Adventure",
    description:
      "Discover guided motorcycle expeditions across Ladakh and the Himalayas.",
      url: "https://motolandadventure.com",
    siteName: "Motoland Adventure",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Motoland Adventure – Motorcycle Tours in Leh Ladakh",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  twitter: {
    card: "summary_large_image",
    title: "Motoland Adventure | Motorcycle Tours in Leh Ladakh",
    description: "Ride. Explore. Discover. Explore Ladakh by motorcycle.",
    images: ["/images/og-image.jpg"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <BusinessSchema />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
