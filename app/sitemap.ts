import type { MetadataRoute } from "next";
import { tours } from "./data/tours";
import { getIndexableDestinations } from "./data/tours/destinations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.motolandadventure.com";

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about-ladakh`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/destinations`, changeFrequency: "weekly", priority: 0.9 },
    ...getIndexableDestinations().map(({ slug }) => ({
      url: `${baseUrl}/destinations/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...tours.filter((tour) => tour.status === "published").map(({ slug }) => ({
      url: `${baseUrl}/tours/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}