import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Heart, Map, Users } from "lucide-react";


export const metadata: Metadata = {
  title: "About Motoland Adventure",
  description:
    "Meet Motoland Adventure, a Leh-based motorcycle tour company creating thoughtful guided expeditions across Ladakh.",
};
export default function About() {
  return (
    <main>
      <section className="page-hero about-hero">
        <div className="page-hero-bg" />
        <div className="page-hero-content">
          <div className="eyebrow light">
            <span /> A LOCAL PERSPECTIVE. A WIDE-OPEN ROAD.
          </div>
          <h1>
            ROOTED HERE.
            <br />
            <em>MADE TO ROAM.</em>
          </h1>
          <p>
            We’re here for the roads, the people and the stories in between.
          </p>
        </div>
      </section>
      <section className="about-story section-pad">
        <div className="section-kicker">OUR STORY</div>
        <div className="about-grid">
          <h2>
            A DIFFERENT
            <br />
            WAY TO <em>DISCOVER</em>
            <br />
            LADAKH.
          </h2>
          <div>
            <p className="lead">
              Motoland Adventure was created around a simple belief: the best
              way to experience the Himalayas is to be part of the journey.
            </p>
            <p>
              Based in Leh, we’re building a motorcycle expedition company for
              travellers who want more than a quick photo stop. We want to help
              riders experience Ladakh with curiosity, respect and a genuine
              sense of adventure.
            </p>
            <p>
              As a new operator preparing for the 2027 season, we’re focused on
              doing the fundamentals well: thoughtful route planning, honest
              communication, responsible travel and personal attention from the
              first enquiry to the final kilometre.
            </p>
            <Link href="/contact" className="under-link">
              START A CONVERSATION <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
      <section className="about-values">
        <div className="value-image">
          <Image
            src="/images/Houses-in-Padum-village-mountain-Zanskar-valley.png"
            alt="Snow-covered Himalayan peaks"
            fill
            sizes="50vw"
          />
        </div>
        <div className="value-copy">
          <div className="section-kicker light">WHAT WE BELIEVE</div>
          <h2>
            GOOD RIDES
            <br />
            BEGIN WITH
            <br />
            <em>GOOD INTENTIONS.</em>
          </h2>
          <div className="value-item">
            <Map />
            <div>
              <b>RESPECT THE PLACE</b>
              <p>
                Travel thoughtfully, respect local communities and leave the
                mountains as we found them.
              </p>
            </div>
          </div>
          <div className="value-item">
            <Users />
            <div>
              <b>PEOPLE MAKE THE JOURNEY</b>
              <p>
                Small-group experiences create space for connection, flexibility
                and shared stories.
              </p>
            </div>
          </div>
          <div className="value-item">
            <Heart />
            <div>
              <b>CARE IS PART OF THE ADVENTURE</b>
              <p>
                Clear preparation, responsible decisions and rider wellbeing
                come before ticking off a route.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div>
          <div className="section-kicker light">LET’S MAKE A PLAN</div>
          <h2>
            THE MOUNTAINS
            <br />
            <em>ARE CALLING.</em>
          </h2>
        </div>
        <Link href="/contact" className="button button-orange">
          TALK TO OUR TEAM <ArrowUpRight size={16} />
        </Link>
      </section>
    </main>
  );
}
