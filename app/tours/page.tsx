import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tourCards } from "../data/tours/catalog";
import ToursExplorer from "./ToursExplorer";
import "./tours.css";

export const metadata: Metadata = {
  title: "Ladakh & Himalayan Motorcycle Tours 2027",
  description:
    "Compare guided motorcycle tours in Ladakh and the Indian Himalayas, from Nubra Valley and Pangong Lake to Umling La and the Manali–Leh–Srinagar route.",
  alternates: { canonical: "/tours" },
  openGraph: {
    title: "Ladakh & Himalayan Motorcycle Tours 2027 | Motoland Adventure",
    description: "Explore Motoland Adventure's collection of Himalayan motorcycle expeditions.",
    url: "/tours",
    type: "website",
    images: [{ url: "/images/seo/ladakh-motorcycle-tours-og.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/seo/ladakh-motorcycle-tours-og.jpg"],
  },
};

export default function ToursPage() {
  return (
    <main className="ma-tours-page">
      <section className="ma-tours-hero">
        <div className="ma-tours-shell ma-tours-hero-inner">
          <nav aria-label="Breadcrumb" className="ma-tours-breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Motorcycle Tours</span>
          </nav>
          <h1>HIMALAYAN<br />MOTORCYCLE <em>TOURS.</em></h1>
          <p>Find your next guided motorcycle expedition, from Ladakh's classic mountain routes to the remote roads of the Indian Himalayas.</p>
          <a className="button button-orange" href="#expeditions">EXPLORE THE TOURS <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section id="expeditions" className="ma-tours-shell ma-tours-list">
        <div className="ma-tours-heading">
          <h2>Find your next ride.</h2>
          <p>Compare our expeditions by destination and duration.</p>
        </div>
        <ToursExplorer tours={tourCards} />
      </section>

      <section className="ma-tours-contact">
        <div className="ma-tours-shell ma-tours-contact-inner">
          <div>
            <h2>Not sure which ride to choose?</h2>
            <p>Talk to our Leh-based team about routes, riding experience and private expeditions.</p>
          </div>
          <Link href="/contact" className="button button-orange">PLAN YOUR RIDE <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
