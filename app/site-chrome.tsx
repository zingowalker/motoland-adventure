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
        <Link href="/" className="brand" aria-label="Motoland Adventure home">
          <span className="brand-mark">
             <Image src="/images/brand/motoland-horizontal-for-dark-bg.png" alt="Motoland Adventure" width={300} height={50} />
          </span>
        </Link>
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links nav-open" : "nav-links"}>
          <Link href="/tours" onClick={() => setOpen(false)}>
            EXPEDITIONS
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
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="brand footer-brand">
            {/* <span className="brand-mark">
              M<span>·</span>
            </span> */}
            <span className="brand-name">
              <Image src="/images/brand/motoland-horizontal-for-dark-bg.png" alt="Motoland Adventure" width={300} height={50} />
            </span>
          </Link>
          <p>
            Come as you are and find your way into the Himalayas.
            <br />
            Ride the roof of the world.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <small>EXPLORE</small>
            <Link href="/tours">All expeditions</Link>
            <Link href="/about">Our story</Link>
            <Link href="/contact">Get in touch</Link>
          </div>
          <div>
            <small>BASED IN</small>
            <span>Leh, Ladakh, Saboo Village Road, 194101</span>
            <span>Indian Himalayas</span>
            <a href="mailto:hello@motolandadventure.com">
              motolandadventure@gmail.com
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Motoland Adventure</span>
        <span>BORN IN LEH. BUILT FOR THE RIDE.</span>
      </div>
    </footer>
  );
}
