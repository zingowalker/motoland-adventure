"use client";

import dynamic from "next/dynamic";
import type { TourMapData } from "../../data/tours/types";

const TourRouteMap = dynamic(() => import("./TourRouteMap"), {
  ssr: false,
  loading: () => <div className="route-map-loading">Loading route map...</div>,
});

export default function TourMapLoader(props: TourMapData) {
  if (props.stops.length < 2) return null;
  return <TourRouteMap {...props} />;
}
