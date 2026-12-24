
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "./about-ladakh.css";

export const metadata: Metadata = {
  title:
    "About Ladakh: Travel Guide to the Himalayas | Motoland Adventure",

  description:
    "Discover Ladakh, India's Himalayan paradise. Explore Nubra Valley, Pangong Lake, Zanskar, mountain passes, monasteries, travel seasons and motorcycle adventures.",

  keywords: [
    "About Ladakh",
    "Ladakh travel guide",
    "Places to visit in Ladakh",
    "Ladakh motorcycle tours",
    "Leh Ladakh tourism",
    "Best time to visit Ladakh",
    "Ladakh mountain passes",
    "Nubra Valley",
    "Pangong Lake",
    "Zanskar Valley",
  ],

  alternates: {
    canonical: "https://motolandadventure.com/about-ladakh",
  },

  openGraph: {
    title: "Discover Ladakh | Motoland Adventure",
    description:
      "Explore the landscapes, culture, mountain passes and legendary roads of Ladakh.",
    url: "https://motolandadventure.com/about-ladakh",
    images: ["/images/lehpalace.png"],
    type: "article",
  },
};

const destinations = [
  {
    name: "Nubra Valley",
    image: "/images/nubra-valley.webp",
    description:
      "A spectacular Himalayan valley known for its dramatic mountain scenery, winding roads, traditional villages and the cold desert sand dunes of Hunder. Nubra is one of the highlights of a Ladakh motorcycle expedition.",
  },
  {
    name: "Pangong Lake",
    image: "/images/pangong-lake.webp",
    description:
      "A breathtaking high-altitude lake famous for its changing shades of blue and dramatic mountain backdrop. Its vast open landscapes make it one of the most memorable destinations in Ladakh.",
  },
  {
    name: "Zanskar Valley",
    image: "/images/zanskar-valley.webp",
    description:
      "A remote Himalayan region filled with dramatic gorges, ancient monasteries, traditional settlements and rugged mountain roads. Zanskar is an unforgettable destination for adventurous riders.",
  },
  {
    name: "Tso Moriri",
    image: "/images/tso-moriri.webp",
    description:
      "A beautiful high-altitude lake in the Changthang region, surrounded by mountains and open landscapes. It is also an important habitat for Himalayan wildlife and migratory birds.",
  },
  {
    name: "Leh",
    image: "/images/leh-city.webp",
    description:
      "The cultural and administrative heart of Ladakh. Explore Leh Palace, traditional markets, historic monasteries, local food and the region's distinctive Himalayan culture.",
  },
  {
    name: "Lamayuru",
    image: "/images/lamayuru.webp",
    description:
      "Famous for its extraordinary moon-like landscape and ancient monastery, Lamayuru offers a fascinating combination of natural beauty, history and Buddhist heritage.",
  },
];

const mountainPasses = [
  {
    name: "Khardung La 5,359 m",
    description:
      "A legendary mountain pass connecting Leh with the Nubra Valley region, known for its spectacular Himalayan scenery.",
  },
  {
    name: "Chang La 5,360 m",
    description:
      "A high mountain pass on the route towards Pangong Lake, surrounded by rugged Himalayan terrain.",
  },
  {
    name: "Shinkula Pass 5,091",
    description:
      "A dramatic mountain crossing connecting the Lahaul region with the remote Zanskar Valley.",
  },
  {
    name: "Fotu La 4,108 m",
    description:
      "One of the highest points on the Srinagar-Leh highway, offering magnificent views of the surrounding mountains.",
  },
  {
    name: "Namika La 3,700 m",
    description:
      "A scenic mountain pass along the Srinagar-Leh route, surrounded by dramatic rocky landscapes.",
  },
];

