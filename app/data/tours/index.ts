import type { Tour } from "./types";
import { ladakh7Day } from "./ladakh-7-day";
import { ladakh11Day } from "./ladakh-11-day";
import { manaliLehSrinagarBikeTour } from "./manali-leh-srinagar-bike-tour";

export const tours: Tour[] = [ladakh7Day, ladakh11Day, manaliLehSrinagarBikeTour];

export function getTourBySlug(slug: string) {
  return tours.find((tour) => tour.slug === slug);
}
