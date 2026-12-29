import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./tour.css";
import ItineraryExplorer from "./ItineraryExplorer";
import TourMapLoader from "./TourMapLoader";

export const metadata: Metadata = {
  title: "7-Day Ladakh Motorcycle Tour | Guided Himalayan Expedition",
  description:
    "Join a 7-day guided Ladakh motorcycle tour with Motoland Adventure. Explore Nubra Valley, Khardung La, Turtuk and Pangong Lake on a Royal Enfield Himalayan 450.",
  alternates: {
    canonical: "/tours/7-day-ladakh-motorcycle-tour",
  },
  openGraph: {
    title: "7-Day Ladakh Motorcycle Tour | Motoland Adventure",
    description:
      "Experience an unforgettable guided Himalayan motorcycle expedition through Ladakh.",
    url: "https://motolandadventure.com/tours/7-day-ladakh-motorcycle-tour",
    type: "website",
    images: ["/images/tours/ladakh-7-day-tour.webp"],
  },
};

const itinerary = [
  {
    day: "01",
    title: "Arrival in Leh – Welcome to Ladakh",
    route: "Leh",
    distance: "Airport transfer / No riding",
    description:
      "Arrive in Leh and transfer to your accommodation. Spend the day resting and allowing your body to begin acclimatising to the high altitude. Our team will welcome you and explain the expedition.",
    activities: [
      "Airport pickup and hotel transfer",
      "Hotel check-in",
      "Welcome briefing",
      "Day for acclimatisation",
    ],
  },
  {
    day: "02",
    title: "Sham Valley Sightseeing Tour",
    route: "Leh – Hall of Fame – Magnetic Hill – Sangam Point – Leh",
    distance: "Approx. 240 km",
    description:
      "Explore the scenic landscapes and cultural landmarks of Sham Valley on a full-day excursion from Leh. This route combines historical attractions, natural wonders and significant sites along the Indus Valley.",
    activities: [
      "Visit the Hall of Fame and discover the history of Indian soldiers.",
      "Experience the famous optical illusion at Magnetic Hill.",
      "Witness the spectacular confluence of the Indus and Zanskar rivers at Sangam Point.",
    ],
  },
  {
    day: "03",
    title: "Leh to Nubra Valley via Khardung La",
    route: "Leh – Khardung La – Diskit – Hunder",
    distance: "Approx. 130 km",
    description:
      "Begin your motorcycle journey from Leh towards the beautiful Nubra Valley, crossing the legendary Khardung La Pass. Enjoy spectacular views of the surrounding Himalayan peaks and rugged mountain terrain as you descend into the valley. Explore the local surroundings before settling in for the night.",
    activities: [
      "Ride across the iconic Khardung La Pass.",
      "Visit Diskit Monastery and explore its surroundings.",
      "Experience a Bactrian camel ride in the sand dunes of Hunder.",
      "Enjoy the unique landscapes of Nubra Valley.",
      "Overnight stay in Hunder.",
    ],
  },
  {
    day: "04",
    title: "Discover Turtuk Village",
    route: "Hunder – Turtuk – Hunder",
    distance: "Approx. 150 km",
    description:
      "Ride from Nubra Valley to Turtuk Village, one of the northernmost inhabited villages in India. Follow the picturesque roads through the Shyok River Valley, surrounded by rugged mountains and spectacular scenery. Turtuk offers a unique glimpse into the heritage and traditions of the Balti community. Discover lush green fields, traditional stone houses and apricot orchards before returning to Hunder.",
    activities: [
      "Enjoy a scenic motorcycle ride through the Shyok Valley.",
      "Explore Turtuk's traditional Balti architecture and apricot orchards.",
      "Discover the history and traditions of the local community.",
      "Enjoy a traditional local lunch.",
      "Return to Hunder for your overnight stay.",
    ],
  },
  {
    day: "05",
    title: "Nubra Valley to Pangong Lake via Shyok Valley",
    route: "Hunder – Shyok – Durbuk – Pangong Lake",
    distance: "Approx. 170 km",
    description:
      "Get ready for one of the most spectacular riding days of your Ladakh expedition. Leave Nubra Valley and ride towards breathtaking Pangong Lake via the Shyok Valley route. Experience dramatic mountain formations, vast open landscapes and remote river terrain. Continue towards Durbuk before reaching the magnificent blue waters of Pangong Lake.",
    activities: [
      "Experience the adventurous Shyok Valley motorcycle route.",
      "Explore the dramatic landscapes and remote river terrain.",
      "Stop at Durbuk Village along the route.",
      "Ride alongside the magnificent Pangong Lake.",
      "Overnight stay near Pangong Lake.",
    ],
  },
  {
    day: "06",
    title: "Pangong Lake to Leh via Chang La Pass",
    route: "Pangong Lake – Chang La – Leh",
    distance: "Approx. 150 km",
    description:
      "Wake up to the spectacular surroundings of Pangong Tso. Enjoy breakfast while taking in the magnificent views of the lake and surrounding mountains. Prepare for the return motorcycle ride towards Leh via Chang La Pass. Follow the mountain roads and enjoy the changing landscapes as you descend towards the Indus Valley. Arrive in Leh and check into your hotel.",
    activities: [
      "Enjoy breakfast with views of Pangong Lake.",
      "Take a peaceful lakeside walk and capture photographs.",
      "Ride towards Leh via the legendary Chang La Pass.",
      "Experience the mountain roads and changing Himalayan landscapes.",
      "Arrive in Leh and relax after the day's ride.",
    ],
  },
  {
    day: "07",
    title: "Departure from Leh",
    route: "Leh",
    distance: "Airport transfer",
    description:
      "Enjoy breakfast and transfer to Leh Airport according to your flight schedule. Take home unforgettable memories of your Ladakh motorcycle expedition with Motoland Adventure.",
    activities: [
      "Breakfast and hotel checkout",
      "Airport transfer",
      "Departure from Ladakh",
    ],
  },
];

