import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getDestinationTours, type Destination } from "../../data/tours/destinations";

export default function DestinationCard({ destination }: { destination: Destination }) {
  const count = getDestinationTours(destination).length;
  return (
    <article className={`ma-dest-card${destination.image ? "" : " ma-dest-card-no-image"}`}>
      <Link className="ma-dest-card-link" href={`/destinations/${destination.slug}`}>
        {destination.image ? (
          <div className="ma-dest-card-image">
            <Image src={destination.image.src} alt={destination.image.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 990px) 50vw, 33vw" />
          </div>
        ) : null}
        <div className="ma-dest-card-body">
          <p className="ma-dest-kicker">{count ? `${count} published ${count === 1 ? "tour" : "tours"}` : "Enquire about this region"}</p>
          <h3>{destination.name}</h3>
          <p>{destination.description}</p>
          <span className="ma-dest-card-action">Explore destination <ArrowUpRight size={19} aria-hidden="true" /></span>
        </div>
      </Link>
    </article>
  );
}
