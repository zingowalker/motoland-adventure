
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  CircleMarker,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import type { TourMapData } from "../../data/tours/types";

function FitMap({ bounds }: { bounds: L.LatLngBounds }) {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(bounds, {
      padding: [35, 35],
    });
  }, [map, bounds]);

  return null;
}

export default function TourRouteMap({
  stops,
  description,
  duration,
  startFinish,
  motorcycle,
}: TourMapData) {
  const mapBounds = useMemo(() => L.latLngBounds(
    stops.map((stop) => stop.position)
  ), [stops]);
  const [route, setRoute] = useState<[number, number][]>([]);
  const [loading, setLoading] = useState(true);
  const [routeError, setRouteError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setRoute([]);
    setLoading(true);
    setRouteError(false);

    const getRoute = async () => {
      try {
        const coordinates = stops
          .map(
            (stop) =>
              `${stop.position[1]},${stop.position[0]}`
          )
          .join(";");

        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Route service unavailable");
        }

        const data = await response.json();

        if (
          data.code !== "Ok" ||
          !data.routes?.[0]?.geometry?.coordinates
        ) {
          throw new Error("No route found");
        }

        const routePoints: [number, number][] =
          data.routes[0].geometry.coordinates.map(
            ([longitude, latitude]: [number, number]) => [
              latitude,
              longitude,
            ]
          );

        if (!controller.signal.aborted) setRoute(routePoints);
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error("Ladakh route error:", error);
        setRouteError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    getRoute();
    return () => controller.abort();
  }, [stops]);

  return (
    <section className="route-map-section">
      <div className="route-map-heading">
        <div>
          <span className="tour-kicker">
            THE ROUTE
          </span>

          <h2>Explore the route.</h2>

          <p>{description}</p>
        </div>

        <div className="route-map-meta">
          <span>{duration}</span>
          <span>{startFinish}</span>
          <span>{motorcycle}</span>
        </div>
      </div>

      <div className="route-map-container">
        <MapContainer
          bounds={mapBounds}
          scrollWheelZoom={false}
          className="motoland-leaflet-map"
        >
          <FitMap bounds={mapBounds} />

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {route.length > 0 && (
            <Polyline
              positions={route}
              pathOptions={{
                color: "#b18b59",
                weight: 4,
                opacity: 0.95,
                lineCap: "round",
                lineJoin: "round",
              }}
            />
          )}

          {stops.map((stop, index) => {
            const isEndpoint = index === 0 || index === stops.length - 1;

            return (
              <CircleMarker
                key={`${stop.name}-${index}`}
                center={stop.position}
                radius={isEndpoint ? 6 : 4}
                pathOptions={{
                  color: "#ffffff",
                  weight: 2,
                  fillColor: "#c65b37",
                  fillOpacity: 1,
                }}
              >
                <Tooltip
                  permanent
                  direction="right"
                  offset={[8, 0]}
                  className="route-place-tooltip"
                >
                  {stop.name}
                </Tooltip>
              </CircleMarker>
            );
          })}
        </MapContainer>

        <div className="route-map-legend">
          <span className="route-legend-line" />
          <span>Motoland Adventure</span>
        </div>
      </div>

      <div className="route-map-bottom">
        <p>
          {loading
            ? "Loading expedition route..."
            : routeError
              ? "The route service is temporarily unavailable. Please try again later."
              : "Route shown for tour overview. Actual riding roads may vary."}
        </p>
      </div>
    </section>
  );
}