const inclusions = [
  "Royal Enfield Himalayan 450 motorcycle for the tour duration",
  "Motorcycle fuel for the planned tour itinerary",
  "Experienced motorcycle tour leader",
  "Six nights of accommodation on a twin-sharing basis",
  "Daily breakfast and dinner",
  "Basic motorcycle tool kit and roadside support",
  "Backup vehicle for support and luggage transport",
  "First-aid box in the support vehicle",
  "Oxygen cylinder in the support vehicle",
  "Sightseeing and excursions as per the itinerary",
];

const exclusions = [
  "Flights to and from Leh",
  "Personal travel and medical insurance",
  "Entrance fees to monasteries and monuments",
  "Costs arising from personal riding damage or negligence",
  "Emergency evacuation and medical expenses",
  "Any service not specifically mentioned under inclusions",
];

// const highlights = [
//   {
//     number: "01",
//     title: "Khardung La Pass",
//     description:
//       "Ride through one of Ladakh's most iconic high-altitude mountain passes.",
//   },
//   {
//     number: "02",
//     title: "Nubra Valley",
//     description:
//       "Discover dramatic desert landscapes, mountain scenery and traditional villages.",
//   },
//   {
//     number: "03",
//     title: "Turtuk Village",
//     description:
//       "Explore the distinctive Balti culture and beautiful village landscapes.",
//   },
//   {
//     number: "04",
//     title: "Pangong Lake",
//     description:
//       "Experience the spectacular blue waters of one of the Himalayas' most remarkable lakes.",
//   },
// ];

const faqs = [
  {
    question: "Which motorcycle is used for this tour?",
    answer:
      "The featured motorcycle is the Royal Enfield Himalayan 450, selected for its suitability for Himalayan touring.",
  },
  {
    question: "Do I need previous motorcycle experience?",
    answer:
      "Yes. Participants should have previous motorcycle riding experience and be comfortable riding on mountain roads and changing road surfaces.",
  },
  {
    question: "What is the best season for this tour?",
    answer:
      "The main riding season is generally between June and September, depending on road access and weather conditions.",
  },
  {
    question: "Can I book a private motorcycle tour?",
    answer:
      "Yes. Motoland Adventure offers both group and private tour formats, subject to availability and operational arrangements.",
  },
  {
    question: "Is acclimatisation included?",
    answer:
      "The itinerary includes time in Leh before the main mountain journey. Follow appropriate medical guidance and avoid strenuous activity or riding if you feel unwell.",
  },
  {
    question: "Is the tour price displayed online?",
    answer:
      "We provide quotations on request. Contact our team with your preferred travel dates, group size and tour format to receive a tour proposal.",
  },
];

