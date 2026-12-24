
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://motolandadventure.com";

  const pages = [
    "",
    // "/motorcycle-tours",
    "/about-ladakh",
    // "/7-day-ladakh-motorcycle-tour",
    // "/11-day-ladakh-motorcycle-tour",
    // "/leh-to-zanskar-motorcycle-tour",
    // "/private-motorcycle-tours",
    // "/group-motorcycle-tours",
    // "/ladakh-travel-guide",
    "/contact",
    "/tours",
    "/about",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));
}
