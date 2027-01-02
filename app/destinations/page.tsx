import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import DestinationCard from "../components/destinations/DestinationCard";
import DestinationPartner from "../components/destinations/DestinationPartner";
import {
  destinationHero,
  destinationSocialImage,
  destinations,
} from "../data/tours/destinations";
import "./destinations.css";

const title = "Himalayan Motorcycle Tour Destinations";
const description = "Discover motorcycle tour destinations across Ladakh, Nubra Valley, Pangong Lake, Zanskar, Changthang, Himachal Pradesh and Kashmir with Motoland Adventure.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/destinations" },
  openGraph: { title: `${title} | Motoland Adventure`, description, url: "/destinations", siteName: "Motoland Adventure", type: "website", images: [destinationSocialImage] },
  twitter: { card: "summary_large_image", title, description, images: [destinationSocialImage.url] },
};

export default function DestinationsPage() {
  return (
    <main className="ma-dest">
      <section className="ma-dest-hero">
        <Image className="ma-dest-hero-image" src={destinationHero.src} alt={destinationHero.alt} fill priority sizes="100vw" />
        <div className="ma-dest-hero-shade" />
        <div className="ma-dest-wrap ma-dest-hero-content">
          <p className="ma-dest-kicker">Motorcycle journeys · Indian Himalayas</p>
          <h1>Explore the <em>Himalayas.</em></h1>
          <p>From Ladakh's high passes to remote mountain valleys, discover where your next ride could take you.</p>
          <a className="ma-dest-button" href="#regions">Explore destinations <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </section>
      <div className="ma-dest-wrap">
        <nav aria-label="Breadcrumb" className="ma-dest-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Destinations</span></nav>
      </div>
      <section className="ma-dest-section ma-dest-intro">
        <div className="ma-dest-wrap ma-dest-intro-grid">
          <h2>Choose your road into the mountains.</h2>
          <div>
            <p>Every region of the Indian Himalayas has a character of its own. Ladakh's open plateau, Zanskar's isolated valleys and the winding highways linking Manali and Srinagar offer different perspectives on mountain riding.</p>
            <p>Based in Leh, Motoland Adventure brings together local knowledge and guided motorcycle journeys. Choose a destination to explore its landscapes and find published itineraries that visit the region.</p>
            <Link className="ma-dest-inline" href="/about">Meet our team <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <section className="ma-dest-section ma-dest-regions" id="regions" aria-labelledby="regions-heading">
        <div className="ma-dest-wrap">
          <div className="ma-dest-section-heading"><h2 id="regions-heading">Motorcycle destinations</h2><p>Discover the region, then choose the expedition that suits your riding plans.</p></div>
          <div className="ma-dest-grid">{destinations.map((destination) => <DestinationCard destination={destination} key={destination.slug} />)}</div>
        </div>
      </section>
      <section className="ma-dest-section">
        <div className="ma-dest-wrap ma-dest-intro-grid">
          <h2>Plan your Himalayan motorcycle journey.</h2>
          <div><p>Mountain weather, road openings, acclimatisation and permits all influence the right itinerary. Tell us about your riding experience and the regions you want to explore, and we can discuss suitable options.</p><Link href="/contact" className="ma-dest-button">Plan your ride <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <DestinationPartner />
    </main>
  );
}
