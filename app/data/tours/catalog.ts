import { tours } from "./index";

export type TourCardData = {
  slug: string;
  href: string;
  name: string;
  days: number;
  route: string;
  tag: string;
  image: string;
  imageAlt: string;
  desc: string;
  motorcycle: string;
  startFinish: string;
  format: string;
  regions: string[];
  preview: boolean;
};

// Optional listing summaries, separate from detailed itinerary content.
// Future tours automatically appear using the registered Tour's fields.
const summaries: Record<string, { route: string; tag: string; regions: string[]; desc: string }> = {
  "7-day-ladakh-motorcycle-tour": {
    route: "Leh – Sham Valley – Nubra Valley – Turtuk – Pangong Lake – Leh",
    tag: "The Classic",
    regions: ["Ladakh", "Nubra Valley", "Pangong Lake"],
    desc: "Discover Ladakh's mountain passes, Balti villages and high-altitude lakes on a guided circuit from Leh through Nubra Valley and Pangong Lake.",
  },
  "11-day-ladakh-motorcycle-tour": {
    route: "Leh – Nubra Valley – Siachen – Pangong Lake – Hanle – Umling La – Tso Moriri – Leh",
    tag: "The Remote Route",
    regions: ["Ladakh", "Nubra Valley", "Pangong Lake", "Hanle & Umling La", "Tso Moriri"],
    desc: "Explore the quieter roads of eastern Ladakh, from Nubra Valley and Siachen to Hanle, Umling La and the shores of Tso Moriri.",
  },
  "manali-leh-srinagar-bike-tour": {
    route: "Manali – Sarchu – Leh – Nubra Valley – Pangong Lake – Kargil – Srinagar",
    tag: "Trans-Himalayan Expedition",
    regions: ["Himachal Pradesh", "Ladakh", "Nubra Valley", "Pangong Lake", "Kashmir"],
    desc: "Cross the Indian Himalayas from Manali to Srinagar, following celebrated mountain roads through Ladakh, Nubra Valley and Kashmir.",
  },
};

const umlingSummary = {
  route: "Leh – Nubra Valley – Turtuk – Pangong Lake – Hanle – Umling La – Tso Moriri – Leh",
  tag: "High-Altitude Expedition",
  regions: ["Ladakh", "Nubra Valley", "Pangong Lake", "Hanle & Umling La", "Tso Moriri"],
  desc: "A proposed circuit through the Changthang plateau, with remote mountain villages, high-altitude lakes and the road to Umling La. Final schedule and access are subject to confirmation.",
};

// Link using the actual registered slug, not a hardcoded URL.
export const tourCards: TourCardData[] = tours.map((tour) => {
  const isUmling = ["8-day-umling-la-motorcycle-tour", "umling-la-bike-tour"].includes(tour.slug);
  const summary = isUmling ? umlingSummary : summaries[tour.slug];
  return {
    slug: tour.slug,
    href: `/tours/${tour.slug}`,
    name: tour.title,
    days: tour.days,
    route: summary?.route ?? tour.map?.description ?? tour.startFinish,
    tag: summary?.tag ?? tour.experience,
    image: tour.heroImage,
    imageAlt: tour.heroImageAlt || tour.title,
    desc: summary?.desc ?? tour.introLead ?? tour.subtitle,
    motorcycle: tour.motorcycle,
    startFinish: tour.startFinish,
    format: tour.tourFormat,
    regions: summary?.regions ?? [tour.startFinish],
    preview: isUmling || tour.status === "draft",
  };
});
