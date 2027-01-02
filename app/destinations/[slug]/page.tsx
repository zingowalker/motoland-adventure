import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { destinationSocialImage, destinations, getDestinationBySlug, getDestinationTours } from "../../data/tours/destinations";
import DestinationCard from "../../components/destinations/DestinationCard";
import DestinationTours from "../../components/destinations/DestinationTours";
import DestinationPartner from "../../components/destinations/DestinationPartner";
import "../destinations.css";

type PageProps = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) notFound();
  const title = destination.heading;
  const description = destination.seoDescription;
  const url = `/destinations/${destination.slug}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Motoland Adventure`, description, url, siteName: "Motoland Adventure", type: "website", images: [destinationSocialImage] },
    twitter: { card: "summary_large_image", title, description, images: [destinationSocialImage.url] },
    ...(!getDestinationTours(destination).length && { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } }),
  };
}

export default function DestinationPage({ params }: PageProps) {
  const destination = getDestinationBySlug(params.slug);
  if (!destination) notFound();
  const related = destinations.filter((region) => region.slug !== destination.slug && getDestinationTours(region).length).slice(0, 3);
  return (
    <main className="ma-dest">
      <section className={`ma-dest-hero ma-dest-hero-detail${destination.image ? "" : " ma-dest-hero-no-image"}`}>
        {destination.image && <Image className="ma-dest-hero-image" src={destination.image.src} alt={destination.image.alt} fill priority sizes="100vw" />}
        <div className="ma-dest-hero-shade" />
        <div className="ma-dest-wrap ma-dest-hero-content">
          <p className="ma-dest-kicker">Indian Himalayas</p>
          <h1>{destination.heading}</h1>
          <p>{destination.description}</p>
          <a className="ma-dest-button" href="#motorcycle-tours">Explore tour options <ArrowDown size={18} aria-hidden="true" /></a>
        </div>
      </section>
      <div className="ma-dest-wrap">
        <nav aria-label="Breadcrumb" className="ma-dest-breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/destinations">Destinations</Link><span aria-hidden="true">/</span><span aria-current="page">{destination.name}</span>
        </nav>
      </div>
      <section className="ma-dest-section ma-dest-intro">
        <div className="ma-dest-wrap ma-dest-intro-grid">
          <div><h2>Discover {destination.name} by motorcycle.</h2><p>{destination.introduction}</p></div>
          <div className="ma-dest-highlights"><h3>Route highlights</h3><ul>{destination.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><p>Highlights vary by itinerary and access conditions.</p></div>
        </div>
      </section>
      <DestinationTours destination={destination} />
      <section className="ma-dest-section">
        <div className="ma-dest-wrap ma-dest-intro-grid">
          <h2>Ride with local knowledge.</h2>
          <div><p>Our team in Leh can discuss route conditions, riding experience, acclimatisation and trip options before you commit to a journey.</p><Link className="ma-dest-button" href="/contact">Talk to Motoland Adventure <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        </div>
      </section>
      {!!related.length && <section className="ma-dest-section ma-dest-regions"><div className="ma-dest-wrap"><div className="ma-dest-section-heading"><h2>Explore more destinations</h2><Link href="/destinations" className="ma-dest-inline">All destinations <ArrowUpRight size={17} aria-hidden="true" /></Link></div><div className="ma-dest-grid">{related.map((region) => <DestinationCard key={region.slug} destination={region} />)}</div></div></section>}
      <DestinationPartner />
    </main>
  );
}