const quotationHref =
  "/contact?tour=Epic%207-Day%20Ladakh%20Motorcycle%20Tour" +
  "&duration=7%20Days%20%2F%206%20Nights" +
  "&motorcycle=Royal%20Enfield%20Himalayan%20450" +
  "&startingPoint=Leh%2C%20Ladakh" +
  "&tourFormat=Not%20decided" +
  "&enquiry=Request%20a%20quotation";

export default function SevenDayLadakhTour() {
  return (
    <main className="tour-page">
      {/* HERO */}
      <section className="tour-hero">
        <Image
          src="/images/tours/ladakh-7-day-tour.webp"
          alt="Himalayan motorcycle expedition through the dramatic mountains of Ladakh"
          fill
          priority
          sizes="100vw"
          className="tour-hero-image"
        />

        <div className="tour-hero-overlay" />

        <div className="tour-hero-content">
          <div className="tour-hero-inner">
            <span className="tour-eyebrow">
              MOTOLAND ADVENTURE / GUIDED MOTORCYCLE EXPEDITIONS
            </span>

            <h1>
              7-Day Ladakh
              <br />
              Motorcycle Tour
            </h1>

            <p>
              An unforgettable Himalayan motorcycle expedition through Khardung
              La, Nubra Valley, Turtuk and the spectacular Pangong Lake.
            </p>

            <div className="tour-hero-actions">
              <a href="#itinerary" className="tour-btn-primary">
                Explore the journey <span>↓</span>
              </a>

              <Link href={quotationHref} className="tour-btn-outline">
                Enquire now <span>↗</span>
              </Link>
            </div>

            <div className="tour-hero-caption">
              <span>LEH, LADAKH</span>
              <span>HIMALAYAN EXPEDITIONS</span>
            </div>
          </div>
        </div>
      </section>

      {/* TOUR FACTS */}
      <section className="tour-facts">
        <div className="tour-facts-inner">
          {[
            ["DURATION", "7 Days / 6 Nights"],
            ["MOTORCYCLE", "Himalayan 450"],
            ["START / FINISH", "Leh, Ladakh"],
            ["TOUR FORMAT", "Group / Private"],
            ["EXPERIENCE", "Guided Expedition"],
          ].map(([label, value]) => (
            <div className="tour-fact" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="tour-introduction">
        <div className="tour-intro-inner">
          <div className="tour-intro-heading">
            <span className="tour-kicker">THE EXPEDITION</span>
            <h2>
              Discover the Himalayas
              <br />
              on Two Wheels.
            </h2>
          </div>

          <div className="tour-intro-content">
            <p className="tour-intro-lead">
              Seven days. Legendary mountain passes. Endless Himalayan horizons.
            </p>

            <p>
              Discover the rugged beauty of Ladakh on a guided motorcycle
              expedition with Motoland Adventure. Designed for riders seeking an
              authentic Himalayan experience, this journey takes you through
              spectacular mountain roads, remote villages and breathtaking
              high-altitude landscapes.
            </p>

            <p>
              Ride the Royal Enfield Himalayan 450 with dedicated local riding
              support as you explore Khardung La, Nubra Valley, Turtuk and the
              magnificent Pangong Lake. Experience the best of Ladakh motorcycle
              touring through a carefully planned journey.
            </p>

            <Link href="/contact" className="tour-text-link">
              DISCUSS YOUR EXPEDITION <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      {/* <section className="tour-highlights">
        <div className="tour-container">
          <div className="tour-section-heading">
            <span className="tour-kicker">THE ROUTE HIGHLIGHTS</span>
            <h2>Four unforgettable experiences.</h2>
            <p>
              From legendary mountain passes to remote Himalayan communities,
              discover the highlights of your journey.
            </p>
          </div>

          {/* <div className="tour-highlight-grid">
            {highlights.map((item) => (
              <article className="tour-highlight-card" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div> 
        </div>
      </section> */}

      {/* ITINERARY */}
      <section className="tour-itinerary" id="itinerary">
        <div className="tour-container">
          <div className="tour-section-heading">
            <span className="tour-kicker">YOUR JOURNEY</span>
            <h2>Seven days across Ladakh.</h2>
            <p>
              Explore your expedition day by day, from your arrival in Leh to
              your final departure.
            </p>
          </div>

          <ItineraryExplorer itinerary={itinerary} />
        </div>
      </section>
      
      <TourMapLoader />

      {/* INCLUSIONS */}
      <section className="tour-inclusions">
        <div className="tour-container">
          <div className="tour-section-heading">
            <span className="tour-kicker">YOUR TOUR EXPERIENCE</span>
            <h2>Everything you need for the journey.</h2>
            <p>
              Understand what is included in your expedition and what you should
              arrange independently.
            </p>
          </div>

          <div className="tour-inclusion-grid">
            <div className="tour-inclusion-card">
              <div className="tour-inclusion-heading">
                <span>01 / INCLUDED</span>
                <h3>Included in your tour</h3>
              </div>

              <ul>
                {inclusions.map((item) => (
                  <li key={item}>
                    <span className="tour-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="tour-exclusion-card">
              <div className="tour-inclusion-heading">
                <span>02 / NOT INCLUDED</span>
                <h3>Not included</h3>
              </div>

              <ul>
                {exclusions.map((item) => (
                  <li key={item}>
                    <span className="tour-cross">×</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RIDING SUPPORT */}
      <section className="tour-support">
        <div className="tour-support-inner">
          <div>
            <span className="tour-kicker">RIDE WITH CONFIDENCE</span>
            <h2>
              Local knowledge.
              <br />
              Dedicated riding support.
            </h2>
          </div>

          <div className="tour-support-content">
            <p>
              Exploring Ladakh requires preparation, local knowledge and a
              considered approach to mountain riding. Our guided expedition is
              planned around the region's terrain and changing conditions.
            </p>

            <ul>
              <li>Experienced motorcycle tour leader</li>
              <li>Backup vehicle for luggage and support</li>
              <li>Basic roadside motorcycle support</li>
              <li>First-aid and oxygen support vehicle</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="tour-faq">
        <div className="tour-container tour-faq-inner">
          <div className="tour-faq-heading">
            <span className="tour-kicker">GOOD TO KNOW</span>
            <h2>Frequently asked questions.</h2>
            <p>
              Important information to help you prepare for your Ladakh
              motorcycle expedition.
            </p>
          </div>

          <div className="tour-faq-list">
            {faqs.map((faq, index) => (
              <details className="tour-faq-item" key={faq.question}>
                <summary>
                  <span className="tour-faq-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{faq.question}</strong>
                  <span className="tour-faq-icon">+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="tour-booking-cta">
        <div className="tour-cta-inner">
          <span className="tour-kicker">
            YOUR HIMALAYAN ADVENTURE STARTS HERE
          </span>

          <h2>
            The mountains are calling.
            <br />
            It's time to ride.
          </h2>

          <p>
            Join Motoland Adventure for an unforgettable motorcycle journey
            through the heart of Ladakh. Ask us about departure dates, private
            tours and customised quotations.
          </p>

          <div className="tour-cta-actions">
            <Link href="/contact" className="tour-btn-primary">
              Request a tour quotation <span>↗</span>
            </Link>

            <a
              href="https://wa.me/8527070823"
              className="tour-btn-outline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>

          <span className="tour-cta-footer">
            MOTOLAND ADVENTURE / LEH, LADAKH
          </span>
        </div>
      </section>
    </main>
  );
}
