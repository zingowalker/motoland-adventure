
"use client";

import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    country: "",
    dates: "",
    riders: "",
    tour: "",
    tourFormat: "",
    duration: "",
    motorcycle: "",
    startingPoint: "",
    enquiryType: "",
    message: "",
  });

  // Automatically receive tour details from the tour page
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const selectedTour = params.get("tour");

    if (selectedTour) {
      setForm((current) => ({
        ...current,
        tour: selectedTour,
        tourFormat: params.get("tourFormat") || "",
        duration: params.get("duration") || "",
        motorcycle: params.get("motorcycle") || "",
        startingPoint: params.get("startingPoint") || "",
        enquiryType: params.get("enquiry") || "",
        message:
          "Hello Motoland Adventure,\n\nI would like to request a quotation for this motorcycle tour. Please share the available departure dates, pricing and booking information.\n\nThank you.",
      }));
    }
  }, []);

  const update = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const body = `
NEW MOTOLAND ADVENTURE ENQUIRY

Name: ${form.name}
Email: ${form.email}
Country: ${form.country}

TOUR DETAILS
Tour: ${form.tour}
Enquiry type: ${form.enquiryType}
Duration: ${form.duration}
Motorcycle: ${form.motorcycle}
Starting point: ${form.startingPoint}
Tour format: ${form.tourFormat}

TRAVEL DETAILS
Preferred travel dates: ${form.dates}
Number of riders: ${form.riders}

MESSAGE:
${form.message}

Sent via Motoland Adventure Website
    `;

    const subject = `Tour Enquiry - ${form.tour || "Motoland Adventure"}`;

    window.location.href =
      `mailto:motolandadventure@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
  };

  return (
    <main>
      <section className="page-hero contact-hero">
        <div className="page-hero-bg" />

        <div className="page-hero-content">
          <div className="eyebrow light">
            <span /> YOUR HIMALAYAN STORY STARTS WITH A HELLO
          </div>

          <h1>
            LET’S TALK
            <br />
            <em>ABOUT THE RIDE.</em>
          </h1>

          <p>
            Tell us what you’re dreaming of. We’ll help you shape the journey.
          </p>
        </div>
      </section>

      <section className="contact-section section-pad">
        <div className="contact-aside">
          <div className="section-kicker">MAKE THE FIRST MOVE</div>

          <h2>
            BIG IDEAS.
            <br />
            <em>OPEN ROADS.</em>
          </h2>

          <p>
            Planning a motorcycle trip to Ladakh in 2027? Share a few details
            and we’ll get back to you to discuss routes, dates and what’s
            possible.
          </p>

          <div className="contact-detail">
            <MapPin />
            <div>
              <b>FIND US</b>
              <span>Motoland Adventure, Saboo Village Road, 194101</span>
            </div>
          </div>

          <div className="contact-detail">
            <Mail />
            <div>
              <b>EMAIL</b>
              <a href="mailto:motolandadventure@gmail.com">
                motolandadventure@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-detail">
            <MessageCircle />
            <div>
              <b>WHATSAPP</b>
              <a
                href="https://wa.me/918527070823"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91 8527070823
              </a>
            </div>
          </div>
        </div>

        <form className="enquiry-form" onSubmit={submit}>
          <div className="form-heading">
            <span>01 — YOUR DETAILS</span>
            <span>ALL FIELDS HELP US PLAN BETTER</span>
          </div>

          <div className="form-grid">
            <label>
              Your name
              <input
                required
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Full name"
              />
            </label>

            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
              />
            </label>

            <label>
              Country
              <input
                name="country"
                value={form.country}
                onChange={update}
                placeholder="Where are you travelling from?"
              />
            </label>

            <label>
              Preferred travel dates
              <input
                name="dates"
                value={form.dates}
                onChange={update}
                placeholder="e.g. July 2027"
              />
            </label>

            <label>
              Number of riders
              <select
                name="riders"
                value={form.riders}
                onChange={update}
              >
                <option value="">Select group size</option>
                <option>1 rider</option>
                <option>2 riders</option>
                <option>3–5 riders</option>
                <option>6–8 riders</option>
                <option>9+ riders</option>
              </select>
            </label>

            <label>
              Interested expedition
              <select
                name="tour"
                value={form.tour}
                onChange={update}
              >
                <option value="">Not sure yet</option>
                <option value="Epic 7-Day Ladakh Motorcycle Tour">
                  Epic 7-Day Ladakh Motorcycle Tour
                </option>
                <option value="Ladakh Motorcycle Tour: 11-Day Guided Himalayan Bike Expedition">
                  Ladakh Motorcycle Tour: 11-Day Guided Himalayan Bike Expedition
                </option>
                <option value="Manali Leh Srinagar Bike Tour">
                  Manali Leh Srinagar Bike Tour
                </option>
                <option value="Manali Leh Srinagar Bike Tour">
                  8-day-umling-la-motorcycle-tour
                </option>
                <option value="Custom itinerary">Custom itinerary</option>
              </select>
            </label>

            <label>
              Preferred tour format
              <select
                name="tourFormat"
                value={form.tourFormat}
                onChange={update}
              >
                <option value="">Select tour format</option>
                <option value="Group tour">Group tour</option>
                <option value="Private tour">Private tour</option>
                <option value="Not decided">Not decided yet</option>
              </select>
            </label>

            {form.tour && (
              <>
                <label>
                  Tour duration
                  <input
                    name="duration"
                    value={form.duration}
                    readOnly
                  />
                </label>

                <label>
                  Motorcycle
                  <input
                    name="motorcycle"
                    value={form.motorcycle}
                    readOnly
                  />
                </label>

                <label>
                  Starting point
                  <input
                    name="startingPoint"
                    value={form.startingPoint}
                    readOnly
                  />
                </label>
              </>
            )}
          </div>

          {form.enquiryType && (
            <div className="form-heading">
              <span>02 — YOUR ENQUIRY</span>
              <span>{form.enquiryType.toUpperCase()}</span>
            </div>
          )}

          <label className="message-label">
            Tell us about your ideal ride
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              rows={5}
              placeholder="Your riding experience, what you'd love to see, questions..."
            />
          </label>

          <button className="button button-orange submit-button" type="submit">
            SEND YOUR ENQUIRY <ArrowUpRight size={16} />
          </button>

          <p className="form-disclaimer">
            This form opens your email app with your enquiry prepared. No
            payment or booking is taken on this website.
          </p>

          {sent && (
            <p className="sent-note">
              <CheckCircle2 size={16} />
              Your email app should open with the enquiry. Please send it
              to complete your request.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
