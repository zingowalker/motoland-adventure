import type { Tour } from "./types";
import { ladakh7Day } from "./ladakh-7-day";
import { ladakh11Day } from "./ladakh-11-day";

export const tours: Tour[] = [ladakh7Day, ladakh11Day];

export function getTourBySlug(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}
