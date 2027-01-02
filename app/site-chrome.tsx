"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link
          href="/"
          className="brand header-logo"
          aria-label="Motoland Adventure home"
        >
          <Image
            src="/images/brand/motoland-adventure-logo.png"
            alt="Motoland Adventure"
            width={300}
            height={100}
            className="site-logo-image"
            priority
          />
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          className={open ? "nav-links nav-open" : "nav-links"}
        >
          <Link href="/tours" onClick={() => setOpen(false)}>
            MOTORCYCLE TOURS
          </Link>
          <Link href="/about" onClick={() => setOpen(false)}>
            OUR STORY
          </Link>
          <Link href="/about-ladakh" onClick={() => setOpen(false)}>
            ABOUT LADAKH
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)}>
            CONTACT
          </Link>
          <Link
            className="nav-cta"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            PLAN YOUR RIDE <ArrowUpRight size={15} />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Company Information */}
          <div className="footer-column footer-about">
            <Link
              href="/"
              className="brand footer-logo"
              aria-label="Motoland Adventure home"
            >
              <Image
                src="/images/brand/motoland-adventure-logo.png"
                alt="Motoland Adventure"
                width={300}
                height={100}
                className="site-logo-image"
              />
            </Link>

            <p className="footer-description">
              Explore the Himalayas with Motoland Adventure. Experience
              unforgettable motorcycle journeys, breathtaking mountain roads and
              authentic Himalayan adventures.
            </p>

            <p className="footer-contact">
              <a href="mailto:info@motolandadventure.com">
                hello@motolandadventure.com motolandadventure@gmail.com
              </a>
            </p>

            <p className="footer-contact">
              <a href="tel:+919999999999">+91 8527070823</a>
            </p>
          </div>

          {/* Sitemap */}
          <div className="footer-column">
            <h4>EXPLORE</h4>

            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/tours">Motorcycle Tours</Link>
              </li>
              <li>
                <Link href="/destinations">Destinations</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Destinations */}
          <div className="footer-column">
            <h4>DESTINATIONS</h4>

            <ul>
              <li>
                <Link href="/destinations/ladakh">Ladakh</Link>
              </li>
              <li>
                <Link href="/destinations/nubra-valley">Nubra Valley</Link>
              </li>
              <li>
                <Link href="/destinations/pangong-lake">Pangong Lake</Link>
              </li>
              <li>
                <Link href="/destinations/zanskar">Zanskar Valley</Link>
              </li>
              <li>
                <Link href="/destinations/kashmir">Kashmir</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-column">
            <h4>GET IN TOUCH</h4>

            <p>
              Ready to experience the Himalayas? Let's plan your next adventure.
            </p>

            <Link href="/contact" className="footer-contact-link">
              ENQUIRE NOW
              <ArrowUpRight size={16} />
            </Link>
            {/* TREKKING & HIKING PARTNER */}

            <div className="footer-adventure-partner">
              <h4>TREKKING & HIKING PARTNER</h4>

              <a
                href="https://ecoindiajourneys.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Eco India Journeys
                <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="footer-socials">
              <a
                href="https://www.instagram.com/motolandadventureladakh/"
                target="_blank"
                rel="noreferrer"
              >
                INSTAGRAM
              </a>
              {/* <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                FACEBOOK
              </a> */}
            </div>
          </div>
        </div>

        {/* Footer Brand Statement */}
        <div className="footer-brand">
          <h2>ADVENTURE BEGINS WHERE THE ROAD ENDS.</h2>
          <p>EXPERIENCE THE HIMALAYAS WITH MOTOLAND ADVENTURE</p>
        </div>

        {/* Bottom Footer */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Motoland Adventure. All Rights
            Reserved.
          </p>

          <div className="footer-legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms & Conditions</Link>
          </div>

          <p className="footer-location">MADE FOR THE LOVE OF ADVENTURE</p>
        </div>
      </div>
    </footer>
  );
}
