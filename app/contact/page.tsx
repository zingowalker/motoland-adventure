"use client";
import type { Metadata } from "next";
import { useEffect, useState } from "react";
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
    message: "",
  });
  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("tour");
    if (selected) setForm((current) => ({ ...current, tour: selected }));
  }, []);
  const update = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCountry: ${form.country}\nTravel dates: ${form.dates}\nRiders: ${form.riders}\nTour: ${form.tour}\n\nMessage:\n${form.message}`;
    window.location.href = `mailto:motolandadventure@gmail.com?subject=${encodeURIComponent("2027 Ladakh motorcycle tour enquiry")}&body=${encodeURIComponent(body)}`;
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
              <a href="mailto:motolandadventure.com">
                motolandadventure@gmail.com
              </a>
            </div>
          </div>
          <div className="contact-detail">
            <MessageCircle />
            <div>
              <b>WHATSAPP</b>
              <span>+91 8527070823</span>
            </div>
          </div>
          {/* <p className="small-note">
            We’re preparing our 2027 season. Tour dates, availability and final
            pricing are confirmed individually.
          </p> */}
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
              <select name="riders" value={form.riders} onChange={update}>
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
              <select name="tour" value={form.tour} onChange={update}>
                <option value="">Not sure yet</option>
                <option>Epic 7-Day Ladakh Motorcycle Tour</option>
                <option>Ladakh Motorcycle Tour: 11-Day Guided Himalayan Bike Expedition</option>
                <option>Manali Leh Srinagar Bike Tour</option>
                <option>Custom itinerary</option>
              </select>
            </label>
          </div>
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
              <CheckCircle2 size={16} /> Your email app should open with the
              enquiry. Please send it to complete your request.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}
