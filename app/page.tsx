import Link from "next/link";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Compass,
  Mountain,
  Route,
  ShieldCheck,
} from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },

  openGraph: {
    url: "/",
    title: "Ladakh Motorcycle Tours 2027 | Motoland Adventure",
    description:
      "Guided motorcycle expeditions across Ladakh, Zanskar and the Indian Himalayas.",
    images: [
      {
        url: "/images/seo/ladakh-motorcycle-tours-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
};

const tours = [
  {
    num: "01",
    name: "Epic 7-Day Ladakh Motorcycle Tour",
    href: "/tours/7-day-ladakh-motorcycle-tour",
    days: "7 DAYS",
    route: "Leh - Sham Valley - Nubra - Turtuk - Pangong - Leh",
    tag: "THE CLASSIC",
    image: "/images/epicmotorbiketour.png",
    desc: "Experience the best of Ladakh on a 7-day motorcycle adventure featuring scenic mountain routes, iconic high-altitude passes, cultural discoveries, and professional local tour support.",
  },
  {
    num: "02",
    name: "Ladakh Motorcycle Tour: 11-Day Guided Himalayan Bike Expedition",
    href: "/tours/11-day-ladakh-motorcycle-tour",
    days: "11 DAYS",
    route: "Leh – Hall of Fame – Sangam – Leh Palace – Shanti Stupa - Khardung La - Diskit - Hunder - Sumur - Turtuk - Shyok - Pangong Lake - Hanle - Umling La - Demchok - Karzok (Tso Moriri) – Leh",
    tag: "THE REMOTE ROUTE",
    image: "/images/uminglabiketour.png",
    desc: "Experience an unforgettable 11-day Ladakh motorcycle tour through the mighty Himalayas, conquering legendary mountain passes, exploring remote valleys, and discovering the breathtaking beauty of Ladakh.",
  },
  {
    num: "03",
    name: "Manali Leh Srinagar Bike Tour",
    href: "/tours/manali-leh-srinagar-bike-tour",
    days: "12 DAYS",
    route:
      "Manali – Baralacha La – Sarchu – Tanglang La – Leh – Khardung La – Hunder – Turtuk – Hunder – Shyok – Pangong Lake – Chang La – Leh – Lamayuru – Fotu La – Kargil – Zoji La – Srinagar",
    tag: "THE ULTIMATE EXPEDITION",
    image: "/images/zanskarmotorbiketour.png",
    desc: "Planning your first Himalayan ride? Our guided Manali Leh Srinagar bike tour is built for both experienced and first-time Himalayan riders, with a well-paced route, acclimatization time, experienced guides, and a support vehicle and mechanic to help along the way.",
  },
  {
    num: "04",
    name: "Umling-la Motorcycle Tour",
    href: "/tours/8-day-umling-la-motorcycle-tour",
    days: "08 DAYS",
    route:
      "eh – Khardung La – Diskit – Hunder – Turtuk – Hunder – Shyok – Durbuk – Pangong Tso – Merak – Chushul – Hanle – Umling La – Tso Moriri (Karzok) – Puga Valley – Leh",
    tag: "High-Altitude Expedition",
    image: "/images/tours/pangong.webp",
    desc: "Planning your first Himalayan ride? Our guided Manali Leh Srinagar bike tour is built for both experienced and first-time Himalayan riders, with a well-paced route, acclimatization time, experienced guides, and a support vehicle and mechanic to help along the way.",
  },
];
export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow light">
            <span /> MOTORCYCLE EXPEDITIONS · LEH, LADAKH
          </div>
          <h1>
            MOTORBIKE
            <br />
            <em>TOURS,</em> <span>LADAKH.</span>
          </h1>

          <div className="hero-actions">
            <Link href="/tours" className="button button-orange">
              EXPLORE TOURS <ArrowUpRight size={17} />
            </Link>
            <Link href="/about" className="text-link light-link">
              GET TO KNOW US <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>34°09' N — 77°34' E</span>
          <span>THE INDIAN HIMALAYAS</span>
          <span className="scroll-cue">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </span>
        </div>
      </section>
      <section className="intro section-pad">
        <div className="section-kicker">THE CALL OF THE MOUNTAINS</div>
        <div className="intro-grid">
          <h2>
            NOT JUST A<br />
            RIDE. A <em>WAY</em>
            <br />
            OF SEEING.
          </h2>
          <div className="intro-copy">
            <p className="lead">
              The Himalayas don’t need a filter. They need to be experienced.
            </p>
            <p>
              At Motoland Adventure, we take curious riders beyond the familiar
              — across high mountain passes, through ancient villages and into
              the wide-open landscapes of Ladakh. Thoughtfully planned, locally
              rooted and made for the joy of the journey.
            </p>
            <Link href="/about" className="under-link">
              THE MOTOLAND ADVENTURE WAY <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="stat-strip">
          <div>
            <strong>LEH</strong>
            <span>LOCALLY BASED</span>
          </div>
          <div>
            <strong>450</strong>
            <span>HIMALAYAN MOTORCYCLES</span>
          </div>
          <div>
            <strong>GROUP</strong>
            <span>AND PRIVATE TOURS</span>
          </div>
          <div>
            <strong>2027</strong>
            <span>THE NEXT EXPEDITION SEASON</span>
          </div>
        </div>
      </section>
      <section className="tour-section section-pad">
        <div className="section-heading">
          <div>
            <div className="section-kicker">CHOOSE YOUR JOURNEY</div>
            <h2>THE HIMALAYAN EXPEDITIONS</h2>
          </div>
          {/* <Link href="/tours" className="under-link">
            VIEW ALL TOURS <ArrowUpRight size={15} />
          </Link> */}
        </div>
        {/* <div className="tour-grid">
          {tours.map((t) => (
            <article className="tour-card" key={t.num}>
              <Link href="/tours" className="tour-image">
                <Image
                  src={t.image}
                  alt="Himalayan mountain landscape"
                  fill
                  sizes="(max-width: 800px) 100vw, 33vw"
                />
                <span className="tour-number">{t.num}</span>
                <span className="tour-tag">{t.tag}</span>
              </Link>
              <div className="tour-info">
                <div className="tour-meta">
                  <span>{t.days}</span>
                  <span>{t.route}</span>
                </div>
                <h3>{t.name}</h3>
                <p>{t.desc}</p>
                <Link href="/contact" className="card-link">
                  ENQUIRE ABOUT THIS RIDE <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div> */}
        <div className="tour-grid">
          {tours.map((t) => (
            <article className="tour-card" key={t.num}>
              <Link href={t.href} className="tour-image">
                <Image
                  src={t.image}
                  alt={`${t.name} motorcycle expedition in Ladakh`}
                  fill
                  sizes="(max-width: 800px) 100vw, 33vw"
                />
                <span className="tour-number">{t.num}</span>
                <span className="tour-tag">{t.tag}</span>
              </Link>

              <div className="tour-info">
                <div className="tour-meta">
                  <span>{t.days}</span>
                  <span>{t.route}</span>
                </div>

                <h3>
                  <Link href={t.href}>{t.name}</Link>
                </h3>

                <p>{t.desc}</p>

                <Link href={t.href} className="card-link">
                  EXPLORE THIS EXPEDITION <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="manifesto">
        <div className="manifesto-bg" />
        <div className="manifesto-content">
          <div className="section-kicker light">WHY RIDE WITH US</div>
          <h2>
            TAKE THE LONG WAY.
            <br />
            <em>IT’S WORTH IT.</em>
          </h2>
          <p>
            Unhurried days. Meaningful detours. A team that knows these
            mountains. We believe the best part of a motorcycle expedition isn’t
            just reaching the destination — it’s everything that happens along
            the way.
          </p>
          <Link href="/about" className="button button-outline">
            THE MOTOLAND APPROACH <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <section className="features section-pad">
        <div className="section-kicker">THE DETAILS MATTER</div>
        <div className="feature-grid">
          <div className="feature">
            <Compass />
            <h3>LOCAL KNOW-HOW</h3>
            <p>
              Leh-based planning and on-the-ground knowledge help shape a more
              considered journey.
            </p>
          </div>
          <div className="feature">
            <Route />
            <h3>ROUTES WITH PURPOSE</h3>
            <p>
              Multi-day rides designed around the landscape, the season and the
              experience — not a checklist.
            </p>
          </div>
          <div className="feature">
            <ShieldCheck />
            <h3>SAFETY-MINDED</h3>
            <p>
              Clear riding expectations, sensible pacing and practical
              preparation are part of every plan.
            </p>
          </div>
          <div className="feature">
            <Mountain />
            <h3>SMALL-GROUP FEEL</h3>
            <p>
              More room to connect with the road, the people and the places
              along the way.
            </p>
          </div>
        </div>
      </section>

      {/* 05 — OFFICIAL RECOGNITION & MEMBERSHIPS */}

      <section className="recognition-section" id="recognition">
        <div className="recognition-container">
          <div className="recognition-heading">
            <span className="recognition-eyebrow">TRUST & CREDIBILITY</span>

            <h2>
              Recognised. Connected. <span>Local.</span>
            </h2>

            <p>
              Proudly rooted in Ladakh, connected with the local tourism
              industry and committed to responsible Himalayan adventures.
            </p>
          </div>

          <div className="recognition-grid">
            {/* LADAKH TOURISM */}

            <div className="recognition-card">
              <div className="recognition-logo">
                <img
                  src="/images/trust/ladakh-tourism.png"
                  alt="Ladakh Tourism logo"
                />
              </div>

              <div className="recognition-info">
                <span className="recognition-label">OFFICIAL REGISTRATION</span>

                <h3>Registered with Ladakh Tourism</h3>

                <p>Department of Tourism, Union Territory of Ladakh.</p>
              </div>
            </div>

            {/* ALTOA */}

            <div className="recognition-card">
              <div className="recognition-logo">
                <img
                  src="/images/trust/altoa.png"
                  alt="ALTOA association logo"
                />
              </div>

              <div className="recognition-info">
                <span className="recognition-label">INDUSTRY ASSOCIATION</span>

                <h3>Member of ALTOA</h3>

                <p>All Ladakh Tour Operators Association.</p>
              </div>
            </div>

            {/* LBCL */}

            <div className="recognition-card">
              <div className="recognition-logo">
                <img
                  src="/images/trust/lbrcl.png"
                  alt="LBCL cooperative logo"
                />
              </div>

              <div className="recognition-info">
                <span className="recognition-label">
                  CO-OPERATIVE MEMBERSHIP
                </span>

                <h3>Member of LBCL</h3>

                <p>Ladakh Bike Rental Co-operative Limited.</p>
              </div>
            </div>
          </div>

          <div className="recognition-footer">
            <span className="recognition-line"></span>

            <p>PROUDLY ROOTED IN LEH, LADAKH, INDIA</p>

            <span className="recognition-line"></span>
          </div>
        </div>
      </section>
    </main>
  );
}
