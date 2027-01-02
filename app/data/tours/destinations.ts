import { tours } from "../tours";
import type { Tour } from "./types";

export type Destination = {
  slug: string;
  name: string;
  heading: string;
  description: string;
  introduction: string;
  seoDescription: string;
  highlights: readonly string[];
  image?: { src: string; alt: string };
  /** Place names on the actual day-by-day routes, not promotional copy. */
  routePlaces: readonly string[];
};

export const destinations: readonly Destination[] = [
  {
    slug: "ladakh",
    name: "Ladakh",
    heading: "Ladakh Motorcycle Tours",
    description: "Cross Himalayan passes, follow the Indus and discover monasteries, mountain villages and high-altitude lakes on a ride through India's trans-Himalayan desert.",
    introduction: "Leh is the natural base for exploring Ladakh by motorcycle. The roads lead from the Indus Valley to the high passes of Khardung La and Chang La, with detours into Nubra's villages and the stark landscapes around Pangong. Take time to acclimatise and discover a region where Buddhist heritage and the rhythms of mountain life continue to shape every journey.",
    seoDescription: "Discover guided Ladakh motorcycle tours from Leh, featuring Himalayan mountain passes, Nubra Valley, Pangong Lake and local culture with Motoland Adventure.",
    highlights: ["Leh and the Indus Valley", "Khardung La and Chang La", "Buddhist monasteries", "High-altitude lakes"],
    image: { src: "/images/leh-city.webp", alt: "Leh town beneath the mountains of Ladakh" },
    routePlaces: ["leh", "ladakh", "khardung la", "pangong", "hanle", "padum", "kargil", "tso moriri"],
  },
  {
    slug: "nubra-valley",
    name: "Nubra Valley",
    heading: "Nubra Valley Motorcycle Tours",
    description: "Ride over Khardung La into a valley of desert dunes, apricot orchards and historic monasteries, where the Shyok River winds between bare mountains.",
    introduction: "Nubra is one of northern Ladakh's most varied riding regions. The journey from Leh crosses Khardung La before descending to Diskit and Hunder. Further along the Shyok, the Balti village of Turtuk offers a different architectural and cultural heritage. The valley combines memorable mountain riding with relaxed stops among traditional settlements.",
    seoDescription: "Explore Nubra Valley on guided motorcycle tours from Leh via Khardung La, Diskit Monastery, Hunder and Turtuk with Motoland Adventure.",
    highlights: ["Khardung La", "Diskit Monastery", "Hunder sand dunes", "Turtuk"],
    image: { src: "/images/nubra-valley.webp", alt: "Sand dunes and mountains in Nubra Valley" },
    routePlaces: ["nubra", "diskit", "hunder", "turtuk", "sumur", "panamik"],
  },
  {
    slug: "pangong-lake",
    name: "Pangong Lake",
    heading: "Pangong Lake Motorcycle Tours",
    description: "Follow the mountain roads to Pangong Tso, where the changing colours of the lake meet the exposed peaks and wide skies of eastern Ladakh.",
    introduction: "The ride to Pangong Tso is as memorable as the lake itself. Approaches via the Shyok Valley or Chang La traverse dramatically different terrain, from river valleys to exposed mountain roads. Along the shore, the light changes constantly across the water and the surrounding slopes. Routes and overnight stops depend on your itinerary, acclimatisation and local access.",
    seoDescription: "Find guided motorcycle tours to Pangong Lake in Ladakh, including routes via the Shyok Valley and Chang La with Motoland Adventure.",
    highlights: ["Pangong Tso", "Shyok Valley", "Chang La", "Mountain villages"],
    image: { src: "/images/pangong-lake.webp", alt: "Pangong Lake framed by the mountains of Ladakh" },
    routePlaces: ["pangong", "merak", "spangmik", "lukung"],
  },
  {
    slug: "zanskar",
    name: "Zanskar",
    heading: "Zanskar Motorcycle Adventures",
    description: "Discover a quieter side of Ladakh among deep river gorges, remote villages and mountain roads linking the rugged landscapes around Padum.",
    introduction: "Zanskar rewards travellers who enjoy long stretches of mountain scenery and remote settlements. Around Padum, ancient monasteries and traditional villages sit beneath steep ridges. Routes through the region can involve exposed, uneven roads and changing conditions, so planning a Zanskar motorcycle expedition requires flexibility and realistic riding stages.",
    seoDescription: "Discover Zanskar motorcycle adventure routes, remote villages, Padum and rugged Himalayan landscapes with Leh-based Motoland Adventure.",
    highlights: ["Padum", "Zanskar river landscapes", "Remote monasteries", "Mountain roads"],
    image: { src: "/images/zanskar-valley.webp", alt: "Rugged mountain landscape in Zanskar Valley" },
    // Deliberately exclude the Indus–Zanskar confluence near Leh.
    routePlaces: ["zanskar valley", "padum", "purne", "purney", "phuktal", "phugtal", "shinku la", "shingo la", "zangla", "karsha"],
  },
  {
    slug: "changthang",
    name: "Changthang & Umling La",
    heading: "Changthang & Umling La Motorcycle Tours",
    description: "Explore the immense high-altitude plateau of eastern Ladakh, a landscape of isolated settlements, open horizons and roads towards Hanle and Umling La.",
    introduction: "The Changthang plateau offers a markedly different riding experience from the valleys around Leh. Hanle, the plains around Tso Moriri and the approaches to Umling La reveal the scale and solitude of the eastern Himalayas. These demanding routes require careful acclimatisation, suitable riding experience and confirmation of road and permit access.",
    seoDescription: "Explore Changthang motorcycle journeys in eastern Ladakh, including Hanle, Tso Moriri and Umling La, with Motoland Adventure.",
    highlights: ["Hanle", "Umling La", "Tso Moriri", "High-altitude plateau"],
    image: { src: "/images/tso-moriri.webp", alt: "Tso Moriri lake on the Changthang plateau" },
    routePlaces: ["changthang", "hanle", "umling la", "tso moriri", "karzok", "korzok", "chumur", "demchok", "puga valley"],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    heading: "Himachal Pradesh Motorcycle Tours",
    description: "Ride from Manali's wooded valleys towards Lahaul, where the scenery changes from green Himalayan slopes to expansive high mountain terrain.",
    introduction: "The route from Manali towards Ladakh is a journey through contrasting Himalayan environments. Beyond the Kullu Valley and Atal Tunnel, Lahaul opens into dramatic river valleys and mountain passes. It is a compelling approach to the trans-Himalaya for riders who appreciate long road journeys and want to experience the gradual change in landscape.",
    seoDescription: "Discover Himalayan motorcycle routes from Manali through Lahaul and towards Ladakh with Motoland Adventure. Explore riding destinations and tour options.",
    highlights: ["Manali", "Lahaul", "Atal Tunnel", "Jispa and Baralacha La"],
    routePlaces: ["himachal pradesh", "manali", "lahaul", "spiti", "keylong", "jispa", "atal tunnel", "baralacha la", "bara lacha la"],
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    heading: "Kashmir Motorcycle Tours",
    description: "Experience a striking change in scenery as the high deserts of Ladakh give way to the alpine valleys, green slopes and winding roads towards Srinagar.",
    introduction: "The overland route between Ladakh and Kashmir connects very different mountain landscapes. From Kargil, roads towards Zoji La descend towards Sonamarg and the Kashmir Valley. This crossing can be a memorable final chapter of a longer Himalayan expedition, subject to road openings, current travel advice and traveller-specific access.",
    seoDescription: "Explore Kashmir motorcycle tour options and Himalayan routes connecting Ladakh, Zoji La, Sonamarg and Srinagar with Motoland Adventure.",
    highlights: ["Zoji La", "Sonamarg", "Srinagar", "Alpine valleys"],
    routePlaces: ["kashmir", "srinagar", "sonamarg", "sonmarg", "zoji la", "zojila"],
  },
];

export const destinationHero = {
  src: "/images/seo/ladakh-motorcycle-tours-og.jpg",
  alt: "Motorcycle riders in a Himalayan mountain landscape",
};

// Use a verified JPEG for social sharing until each destination has its own JPEG.
export const destinationSocialImage = {
  url: "/images/tours/ladakh-motorcycle-tour-home.jpg",
  width: 1920,
  height: 1280,
  alt: "An open road through a Himalayan mountain valley",
};

export function getDestinationBySlug(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}

function normalise(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim();
}

/** Match place names as complete words in daily routes, never in overview/SEO text. */
export function tourVisitsDestination(tour: Tour, destination: Destination): boolean {
  const routes = tour.itinerary.map((day) => ` ${normalise(day.route)} `);
  return destination.routePlaces.some((place) =>
    routes.some((route) => route.includes(` ${normalise(place)} `))
  );
}

export function getDestinationTours(destination: Destination): Tour[] {
  return tours.filter((tour) => tour.status === "published" && tourVisitsDestination(tour, destination));
}

/** Pages without published tours remain browseable but are not indexed until ready. */
export function getIndexableDestinations() {
  return destinations.filter((destination) => getDestinationTours(destination).length > 0);
}
