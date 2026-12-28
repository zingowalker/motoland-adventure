"use client";

import { useState } from "react";



type ItineraryDay = {
  day: string;
  title: string;
  route: string;
  distance: string;
  description: string;
  activities: string[];
};

type ItineraryExplorerProps = {
  itinerary: ItineraryDay[];
};

export default function ItineraryExplorer({
  itinerary,
}: ItineraryExplorerProps) {
  const [activeDay, setActiveDay] = useState(0);

  const selectedDay = itinerary[activeDay];

  if (!selectedDay) return null;

  const goToPreviousDay = () => {
    setActiveDay((current) => Math.max(0, current - 1));
  };

  const goToNextDay = () => {
    setActiveDay((current) =>
      Math.min(itinerary.length - 1, current + 1)
    );
  };

  return (
    <div className="itinerary-explorer">
      {/* DAY SELECTOR */}

      <div
        className="itinerary-day-tabs"
        role="tablist"
        aria-label="Select a tour day"
      >
        {itinerary.map((item, index) => (
          <button
            key={item.day}
            type="button"
            role="tab"
            id={`itinerary-tab-${item.day}`}
            aria-selected={activeDay === index}
            aria-controls="itinerary-day-panel"
            className={`itinerary-tab ${
              activeDay === index ? "is-active" : ""
            }`}
            onClick={() => setActiveDay(index)}
          >
            <span className="itinerary-tab-label">DAY</span>
            <strong>{item.day}</strong>
          </button>
        ))}
      </div>

      {/* SELECTED DAY */}

      <article
        className="itinerary-detail-panel"
        id="itinerary-day-panel"
        role="tabpanel"
        aria-labelledby={`itinerary-tab-${selectedDay.day}`}
        key={selectedDay.day}
      >
        <div className="itinerary-detail-topline">
          <span className="itinerary-detail-kicker">
            THE JOURNEY / DAY {selectedDay.day}
          </span>

          <span className="itinerary-day-count">
            {String(activeDay + 1).padStart(2, "0")}
            <span> / </span>
            {String(itinerary.length).padStart(2, "0")}
          </span>
        </div>

        <h3 className="itinerary-detail-title">
          {selectedDay.title}
        </h3>

        {/* ROUTE INFORMATION */}

        <div className="itinerary-detail-meta">
          <div className="itinerary-meta-item">
            <span className="itinerary-meta-label">ROUTE</span>
            <p>{selectedDay.route}</p>
          </div>

          <div className="itinerary-meta-item itinerary-meta-distance">
            <span className="itinerary-meta-label">DISTANCE</span>
            <p>{selectedDay.distance}</p>
          </div>
        </div>

        {/* DESCRIPTION */}

        <div className="itinerary-detail-description">
          <p>{selectedDay.description}</p>
        </div>

        {/* DAY HIGHLIGHTS */}

        <div className="itinerary-activities">
          <span className="itinerary-meta-label">
            THE DAY'S HIGHLIGHTS
          </span>

          <ul>
            {selectedDay.activities.map((activity, index) => (
              <li key={`${selectedDay.day}-${index}`}>
                <span
                  className="itinerary-activity-mark"
                  aria-hidden="true"
                >
                  +
                </span>

                <span>{activity}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* PREVIOUS / NEXT */}

        <div className="itinerary-panel-navigation">
          <button
            type="button"
            className="itinerary-nav-button"
            onClick={goToPreviousDay}
            disabled={activeDay === 0}
          >
            <span aria-hidden="true">←</span>
            Previous day
          </button>

          <button
            type="button"
            className="itinerary-nav-button itinerary-nav-next"
            onClick={goToNextDay}
            disabled={activeDay === itinerary.length - 1}
          >
            Next day
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>

      <p className="itinerary-explorer-note">
        Itinerary and riding distances may vary depending on road,
        weather and local conditions.
      </p>
    </div>
  );
}