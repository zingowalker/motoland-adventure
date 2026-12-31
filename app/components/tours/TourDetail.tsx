import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Tour } from "../../data/tours/types";
import ItineraryExplorer from "./ItineraryExplorer";
import TourMapLoader from "./TourMapLoader";
import "./tour.css";
import "./route-map.css";

export default function TourDetail({ tour }: { tour: Tour }) {
  const quotationHref = "/contact?" + new URLSearchParams({
    tour: tour.enquiryTitle,
    duration: tour.duration,
    motorcycle: tour.motorcycle,
    startingPoint: tour.startFinish,
    tourFormat: "Not decided",
    enquiry: "Request a quotation",
  }).toString();

  return (
    <main className="tour-page">
      {/* HERO */}
      <section className="tour-hero">
        <Image
          src={tour.heroImage}
          alt={tour.heroImageAlt}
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
              {tour.heroHeading[0]}
              <br />
              {tour.heroHeading[1]}
            </h1>

            <p>{tour.subtitle}</p>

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
            ["DURATION", tour.duration],
            ["MOTORCYCLE", tour.motorcycleLabel],
            ["START / FINISH", tour.startFinish],
            ["TOUR FORMAT", tour.tourFormat],
            ["EXPERIENCE", tour.experience],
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
              {tour.introHeading[0]}
              <br />
              {tour.introHeading[1]}
            </h2>
          </div>

          <div className="tour-intro-content">
            <p className="tour-intro-lead">{tour.introLead}</p>

            {tour.overview.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <Link href={quotationHref} className="tour-text-link">
              DISCUSS YOUR EXPEDITION <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ITINERARY */}
      <section className="tour-itinerary" id="itinerary">
        <div className="tour-container">
          <div className="tour-section-heading">
            <span className="tour-kicker">YOUR JOURNEY</span>
            <h2>{tour.itineraryTitle}</h2>
            <p>
              Explore your expedition day by day, from your arrival in Leh to
              your final departure.
            </p>
          </div>

          {tour.itinerary.length > 0 ? (
            <ItineraryExplorer key={tour.slug} itinerary={tour.itinerary} />
          ) : (
            <article className="itinerary-detail-panel">
              <p>Day-by-day itinerary and riding distances are being finalised. Contact us for the latest tour details.</p>
            </article>
          )}
        </div>
      </section>

      {tour.map.stops.length >= 2 ? (
        <TourMapLoader key={tour.slug} {...tour.map} />
      ) : (
        <section className="route-map-section">
          <div className="route-map-heading">
            <div>
              <span className="tour-kicker">THE ROUTE</span>
              <h2>Explore the route.</h2>
              <p>{tour.map.description}</p>
            </div>
            <div className="route-map-meta">
              <span>{tour.map.duration}</span>
              <span>{tour.map.startFinish}</span>
              <span>{tour.map.motorcycle}</span>
            </div>
          </div>
        </section>
      )}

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

          {tour.inclusions.length > 0 && tour.exclusions.length > 0 ? (
            <div className="tour-inclusion-grid">
              <div className="tour-inclusion-card">
                <div className="tour-inclusion-heading">
                  <span>01 / INCLUDED</span>
                  <h3>Included in your tour</h3>
                </div>

                <ul>
                  {tour.inclusions.map((item) => (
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
                  {tour.exclusions.map((item) => (
                    <li key={item}>
                      <span className="tour-cross">×</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <p>Please enquire for the confirmed inclusions, exclusions and support arrangements.</p>
          )}
        </div>
      </section>

      {/* RIDING SUPPORT */}
      {tour.support && (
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
              <p>{tour.support.description}</p>

              <ul>
                {tour.support.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {tour.faqs.length > 0 && (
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
              {tour.faqs.map((faq, index) => (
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
      )}

      {/* FINAL CTA */}
      <section
        className="tour-booking-cta"
        style={{ "--tour-cta-image": `url("${tour.heroImage}")` } as CSSProperties}
      >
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
            <Link href={quotationHref} className="tour-btn-primary">
              Request a tour quotation <span>↗</span>
            </Link>

            <a
              href="https://wa.me/918527070823"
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
