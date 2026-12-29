
import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader, SiteFooter } from "./site-chrome";
import BusinessSchema from "./components/business-schema";

const siteUrl = "https://www.motolandadventure.com";

const siteName = "Motoland Adventure";

const siteTitle =
  "Ladakh Motorcycle Tours 2027 | Motoland Adventure";

const siteDescription =
  "Join guided Ladakh motorcycle tours with Motoland Adventure, a Leh-based tour operator. Ride the Royal Enfield Himalayan 450 through Nubra Valley, Pangong Lake and Zanskar.";

const ogImage = "/images/seo/ladakh-motorcycle-tours-og.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  applicationName: siteName,

  title: {
    default: siteTitle,
    template: "%s | Motoland Adventure",
  },

  description: siteDescription,

  authors: [{ name: siteName, url: siteUrl }],

  creator: siteName,

  publisher: siteName,

  icons: {
    icon: [
      {
        url: "/images/favicon/favicon-16x16.webp",
        sizes: "16x16",
        type: "image/webp",
      },
      {
        url: "/images/favicon/favicon-32x32.webp",
        sizes: "32x32",
        type: "image/webp",
      },
      {
        url: "/images/favicon/android-chrome-192x192.webp",
        sizes: "192x192",
        type: "image/webp",
      },
    ],

    shortcut: "/images/favicon/favicon-32x32.webp",

    apple: [
      {
        url: "/images/favicon/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/manifest.webmanifest",

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: siteName,
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Guided motorcycle expedition through the Himalayan mountains of Ladakh with Motoland Adventure",
        type: "image/jpeg",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  category: "Travel and Adventure Tourism",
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
