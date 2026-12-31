import type { MetadataRoute } from "next";
import { tours } from "./data/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.motolandadventure.com";
  const pages = [
    "",
    "/about-ladakh",
    "/contact",
    "/about",
    ...tours.filter((tour) => tour.status === "published")
      .map((tour) => `/tours/${tour.slug}`),
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));
}