const faqs = [
  {
    question: "Where is Ladakh located?",
    answer:
      "Ladakh is a high-altitude region in northern India, located in the western Himalayas. Leh is its main town and the starting point for many regional journeys.",
  },
  {
    question: "What is the best time to visit Ladakh?",
    answer:
      "The main motorcycle touring season is generally June to September. Conditions vary each year, and some routes may open earlier or later depending on snowfall and road conditions.",
  },
  {
    question: "How many days are enough to explore Ladakh?",
    answer:
      "Seven days can cover some of the major highlights, while 10 to 12 days allow more time for destinations such as Nubra, Pangong and Zanskar, depending on road conditions and acclimatisation requirements.",
  },
  {
    question: "Is Ladakh suitable for motorcycle touring?",
    answer:
      "Yes. Ladakh is a remarkable destination for experienced and properly prepared motorcycle travellers. Riders should be comfortable with changing road surfaces, mountain conditions and high-altitude riding.",
  },
  {
    question: "Do I need to acclimatise before riding in Ladakh?",
    answer:
      "Yes. Acclimatisation is important because Leh and surrounding destinations are at high altitude. Allow adequate time to adjust before undertaking strenuous activities or riding to higher elevations.",
  },
  {
    question: "Which motorcycle is suitable for Ladakh?",
    answer:
      "A motorcycle suited to mountain roads and varied terrain is recommended. Motoland Adventure features the Royal Enfield Himalayan 450 for its guided motorcycle expeditions.",
  },
  {
    question: "Can international travellers visit Ladakh?",
    answer:
      "Yes. International travellers can visit Ladakh, subject to applicable Indian entry requirements and any location-specific permits or restrictions. Always check current official requirements before travelling.",
  },
  {
    question: "Can I explore Ladakh on a guided motorcycle tour?",
    answer:
      "Absolutely. Motoland Adventure offers planned group and private motorcycle expeditions with local guidance and organised touring support.",
  },
];

