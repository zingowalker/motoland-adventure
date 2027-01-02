import { ArrowUpRight } from "lucide-react";

export default function DestinationPartner() {
  return (
    <aside className="ma-dest-partner" aria-labelledby="destination-partner-heading">
      <div className="ma-dest-wrap ma-dest-partner-inner">
        <div>
          <p className="ma-dest-kicker">Our trekking &amp; hiking partner</p>
          <h2 id="destination-partner-heading">Explore the Himalayas on foot.</h2>
          <p>For quieter journeys beyond the road, discover trekking and hiking experiences with our partner, Eco India Journeys.</p>
        </div>
        <a className="ma-dest-button ma-dest-button-light" href="https://ecoindiajourneys.com/" target="_blank" rel="noopener noreferrer">
          Visit Eco India Journeys <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
