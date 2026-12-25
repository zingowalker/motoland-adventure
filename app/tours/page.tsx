import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
export const metadata: Metadata = {
  title: "Ladakh Motorcycle Tours & Expeditions",
  description:
    "Explore multi-day guided motorcycle tours in Ladakh, including Nubra Valley, Pangong Lake, Tso Moriri and Zanskar.",
};
const items = [
  {
    n: "01",
    title: "Epic 7-Day Ladakh Motorcycle Tour: Guided Himalayan Expedition",
    duration: "7 DAYS / 6 NIGHTS",
    route: "Leh → Nubra Valley → Pangong Lake → Leh",
    Km: "Approx. 815km",
    img: "/images/marshal.png",
    alt: "Guided 7-day Ladakh motorcycle tour through dramatic Himalayan mountain landscapes",
    body: "Epic 7-day guided Ladakh motorcycle tour: ride high Himalayan passes, scenic valleys and remote villages with expert guides and full support.",
  },
  {
    n: "02",
    title: "Ladakh Motorcycle Tour: 11-Day Guided Himalayan Bike Expedition",
    duration: "11 DAYS / 10 NIGHTS",
    route: "Leh → Zanskar → Keylong → Tso Moriri → Hanle → Umling La → Leh",
    KM: "Approx 1,040km",
    img: "/images/group2biketour.png",
    alt: "11-day guided motorcycle expedition across Ladakh's high mountain passes and valleys",
    body: "Join our guided Ladakh bike tour: ride the world's highest motorable passes, Pangong Lake and off-road trails with expert guides and full support.",
  },
  {
    n: "03",
    title: "Manali Leh Srinagar Bike Tour",
    duration: "12 DAYS / 11 NIGHTS",
    route: "Manali → Keylong → Sarchu → Leh → Nubra Valley → Pangong Lake → Kargil → Srinagar",
    KM: "Arrprox 1,300km",
    img: "/images/khardonglatopbiketour.png",
    alt: "Royal Enfield motorcycle adventure Manali to Leh to Srinagar through the Himalayas with expert guides and full support",
    body: "Embark on a 12-day guided Manali-Leh-Srinagar motorcycle tour: ride through the Himalayas, crossing high passes, scenic valleys and remote villages with expert guides and full support.",
  },
  
];
export default function Tours() {
  return (
    <main>
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="page-hero-content">
          <div className="eyebrow light">
            <span /> GUIDED MOTORCYCLE EXPEDITIONS · 2027
          </div>
          <h1>
            FIND YOUR
            <br />
            <em>EXPEDITION.</em>
          </h1>
          <p>Choose Your Road to the Roof of the World</p>
          <p>From Khardung La to Nubra Valley and Pangong Lake, every Ladakh bike tour is led by local riders who know these roads.</p>
        </div>
      </section>
      <section className="section-pad tour-list-section">
        <div className="section-kicker">
          OUR SIGNATURE ROUTES — MADE TO BE EXPERIENCED
        </div>
        {items.map((t, i) => (
          <article className="tour-row" key={t.n}>
            <div className="tour-row-image">
              <Image
                src={t.img}
                alt={t.alt}
                fill
                sizes="(max-width: 800px) 100vw, 48vw"
              />
            </div>
            <div className="tour-row-copy">
              <div className="tour-meta">
                <span>
                  {t.n} / {t.duration}
                </span>
              </div>
              <h2>{t.title}</h2>
              <div className="route-line">
                <MapPin size={15} />
                {t.route}
              </div>
              <p>{t.body}</p>
              <Link
                href={`/contact?tour=${encodeURIComponent(t.title)}`}
                className="under-link"
              >
                ASK ABOUT THIS EXPEDITION <ArrowUpRight size={15} />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="notice-panel">
        <h2>YOUR RIDE, YOUR PACE.</h2>
        <p>
          These are starting points, not rigid packages. We’ll confirm route
          feasibility, accommodation, inclusions, motorcycle availability and
          pricing for your dates before taking a booking.
        </p>
        <Link href="/contact" className="button button-orange">
          BUILD YOUR TRIP <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
