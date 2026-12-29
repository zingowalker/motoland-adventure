
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",

    name: "Motoland Adventure | Himalayan Motorcycle Tours",

    short_name: "Motoland",

    description:
      "Discover guided motorcycle tours across Ladakh, Nubra Valley, Pangong Lake, Zanskar and the Indian Himalayas with Motoland Adventure.",

    start_url: "/",

    scope: "/",

    display: "standalone",

    background_color: "#f2f0e9",

    theme_color: "#171b19",

    lang: "en-IN",

    dir: "ltr",

    categories: ["travel", "lifestyle"],

    icons: [
      {
        src: "/images/favicon/android-chrome-192x192.webp",
        sizes: "192x192",
        type: "image/webp",
        purpose: "any",
      },
      {
        src: "/images/favicon/android-chrome-512x512.webp",
        sizes: "512x512",
        type: "image/webp",
        purpose: "any",
      },
    ],
  };
}
