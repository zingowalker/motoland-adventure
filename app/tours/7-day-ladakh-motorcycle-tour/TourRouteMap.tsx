
"use client";


import { useEffect, useState } from "react";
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
import "./route-map.css";

type Stop = {
  name: string;
  position: [number, number];
};

const stops: Stop[] = [
  { name: "Leh", position: [34.1526, 77.5771] },
  { name: "Magnetic Hill", position: [34.1639, 77.3753] },
  { name: "Sangam Point", position: [34.1045, 77.3444] },
  { name: "Khardung La", position: [34.2783, 77.6042] },
  { name: "Diskit", position: [34.5539, 77.5460] },
  { name: "Hunder", position: [34.5794, 77.4270] },
  { name: "Turtuk", position: [34.8480, 76.8320] },
  { name: "Agham", position: [34.3860, 77.9460] },
  { name: "Shyok", position: [34.3970, 78.0200] },
  { name: "Durbuk", position: [34.0500, 78.1800] },
  { name: "Pangong Lake", position: [33.7700, 78.6500] },
  { name: "Chang La", position: [34.0600, 78.2300] },
  { name: "Leh", position: [34.1526, 77.5771] },
];

const mapBounds = L.latLngBounds(
  stops.map((stop) => stop.position)
);

function FitMap() {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(mapBounds, {
      padding: [35, 35],
    });
  }, [map]);

  return null;
}

export default function TourRouteMap() {
  const [route, setRoute] = useState<[number, number][]>([]);
  const [loading, setLoading] = useState(true);
  const [routeError, setRouteError] = useState(false);

  useEffect(() => {
    const getRoute = async () => {
      try {
        const coordinates = stops
          .map(
            (stop) =>
              `${stop.position[1]},${stop.position[0]}`
          )
          .join(";");

        const response = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`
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

        setRoute(routePoints);
      } catch (error) {
        console.error("Ladakh route error:", error);
        setRouteError(true);
      } finally {
        setLoading(false);
      }
    };

    getRoute();
  }, []);

  return (
    <section className="route-map-section">
      <div className="route-map-heading">
        <div>
          <span className="tour-kicker">
            THE ROUTE
          </span>

          <h2>Explore the route.</h2>

          <p>
            From Leh crossing Khardung La to Nubra,
            across the Shyok Valley and towards Pangong Lake.
            Experience the best of Ladakh on two wheels.
          </p>
        </div>

        <div className="route-map-meta">
          <span>7 DAYS</span>
          <span>LEH TO LEH</span>
          <span>HIMALAYAN 450</span>
        </div>
      </div>

      <div className="route-map-container">
        <MapContainer
          bounds={mapBounds}
          scrollWheelZoom={false}
          className="motoland-leaflet-map"
        >
          <FitMap />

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
            const isLeh = index === 0 || index === stops.length - 1;

            return (
              <CircleMarker
                key={`${stop.name}-${index}`}
                center={stop.position}
                radius={isLeh ? 6 : 4}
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
