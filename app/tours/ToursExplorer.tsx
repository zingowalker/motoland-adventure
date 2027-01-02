"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Bike, Users, Route } from "lucide-react";
import type { TourCardData } from "../data/tours/catalog";

export default function ToursExplorer({ tours }: { tours: TourCardData[] }) {
  const [destination, setDestination] = useState("all");
  const [duration, setDuration] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  const destinations = Array.from(
  new Set(tours.flatMap((tour) => tour.regions))
).sort();
  const visible = tours.filter((tour) => {
    const matchesDestination = destination === "all" || tour.regions.includes(destination);
    const matchesDuration = duration === "all" ||
      (duration === "short" && tour.days <= 7) ||
      (duration === "medium" && tour.days >= 8 && tour.days <= 11) ||
      (duration === "long" && tour.days >= 12);
    const matchesQuery = [tour.name, tour.route, tour.desc, ...tour.regions]
      .join(" ").toLowerCase().includes(query.trim().toLowerCase());
    return matchesDestination && matchesDuration && matchesQuery;
  });
  if (sort === "shortest") visible.sort((a, b) => a.days - b.days);
  if (sort === "longest") visible.sort((a, b) => b.days - a.days);
  const reset = () => { setDestination("all"); setDuration("all"); setQuery(""); setSort("featured"); };

  return (
    <>
      <div className="ma-tours-filters" role="group" aria-label="Filter motorcycle tours">
        <label>Search tours
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. Pangong Lake" />
        </label>
        <label>Destination
          <select value={destination} onChange={(event) => setDestination(event.target.value)}>
            <option value="all">All destinations</option>
            {destinations.map((region) => <option key={region} value={region}>{region}</option>)}
          </select>
        </label>
        <label>Duration
          <select value={duration} onChange={(event) => setDuration(event.target.value)}>
            <option value="all">Any duration</option>
            <option value="short">Up to 7 days</option>
            <option value="medium">8–11 days</option>
            <option value="long">12 days or more</option>
          </select>
        </label>
        <button type="button" className="ma-tours-reset" onClick={reset}>Clear filters</button>
      </div>
      <div className="ma-tours-results">
        <p role="status" aria-live="polite">{visible.length} {visible.length === 1 ? "expedition" : "expeditions"} found</p>
        <label>Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="shortest">Shortest first</option>
            <option value="longest">Longest first</option>
          </select>
        </label>
      </div>
      <div className="ma-tours-cards">
        {visible.map((tour) => (
          <article className="ma-tour-list-card" key={tour.slug}>
            <Link href={tour.href} className="ma-tour-list-image" aria-label={`Explore ${tour.name}`}>
              <Image src={tour.image} alt={tour.imageAlt} fill sizes="(max-width: 760px) 100vw, (max-width: 1200px) 42vw, 500px" />
              <span>{tour.tag}</span>
            </Link>
            <div className="ma-tour-list-content">
              <div className="ma-tour-list-top">
                <span><MapPin size={15} aria-hidden="true" /> {tour.startFinish}</span>
                {tour.preview && <span className="ma-tour-preview">Itinerary preview</span>}
              </div>
              <h3><Link href={tour.href}>{tour.name}</Link></h3>
              <p className="ma-tour-list-route"><Route size={17} aria-hidden="true"/>{tour.route}</p>
              <p className="ma-tour-list-desc">{tour.desc}</p>
              <div className="ma-tour-specs">
                <div><CalendarDays aria-hidden="true"/><span><small>Duration</small><strong>{tour.days} days</strong></span></div>
                <div><Bike aria-hidden="true"/><span><small>Motorcycle</small><strong>{tour.motorcycle}</strong></span></div>
                <div><Users aria-hidden="true"/><span><small>Tour format</small><strong>{tour.format}</strong></span></div>
              </div>
              <Link href={tour.href} className="ma-tour-list-cta">Explore itinerary <ArrowUpRight size={18}/></Link>
            </div>
          </article>
        ))}
      </div>
      {visible.length === 0 && (
        <div className="ma-tours-empty">
          <h3>No tours match your filters.</h3>
          <p>Try another destination or duration.</p>
          <button type="button" className="ma-tour-list-cta" onClick={reset}>Show all tours</button>
        </div>
      )}
    </>
  );
}
