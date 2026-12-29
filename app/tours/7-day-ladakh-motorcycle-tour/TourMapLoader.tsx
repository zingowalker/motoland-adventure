
"use client";

import dynamic from "next/dynamic";
import "./TourRouteMap.tsx";

const TourRouteMap = dynamic(
  () => import("./TourRouteMap"),
  {
    ssr: false,
    loading: () => (
      <div className="route-map-loading">
        Loading route map...
      </div>
    ),
  }
);

export default function TourMapLoader() {
  return <TourRouteMap />;
}
