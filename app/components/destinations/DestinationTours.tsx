import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDestinationTours, type Destination } from "../../data/tours/destinations";

export default function DestinationTours({ destination }: { destination: Destination }) {
  const tours = getDestinationTours(destination);
  return (
    <section className="ma-dest-section" id="motorcycle-tours" aria-labelledby="destination-tours-heading">
      <div className="ma-dest-wrap">
        <div className="ma-dest-section-heading">
          <h2 id="destination-tours-heading">Motorcycle expeditions in {destination.name}</h2>
          <p>Explore itineraries that travel through this region. Check the tour details and contact us to confirm departure availability.</p>
        </div>
        {tours.length ? (
          <div className="ma-dest-tour-grid">
            {tours.map((tour) => (
              <article className="ma-dest-tour-card" key={tour.slug}>
                <Link className="ma-dest-tour-link" href={`/tours/${tour.slug}`}>
                  <div className="ma-dest-tour-image">
                    <Image src={tour.heroImage} alt={tour.heroImageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 990px) 50vw, 33vw" />
                    <span className="ma-dest-tour-duration">{tour.duration}</span>
                  </div>
                  <div className="ma-dest-card-body">
                    <p className="ma-dest-kicker">{tour.motorcycleLabel} · {tour.startFinish}</p>
                    <h3>{tour.title}</h3>
                    <p>{tour.subtitle}</p>
                    <span className="ma-dest-card-action">View itinerary <ArrowUpRight size={19} aria-hidden="true" /></span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="ma-dest-empty">
            <h3>No published itineraries for this region yet</h3>
            <p>Contact our team about potential routes, riding conditions and future departures in {destination.name}.</p>
            <Link className="ma-dest-button" href="/contact">Discuss your trip <ArrowUpRight size={18} aria-hidden="true" /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
