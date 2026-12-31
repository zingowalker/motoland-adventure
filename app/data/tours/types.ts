import type { Metadata } from "next";

export type ItineraryDay = {
  day: string;
  title: string;
  route: string;
  distance: string;
  description: string;
  activities: string[];
};

export type TourStop = {
  name: string;
  position: [number, number];
};

export type TourFAQ = {
  question: string;
  answer: string;
};

export type TourMapData = {
  description: string;
  stops: TourStop[];
  duration: string;
  startFinish: string;
  motorcycle: string;
};

export type Tour = {
  slug: string;
  status: "draft" | "published";
  title: string;
  heroHeading: [string, string];
  subtitle: string;
  enquiryTitle: string;

  duration: string;
  days: number;
  nights: number;

  motorcycle: string;
  motorcycleLabel: string;
  startFinish: string;
  tourFormat: string;
  experience: string;

  heroImage: string;
  heroImageAlt: string;

  introHeading: [string, string];
  introLead: string;
  overview: string[];

  itineraryTitle: string;
  itinerary: ItineraryDay[];

  inclusions: string[];
  exclusions: string[];

  faqs: TourFAQ[];

  support?: { description: string; items: string[] };

  map: TourMapData;

  seo: Metadata;
};