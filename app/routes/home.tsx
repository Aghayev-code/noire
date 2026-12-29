import { useRef } from "react";
import { Link } from "react-router";
import { Newsletter } from "../components/Newsletter";
import { Photo } from "../components/Photo";
import { Signatures } from "../components/Signatures";
import { Visit } from "../components/Visit";
import { pageMeta } from "../lib/meta";
import { useMotion } from "../lib/motion";

export const meta = () =>
  pageMeta("NOIRÉ Coffee House | Specialty coffee in Antwerp", "Thoughtfully sourced, carefully crafted specialty coffee in a quiet, considered room. Four signature drinks, one for each hour of the day.", "/");

const opening = "Coffee changes through the day, and so does the room it is drunk in. NOIRÉ is built around that: pale and quick at eight, slow and dark by evening.";

/** Pale at the first word and dark by the last, as the page is read. */
function Opening() {
  const ref = useRef<HTMLParagraphElement>(null);
  useMotion(ref, "(min-width: 1px)", (gsap, root) => {
    gsap.fromTo("span", { opacity: 0.52 }, { opacity: 1, ease: "none", stagger: 0.4, scrollTrigger: { trigger: root, start: "top 88%", end: "bottom 62%", scrub: true } });
  });
  return <p ref={ref} className="intro-text">{opening.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>;
}

/** The headline is written on the back wall, and a window of light crosses it with the page. */
function Room() {
  const ref = useRef<HTMLDivElement>(null);
  useMotion(ref, "(min-width: 1px)", (gsap, root) => {
    gsap.fromTo(".wall-light svg", { xPercent: -70 }, { xPercent: 190, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 0.6 } });
  });
  return (
    <div ref={ref} className="room">
      <div className="room-frame">
        <Photo name="noire-interior-architecture-afternoon-16x9" sizes="(max-width: 767px) 240vw, 100vw" />
        <div className="wall-light" aria-hidden="true">
          <svg viewBox="0 0 200 300"><path d="M10 40l80-22v80l-80 22zM104 14l80-22v80l-80 22zM10 134l80-22v80l-80 22zM104 108l80-22v80l-80 22z" /></svg>
        </div>
      </div>
      <h2 id="space-title" className="display">One dark counter in a tall, pale room</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo name="noire-hero-espresso-bar-morning-16x9" phone="noire-hero-espresso-bar-morning-2x3" sizes="max(100vw, 160vh)" priority />
        <div className="hero-copy">
          <p className="hero-line">A Different Kind of Coffee Ritual.</p>
          <div>
            <p>Thoughtfully sourced. Carefully crafted. Made to be experienced.</p>
            <Link to="/menu" viewTransition className="button">Discover Our Coffee</Link>
          </div>
        </div>
        <h1 className="hero-mark"><span>NOIRÉ</span></h1>
      </section>

      <section className="intro cream">
        <div className="wrap grid">
          <Opening />
          <div className="intro-side">
            <p>We roast in small batches, brew with patience and keep the room free of anything that does not help you taste what is in the cup.</p>
            <Link to="/our-story" viewTransition className="link">Read our story</Link>
          </div>
          <Photo name="noire-espresso-extraction-closeup-4x5" sizes="(max-width: 767px) 78vw, 42vw" className="intro-photo" />
        </div>
      </section>

      <section className="signature beige" aria-labelledby="signature-title">
        <div className="wrap signature-head">
          <h2 id="signature-title" className="display">Four drinks, four hours</h2>
        </div>
        <Signatures />
        <div className="signature-foot">
          <div className="wrap">
            <Link to="/menu" viewTransition className="link">See the whole menu</Link>
            <p>Prices are samples.</p>
          </div>
        </div>
      </section>

      <section className="space caramel" aria-labelledby="space-title">
        <Room />
        <div className="wrap grid">
          <p className="space-text">The counter is a single piece of stained oak and black stone. Everything happens on it, in full view. The walls are bare lime plaster, so that the only thing that moves across them is the light.</p>
        </div>
      </section>

      <section className="philosophy espresso" aria-labelledby="philosophy-title">
        <div className="wrap grid">
          <h2 id="philosophy-title" className="display">What happens before the first sip</h2>
          <Photo name="noire-cupping-table-3x2" sizes="(max-width: 767px) 100vw, 62vw" className="ph-table" reveal />
          <div className="ph-source">
            <h3>Sourcing</h3>
            <p>We buy few coffees and get to know them well. Each is chosen at the cupping table, tasted blind, and kept on the menu only while it is fresh.</p>
          </div>
          <Photo name="noire-coffee-beans-fresh-roast-3x2" sizes="(max-width: 767px) 100vw, 58vw" className="ph-beans" reveal />
          <div className="ph-roast">
            <h3>Roasting</h3>
            <p>Small batches, roasted until the coffee tastes of where it grew and no further. Then the beans rest for a week before we brew them.</p>
          </div>
          <div className="ph-cup">
            <Photo name="noire-cappuccino-latte-art-macro-1x1" sizes="(max-width: 767px) 125vw, 58vw" />
            <div className="ph-prepare">
              <h3>Preparation</h3>
              <p>Every dose is weighed and every shot is timed. The recipe changes with the weather, because the coffee does too.</p>
            </div>
          </div>
        </div>
      </section>

      <Visit id="visit-title" title="Visit us" ground="espresso" />

      <section className="newsletter black" aria-labelledby="newsletter-title">
        <Photo name="noire-packaging-brand-still-life-4x5" sizes="(max-width: 767px) 100vw, 45vw" />
        <div className="newsletter-text">
          <h2 id="newsletter-title" className="display">A letter when a new coffee arrives</h2>
          <p>About once a month. Nothing else.</p>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
