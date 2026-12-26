import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./tour.css";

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
    distance: "Airport transfer / no riding",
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
    route: "Leh - Hall of Fame - Magnetic Hill - Sangam Point - Leh",
    distance: "240 km (approx.)",
    description:
      "Explore the scenic landscapes and cultural landmarks of Sham Valley on a full-day sightseeing excursion from Leh. This route combines historical attractions, natural wonders and significant religious sites along the Indus Valley.",
    activities: [
      "Hall of Fame – Visit the Indian Army's museum dedicated to the history, courage and sacrifices of Indian soldiers.",
      "Magnetic Hill – Experience Ladakh's famous optical illusion, where vehicles appear to move uphill.",
      "Sangam Point – Witness the spectacular confluence of the Indus and Zanskar rivers.",
    ],
  },
  {
    day: "03",
    title: "Leh to Nubra Valley via Khardung La Pass",
    route: "Leh – Khardung La – Diskit – Huner - Khardung La - Leh",
    distance: "130 km (approx.)",
    description:
      "After breakfast, begin your motorcycle journey from Leh towards the beautiful Nubra Valley, crossing the legendary Khardung La Pass, one of the highest motorable mountain passes in the world. Enjoy spectacular views of the surrounding Himalayan peaks and rugged mountain terrain as you descend towards Nubra Valley.",
    activities: [
      "Ride across the iconic Khardung La Pass, a major highlight of any Ladakh motorcycle tour.",
      "Enjoy a Bactrian camel ride.",
      "Experience a traditional Ladakhi cultural programme in Hunder.",
      "Overnight stay in Nubra Valley",
    ],
  },
  {
    day: "04",
    title: "Nubra Valley to Turtuk Village and Return",
    route: "Hunder - Turtuk - Hunder",
    distance: "150 km (approx.)",
    description:
      "After breakfast, get your motorcycle ready for a scenic ride from Nubra Valley to Turtuk Village, one of the northernmost inhabited villages in India. Follow the picturesque roads through the Shyok River Valley, surrounded by rugged mountains, open landscapes and spectacular Himalayan scenery. Located close to the India-Pakistan border, Turtuk offers a unique glimpse into the rich heritage and traditions of the Balti community. Known for its lush green fields, traditional stone houses, apricot orchards and distinctive local culture, this charming village offers a striking contrast to the barren mountain landscapes of Ladakh.",
    activities: [
      "Enjoy a scenic motorcycle ride from Nubra Valley to Turtuk through the beautiful Shyok Valley.",
      "Explore Turtuk Village, known for its lush green landscapes, apricot orchards and traditional Balti architecture.",
      "Discover the unique history, culture and traditions of the Balti community.",
      "Spend time exploring the village and enjoy a traditional local lunch.",
      "After sightseeing, ride back through the scenic Shyok Valley to your campsite in Hunder",
    ],
  },
  {
    day: "05",
    title: "Nubra Valley to Pangong Lake via Shyok Valley",
    route: "Nubra - Shyok - Chang La - Leh",
    distance: "170 km (approx.)",
    description:
      "Get ready for one of the most spectacular riding days of your Ladakh motorcycle expedition. After breakfast, leave Nubra Valley and ride towards the breathtaking Pangong Lake via the scenic Shyok Valley route. Known for its rugged terrain, dramatic mountain formations and vast open landscapes, this route offers an unforgettable high-altitude motorcycle riding experience. The Shyok Valley is a highlight of any Ladakh bike tour, with its raw Himalayan scenery, winding roads and striking contrasts of barren mountains and river valleys. The ever-changing landscape provides plenty of opportunities to stop, capture photographs and appreciate the remote beauty of this region. Continue your ride towards Durbuk Village, a popular stop for motorcycle travellers exploring this part of Ladakh. From here, proceed towards Pangong Lake, where the first glimpse of its spectacular blue waters against the surrounding mountains creates a memorable arrival. Ride alongside the magnificent shoreline of Pangong Lake, taking in its changing shades of blue and the vast Himalayan backdrop.",
    activities: [
      "Experience an adventurous motorcycle ride from Nubra Valley to Pangong Lake via the Shyok Valley route.",
      "Explore the dramatic landscapes of Shyok Valley, known for its rugged mountains and remote river terrain.",
      "Stop at Durbuk Village, a scenic halt along the route.",
      "Enjoy a scenic ride alongside Pangong Lake and admire its spectacular high-altitude surroundings.",
    ],
  },
  {
    day: "06",
    title: "Pangong Lake to Leh via Chang La Pass",
    route: "Pangong - Chang La - Leh",
    distance: "150 km (approx.)",
    description:
      "Wake up to the beautiful surroundings of Pangong Tso, one of the most spectacular high-altitude lakes in the Indian Himalayas. Enjoy breakfast at the campsite while taking in the magnificent views of the lake and its surrounding mountains. Take some time for a lakeside walk or photography before preparing for the return motorcycle ride to Leh. After breakfast, pack your luggage and get ready for an adventurous ride towards Chang La Pass, one of the highest motorable mountain passes in Ladakh. The route offers challenging mountain terrain, winding roads and spectacular Himalayan views, making it an exciting part of your 7-day Ladakh motorcycle tour. Follow the tour marshal's instructions throughout the journey, particularly across challenging road sections and designated off-road stretches. Enjoy the changing landscapes as you descend from the high-altitude mountain roads towards Leh. Upon reaching Leh, check into your hotel and spend the rest of the day relaxing or exploring the town at your own pace.",
    activities: [
      "Enjoy breakfast with spectacular views of Pangong Lake.",
      "Take a peaceful lakeside walk and capture photographs of the surrounding Himalayan landscapes.",
      "Ride from Pangong Tso to Leh via the legendary Chang La Pass (17,800 ft).",
      "Experience challenging mountain roads and designated off-road sections along the route.",
      "Arrive in Leh and relax after an adventurous day of motorcycle riding.",
    ],
  },
  {
    day: "07",
    title: "Departure from Leh",
    route: "Leh",
    distance: "Airport transfer",
    description:
      "Enjoy breakfast and transfer to Leh Airport according to your flight schedule. Take home unforgettable memories of your Ladakh motorcycle expedition.",
    activities: [
      "Breakfast and checkout",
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
  "A Backup vehicle for support and luggage transport",
  "First Aid box in the car",
  "An oxygen cylinder in the car 24/7.",
  "All the sightseeing and excursion as per the itinerary.",
];

const exclusions = [
  "Flights to and from Leh",
  "Personal travel and medical insurance",
  "Any entrance fee to the monastery and monument",
  "Costs caused by personal riding damage or negligence",
  "Any service not specifically listed under inclusions",
  "Emergency evacuation and medical expenses",
];

export default function SevenDayLadakhTour() {
  return (
    <main className="tour-page">
      {/* HERO */}

      <section className="tour-hero">
        <Image
          src="/images/tours/ladakh-7-day-tour.webp"
          alt="Royal Enfield Himalayan motorcycle expedition in Ladakh"
          fill
          priority
          sizes="100vw"
          className="tour-hero-image"
        />

        <div className="tour-hero-overlay" />

        <div className="tour-hero-content">
          <span className="tour-eyebrow">
            MOTOLAND ADVENTURE / GUIDED EXPEDITIONS
          </span>

          <h1>
            7-Day Ladakh
            <br />
            Motorcycle Tour
          </h1>

          <p>
            Experience the Ultimate Himalayan Motorcycle Adventure Across
            Khardung La, Nubra Valley, Turtuk, Shayok and Pangong Lake
          </p>
        </div>
      </section>

      {/* TOUR INFORMATION */}

      <section className="tour-overview">
        <div className="tour-overview-grid">
          <div>
            <span>Duration</span>
            <strong>7 Days / 6 Nights</strong>
          </div>

          <div>
            <span>Motorcycle</span>
            <strong>Himalayan 450</strong>
          </div>

          <div>
            <span>Starting Point</span>
            <strong>Leh, Ladakh</strong>
          </div>

          <div>
            <span>Tour Type</span>
            <strong>Group / Private</strong>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="tour-introduction section-pad">
        <div className="tour-section-heading">
          <span>THE EXPEDITION</span>
          <h2>Discover the Himalayas on Two Wheels</h2>
        </div>

        <p>
          Discover the rugged beauty of Ladakh on a 7-day guided motorcycle tour
          with Motoland Adventure. Designed for riders seeking an authentic
          Himalayan riding experience, this expedition takes you along
          spectacular mountain roads, through remote Ladakhi villages and across
          breathtaking high-altitude landscapes. Ride the Royal Enfield
          Himalayan 450 with dedicated local riding support as you explore
          iconic destinations, including the stunning Pangong Lake. Experience
          the best of Ladakh motorcycle touring with a carefully planned route,
          scenic Himalayan passes and an unforgettable journey through India's
          high-altitude frontier.
        </p>
      </section>

      {/* ITINERARY */}

      <section className="tour-itinerary section-pad" id="itinerary">
        <div className="tour-section-heading">
          <span>YOUR JOURNEY</span>
          <h2>7-Day Detailed Itinerary</h2>
          <p>Every day brings a new Himalayan landscape.</p>
        </div>

        <div className="itinerary-list">
          {itinerary.map((item) => (
            <article className="itinerary-card" key={item.day}>
              <div className="itinerary-content">
                <span className="itinerary-day">DAY {item.day}</span>

                <h3>{item.title}</h3>

                <p className="itinerary-route">{item.route}</p>

                <p className="itinerary-distance">{item.distance}</p>

                <p>{item.description}</p>

                <ul>
                  {item.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INCLUSIONS / EXCLUSIONS */}

      <section className="tour-inclusions section-pad">
        <div className="tour-section-heading">
          <span>YOUR TOUR EXPERIENCE</span>
          <h2>Tour Inclusions & Exclusions</h2>
        </div>

        <div className="inclusion-grid">
          <div className="inclusion-card">
            <h3>Included in Your Tour</h3>

            <ul>
              {inclusions.map((item) => (
                <li key={item}>
                  <span>✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="exclusion-card">
            <h3>Not Included</h3>

            <ul>
              {exclusions.map((item) => (
                <li key={item}>
                  <span>×</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* BOOKING CTA */}

      <section className="tour-booking-cta">
        <span>YOUR HIMALAYAN ADVENTURE STARTS HERE</span>

        <h2>Ready to Ride Ladakh?</h2>

        <p>
          Interested in joining our Ladakh motorcycle expedition? Contact Us
          fortour availability, departure dates and quotation.
        </p>

        <Link href="/contact" className="tour-btn-primary">
          Enquire About This Tour →
        </Link>
      </section>

      {/* FAQ */}
      {/* <section className="tour-faq section-pad">
        <div className="tour-section-heading">
          <span>TRAVEL INFORMATION</span>
          <h2>Frequently Asked Questions</h2>
        </div>

        <div className="faq-item">
          <h3>Which motorcycle is used?</h3>
          <p>
            The featured motorcycle for this expedition is the Royal Enfield
            Himalayan 450.
          </p>
        </div>

        <div className="faq-item">
          <h3>Do I need previous motorcycle experience?</h3>
          <p>
            Yes. Riders should have motorcycle riding experience.
          </p>
        </div>

        <div className="faq-item">
          <h3>What is the best season for this tour?</h3>
          <p>
            The best time to ride this expedition is between June and September.
          </p>
        </div>

        <div className="faq-item">
          <h3>Can I book a private motorcycle tour?</h3>
          <p>
            Yes. Motoland Adventure offers group and private tour formats,
            subject to availability and operational arrangements.
          </p>
        </div>

        <div className="faq-item">
          <h3>Is acclimatisation included?</h3>
          <p>
            Yes. The itinerary allocates the first two days in Leh for
            acclimatisation before the main mountain riding begins. Follow
            medical guidance and do not ride if unwell.
          </p>
        </div>
      </section> */}

      {/* FINAL CTA */}

      {/* <section className="tour-final-cta">
        <h2>Explore Ladakh. Ride Beyond Ordinary.</h2>
        <p>
          Your Himalayan motorcycle expedition awaits with Motoland Adventure.
        </p>

        <Link href="/contact">Plan Your Expedition →</Link>
      </section> */}
    </main>
  );
}