export default function AboutLadakh() {
  return (
    <main className="about-ladakh">

      {/* 1. HERO SECTION */}

      <section className="ladakh-hero">
        <Image
          src="/images/lehpalace.png"
          alt="Panoramic view of Leh Palace"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="hero-label">
            DISCOVER THE HIMALAYAS
          </span>

          <h1>
            LADAKH
            <br />
            A LAND BEYOND ORDINARY
          </h1>

          <p>
            Where mighty mountains meet endless horizons.
            Discover ancient cultures, legendary mountain
            roads and extraordinary landscapes in India's
            Himalayan frontier.
          </p>

          {/* <Link href="/motorcycle-tours" className="ml-btn">
            EXPLORE OUR MOTORCYCLE TOURS
          </Link> */}
        </div>
      </section>

      {/* 2. INTRODUCTION */}

      <section className="ladakh-intro">
        <div className="intro-content">

          <span className="section-label">
            WELCOME TO LADAKH
          </span>

          <h2>
            Discover the Land of High Passes
          </h2>

          <p>
            Hidden among the mighty Himalayan and
            Karakoram mountain ranges, Ladakh is one
            of India's most extraordinary travel
            destinations. Known as the Land of High
            Passes, this remarkable region is celebrated
            for its dramatic mountain landscapes,
            turquoise lakes, ancient monasteries and
            unique cultural heritage.
          </p>

          <p>
            From the winding roads of Nubra Valley to
            the remote wilderness of Zanskar, every
            journey through Ladakh reveals a different
            side of the Himalayas. Vast mountain deserts,
            snow-covered peaks, glacial rivers and
            traditional villages create a landscape
            unlike anywhere else.
          </p>

          <p>
            For adventure seekers, Ladakh offers an
            experience that goes far beyond sightseeing.
            Its challenging mountain roads, remote
            destinations and spectacular high-altitude
            passes make it one of the world's most
            memorable motorcycle touring destinations.
          </p>

          <p>
            At Motoland Adventure, we are based in Leh
            and specialise in guided motorcycle
            expeditions that allow travellers to
            experience the region with local knowledge,
            careful planning and a passion for riding.
          </p>

        </div>
      </section>

      {/* 3. GEOGRAPHY */}

      <section className="geography-section">
        <div className="section-container">

          <div className="geography-grid">

            <div>
              <span className="section-label">
                THE HIMALAYAN LANDSCAPE
              </span>

              <h2>
                A World of Mountains, Valleys and Endless Horizons
              </h2>

              <p>
                Ladakh sits in the rain shadow of the
                Himalayas, creating a landscape of
                dramatic mountains, dry valleys,
                glaciers and high-altitude deserts.
              </p>

              <p>
                The region is shaped by some of Asia's
                most impressive mountain systems,
                including the Himalayas and Karakoram.
                Its varied terrain ranges from fertile
                river valleys to isolated mountain
                settlements and expansive plateaus.
              </p>

              <p>
                The Indus River forms an important
                geographical and cultural lifeline,
                connecting many of Ladakh's historic
                settlements and monasteries.
              </p>

              <p>
                This extraordinary geography is what
                makes every road journey through
                Ladakh an adventure.
              </p>
            </div>

            <div className="geography-image">
              <Image
                src="/images/ladakhmountain.png"
                alt="Dramatic mountain ranges and Himalayan valleys in Ladakh"
                width={800}
                height={950}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

          </div>
        </div>
      </section>

      {/* 4. DESTINATIONS */}

      <section className="destination-section">
        <div className="section-container">

          <span className="section-label">
            EXPLORE THE REGION
          </span>

          <h2>
            Places That Make Ladakh Extraordinary
          </h2>

          <p className="section-description">
            Discover the iconic destinations, remote
            valleys and breathtaking landscapes that
            make Ladakh an unforgettable Himalayan
            adventure.
          </p>

          <div className="destination-grid">

            {destinations.map((place) => (
              <article
                key={place.name}
                className="destination-card destination-image-card"
              >
                <div className="destination-image">
                  <Image
                    src={place.image}
                    alt={`${place.name}, Ladakh`}
                    width={700}
                    height={480}
                    sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  />
                </div>

                <div className="destination-info">
                  <h3>{place.name}</h3>

                  <p>{place.description}</p>
                </div>
              </article>
            ))}

          </div>

        </div>
      </section>

      {/* 5. MOUNTAIN PASSES */}

      <section className="passes-section">
        <div className="section-container">

          <span className="section-label">
            THE LEGENDARY HIGH PASSES
          </span>

          <h2>
            Ride Through the Roof of the Himalayas
          </h2>

          <p className="section-description">
            Ladakh is famous for its spectacular mountain
            passes. These high-altitude crossings are
            among the most memorable parts of a Himalayan
            motorcycle expedition.
          </p>

          <div className="passes-grid">

            {mountainPasses.map((pass, index) => (
              <article className="pass-card" key={pass.name}>
                <span className="pass-number">
                  0{index + 1}
                </span>

                <h3>{pass.name}</h3>

                <p>{pass.description}</p>
              </article>
            ))}

          </div>

          <p className="pass-note">
            Mountain pass access and road conditions
            depend on seasonal weather, maintenance
            and official restrictions.
          </p>

        </div>
      </section>

      {/* 6. CULTURE */}

      <section className="culture-section">
        <div className="section-container">

          <div className="culture-grid">

            <div className="culture-image">
              <Image
                src="/images/ladakh-monastery.webp"
                alt="Traditional Buddhist monastery in Ladakh"
                width={800}
                height={950}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="culture-content">

              <span className="section-label">
                CULTURE AND HERITAGE
              </span>

              <h2>
                A Living Heritage of the Himalayas
              </h2>

              <p>
                Ladakh's identity is deeply connected
                to its mountain environment, ancient
                trade routes and centuries-old cultural
                traditions.
              </p>

              <p>
                Buddhist monasteries, traditional
                architecture, colourful festivals,
                prayer flags and village life form an
                important part of the region's heritage.
              </p>

              <p>
                Visitors can explore historic
                monasteries such as Thiksey, Hemis,
                Diskit and Lamayuru, each offering a
                glimpse into Ladakh's spiritual and
                architectural traditions.
              </p>

              <p>
                Beyond its landscapes, it is the
                warmth and hospitality of local
                communities that make a journey
                through Ladakh truly meaningful.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* 7. BEST TIME TO VISIT */}

      <section className="season-section">
        <div className="section-container">

          <span className="section-label">
            PLAN YOUR JOURNEY
          </span>

          <h2>
            Best Time to Visit Ladakh
          </h2>

          <p className="section-description">
            Every season brings a different experience
            to Ladakh. For most motorcycle expeditions,
            the main travel season runs from June
            through September.
          </p>

          <div className="season-grid">

            <article className="season-card">
              <span>01 / SUMMER</span>
              <h3>June – July</h3>
              <p>
                A popular period for Himalayan
                motorcycle journeys, with many
                major routes generally accessible
                depending on weather and road conditions.
              </p>
            </article>

            <article className="season-card">
              <span>02 / PEAK SEASON</span>
              <h3>August – September</h3>
              <p>
                A rewarding time to explore Ladakh,
                with dramatic landscapes, changing
                mountain light and opportunities to
                discover remote destinations.
              </p>
            </article>

            <article className="season-card">
              <span>03 / SHOULDER SEASON</span>
              <h3>May & October</h3>
              <p>
                Colder and more unpredictable conditions
                can affect road access. Carefully check
                weather forecasts and route availability
                before planning a journey.
              </p>
            </article>

            <article className="season-card">
              <span>04 / WINTER</span>
              <h3>November – April</h3>
              <p>
                Winter transforms Ladakh into a
                snow-covered wilderness. Extreme cold
                and limited road access make this
                unsuitable for many conventional
                motorcycle expeditions.
              </p>
            </article>

          </div>

        </div>
      </section>

      {/* 8. ALTITUDE AND WEATHER */}

      <section className="altitude-section">
        <div className="section-container">

          <span className="section-label">
            KNOW BEFORE YOU GO
          </span>

          <h2>
            Understanding Ladakh's High Altitude
          </h2>

          <p>
            Ladakh is a high-altitude destination.
            Leh itself is approximately 3,500 metres
            above sea level, and many popular travel
            destinations are considerably higher.
          </p>

          <p>
            The altitude can affect visitors who are
            not accustomed to thin mountain air.
            Proper acclimatisation is essential before
            undertaking long rides or travelling to
            higher mountain passes.
          </p>

          <div className="altitude-stats">

            <div>
              <strong>3,500 m</strong>
              <span>Approximate elevation of Leh</span>
            </div>

            <div>
              <strong>High Altitude</strong>
              <span>Mountain roads and remote valleys</span>
            </div>

            <div>
              <strong>Variable</strong>
              <span>Weather and riding conditions</span>
            </div>

          </div>

          <div className="safety-note">
            <h3>Important: Acclimatise Before Riding</h3>

            <p>
              Allow adequate time to acclimatise after
              arriving in Leh. Avoid strenuous activity
              initially, stay hydrated, and seek medical
              advice if you experience symptoms of
              altitude sickness. Do not ascend further
              if you feel unwell.
            </p>
          </div>

        </div>
      </section>

      {/* 9. GETTING TO LADAKH */}

      <section className="travel-section">
        <div className="section-container">

          <span className="section-label">
            REACH THE HIMALAYAS
          </span>

          <h2>
            How to Reach Ladakh
          </h2>

          <p className="section-description">
            Leh is the main gateway for exploring Ladakh.
            Travellers can reach the region by air or
            through spectacular mountain highways.
          </p>

          <div className="travel-grid">

            <article className="travel-card">
              <h3>By Air</h3>

              <p>
                Kushok Bakula Rimpochee Airport in Leh
                connects the region with selected
                Indian cities. Flying is one of the
                quickest ways to reach Ladakh.
              </p>
            </article>

            <article className="travel-card">
              <h3>Via Srinagar</h3>

              <p>
                The Srinagar-Leh highway offers an
                extraordinary road journey through
                mountain landscapes, valleys and
                high-altitude passes.
              </p>
            </article>

            <article className="travel-card">
              <h3>Via Manali</h3>

              <p>
                The Manali-Leh highway is another
                spectacular route, crossing remote
                mountain terrain and dramatic
                Himalayan landscapes.
              </p>
            </article>

            <article className="travel-card">
              <h3>Via Zanskar</h3>

              <p>
                Travel through the remote heart of Zanskar via Padum,
                        discovering dramatic mountain landscapes, ancient
                        monasteries and traditional Himalayan villages.
                        An unforgettable route for adventurous travellers
                        seeking an off-the-beaten-path journey to Leh.
              </p>
            </article>

          </div>

          <p className="travel-note">
            Highway opening dates, transport schedules
            and road conditions vary. Confirm current
            travel arrangements before departure.
          </p>

        </div>
      </section>

      {/* 10. MOTORCYCLE EXPERIENCE */}

      <section className="motorcycle-experience">
        <div className="experience-content">

          <span className="section-label">
            EXPERIENCE LADAKH DIFFERENTLY
          </span>

          <h2>
            The Ultimate Himalayan Motorcycle Adventure
          </h2>

          <p>
            There are few experiences that compare to
            riding through the mighty Himalayas.
            Endless mountain roads, remote villages,
            high-altitude passes and ever-changing
            landscapes make Ladakh an extraordinary
            destination for motorcycle enthusiasts.
          </p>

          <p>
            At Motoland Adventure, we bring together
            our local knowledge and passion for
            motorcycling to create memorable guided
            expeditions through Ladakh.
          </p>

          <p>
            Our tours feature the Royal Enfield
            Himalayan 450 and are available in both
            group and private formats, with options
            designed for mid-range and premium
            adventure travellers.
          </p>

          <Link href="/motorcycle-tours" className="ml-btn">
            DISCOVER OUR EXPEDITIONS
          </Link>

        </div>
      </section>

      {/* 11. RESPONSIBLE TRAVEL */}

      <section className="responsible-section">
        <div className="section-container">

          <span className="section-label">
            TRAVEL WITH RESPECT
          </span>

          <h2>
            Protect the Himalayas. Respect Local Culture.
          </h2>

          <p>
            Ladakh's fragile mountain environment
            requires responsible tourism. Its remote
            ecosystems, traditional communities and
            limited natural resources deserve care
            and respect.
          </p>

          <div className="responsible-grid">

            <article>
              <h3>Respect Local Traditions</h3>
              <p>
                Dress respectfully at monasteries,
                follow local customs and seek permission
                before photographing people.
              </p>
            </article>

            <article>
              <h3>Leave No Trace</h3>
              <p>
                Carry your waste back, avoid littering
                and protect fragile mountain landscapes.
              </p>
            </article>

            <article>
              <h3>Support Local Communities</h3>
              <p>
                Choose local accommodation, restaurants,
                guides and services wherever possible.
              </p>
            </article>

            <article>
              <h3>Ride Responsibly</h3>
              <p>
                Respect road conditions, local traffic,
                wildlife and mountain weather.
                Never ride beyond your ability.
              </p>
            </article>

          </div>

        </div>
      </section>

      {/* 12. FAQ */}

      <section className="faq-section">
        <div className="section-container">

          <span className="section-label">
            TRAVEL INFORMATION
          </span>

          <h2>
            Frequently Asked Questions About Ladakh
          </h2>

          <div className="faq-list">

            {faqs.map((faq, index) => (
              <details className="faq-item" key={faq.question}>
                <summary>
                  <span>{faq.question}</span>
                  <span className="faq-icon">+</span>
                </summary>

                <p>{faq.answer}</p>
              </details>
            ))}

          </div>

        </div>
      </section>

      {/* 13. FINAL CTA */}

      <section className="ladakh-cta">
        <div className="cta-content">

          <span className="section-label">
            YOUR ADVENTURE BEGINS HERE
          </span>

          <h2>
            The Mountains Are Calling. Are You Ready to Ride?
          </h2>

          <p>
            Discover the Himalayas with Motoland
            Adventure. Explore our guided motorcycle
            expeditions and experience Ladakh beyond
            the ordinary.
          </p>

          <div className="cta-buttons">

            {/* <Link href="/motorcycle-tours" className="ml-btn">
              EXPLORE MOTORCYCLE TOURS
            </Link>

            <Link href="/contact" className="ml-btn ml-btn-outline">
              PLAN YOUR ADVENTURE
            </Link> */}

          </div>

        </div>
      </section>

    </main>
  );
}
