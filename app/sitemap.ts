import type { MetadataRoute } from "next";
import { tours } from "./data/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.motolandadventure.com";
  const tourPages: MetadataRoute.Sitemap = tours.map((tour) => ({
    url: `${baseUrl}/tours/${tour.slug}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about-ladakh`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/tours`, changeFrequency: "weekly", priority: 0.9 },
    ...tourPages,
  ];
}
