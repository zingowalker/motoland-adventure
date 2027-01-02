import Link from "next/link";
import Image from "next/image";
import { tourCards } from "./data/tours/catalog";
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
  title: "Ladakh Motorcycle Tours 2027",

  description:
    "Explore guided motorcycle tours across Ladakh, Zanskar, Manali and the Indian Himalayas with Motoland Adventure. Find your next Royal Enfield motorcycle expedition.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Ladakh Motorcycle Tours 2027 | Motoland Adventure",
    description:
      "Discover our collection of guided motorcycle expeditions across the Indian Himalayas.",
    url: "/",
    images: [
      {
        url: "/images/seo/ladakh-motorcycle-tours-og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },
};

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
        </div>
        <div className="tour-grid">
          {tourCards.slice(0, 3).map((t) => (
            <article className="tour-card" key={t.slug}>
              <Link href={t.href} className="tour-image">
                <Image
                  src={t.image}
                  alt={t.imageAlt}
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 850px) 50vw, 33vw"
                />

                <span className="tour-tag">{t.tag}</span>
              </Link>

              <div className="tour-info">
                <div className="tour-meta">
                  <span>{t.days} DAYS</span>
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
        <div className="view-all-tours-wrap">
          <Link href="/tours" className="view-all-tours-btn">
            View All Motorcycle Tours <ArrowUpRight size={19} />
          </Link>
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
      {/* TREKKING & HIKING PARTNER */}

<section
  className="adventure-partner"
  id="adventure-partner"
>
  <div className="adventure-partner-container">

    {/* Partner Image */}
    <div className="adventure-partner-image" />

    {/* Partner Content */}
    <div className="adventure-partner-content">

      <span className="adventure-partner-eyebrow">
        OUR TREKKING & HIKING PARTNER
      </span>

      <h2>
        Beyond <em>Two Wheels.</em>
      </h2>

      <h3>Eco India Journeys</h3>

      <p>
        Explore the Himalayas on foot with our trekking
        and hiking partner, Eco India Journeys.
        Discover remote trails, mountain villages
        and a different perspective of the landscapes
        we ride through.
      </p>

      <a
        href="https://ecoindiajourneys.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="adventure-partner-button"
      >
        EXPLORE TREKKING & HIKING
        <ArrowUpRight size={18} />
      </a>

    </div>
  </div>
</section>
    </main>
    
  );
}
