import { Link } from "react-router";
import { Hours } from "../components/Hours";
import { Newsletter } from "../components/Newsletter";
import { Photo } from "../components/Photo";
import { euro, signatures } from "../data/menu";
import { site } from "../data/site";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta("NOIRÉ Coffee House | Specialty coffee in Antwerp", "Thoughtfully sourced, carefully crafted specialty coffee in a quiet, considered room. Four signature drinks, one for each hour of the day.", "/");

export default function Home() {
  return (
    <>
      <section className="hero">
        <Photo name="noire-hero-espresso-bar-morning-16x9" phone="noire-hero-espresso-bar-morning-2x3" sizes="max(100vw, 178vh)" priority />
        <div className="hero-copy">
          <p className="hero-line">A Different Kind of Coffee Ritual.</p>
          <div>
            <p>Thoughtfully sourced. Carefully crafted. Made to be experienced.</p>
            <Link to="/menu" viewTransition className="button">Discover Our Coffee</Link>
          </div>
        </div>
        <h1 className="hero-mark">NOIRÉ</h1>
      </section>

      <section className="intro cream">
        <div className="wrap grid">
          <p className="intro-text">Coffee changes through the day, and so does the room it is drunk in. NOIRÉ is built around that: pale and quick at eight, slow and dark by evening.</p>
          <div className="intro-side">
            <p>We roast in small batches, brew with patience and keep the room free of anything that does not help you taste what is in the cup.</p>
            <Link to="/our-story" viewTransition className="link">Read our story</Link>
          </div>
          <Photo name="noire-espresso-extraction-closeup-4x5" sizes="(max-width: 767px) 78vw, 34vw" className="intro-photo" />
        </div>
      </section>

      <section className="signature beige" aria-labelledby="signature-title">
        <div className="wrap grid">
          <h2 id="signature-title" className="display">Four drinks, four hours</h2>
        </div>
        <ul className="signature-strip" tabIndex={0} aria-label="Signature drinks">
          {signatures.map((s) => (
            <li key={s.name}>
              <Photo name={s.image} sizes="(max-width: 767px) 76vw, 25vw" />
              <div className="signature-text">
                <p className="signature-hour">{s.hour}</p>
                <h3>{s.name}</h3>
                <p>{s.note}</p>
                <p className="price">{euro(s.price)}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="wrap signature-foot">
          <Link to="/menu" viewTransition className="link">See the whole menu</Link>
          <p>Prices are samples.</p>
        </div>
      </section>

      <section className="space caramel" aria-labelledby="space-title">
        <div className="wrap grid">
          <h2 id="space-title" className="display">One dark counter in a tall, pale room</h2>
          <p className="space-text">The counter is a single piece of stained oak and black stone. Everything happens on it, in full view. The walls are bare lime plaster, so that the only thing that moves across them is the light.</p>
        </div>
        <Photo name="noire-interior-architecture-afternoon-16x9" sizes="100vw" />
      </section>

      <section className="philosophy espresso" aria-labelledby="philosophy-title">
        <div className="wrap grid">
          <h2 id="philosophy-title" className="display">What happens before the first sip</h2>
          <div className="ph-source">
            <h3>Sourcing</h3>
            <p>We buy few coffees and get to know them well. Each is chosen at the cupping table, tasted blind, and kept on the menu only while it is fresh.</p>
          </div>
          <Photo name="noire-coffee-beans-fresh-roast-3x2" sizes="(max-width: 767px) 100vw, 58vw" className="ph-beans" />
          <div className="ph-roast">
            <h3>Roasting</h3>
            <p>Small batches, roasted until the coffee tastes of where it grew and no further. Then the beans rest for a week before we brew them.</p>
          </div>
          <div className="ph-prepare">
            <h3>Preparation</h3>
            <p>Every dose is weighed and every shot is timed. The recipe changes with the weather, because the coffee does too.</p>
          </div>
          <Photo name="noire-cappuccino-latte-art-macro-1x1" sizes="(max-width: 767px) 72vw, 33vw" className="ph-latte" />
        </div>
      </section>

      <section className="visit espresso" aria-labelledby="visit-title">
        <Photo name="noire-exterior-dusk-3x2" sizes="(max-width: 1023px) 100vw, 58vw" />
        <div className="visit-text">
          <h2 id="visit-title" className="display">Visit us</h2>
          <address>{site.address.map((l) => <span key={l} className="line">{l}</span>)}</address>
          <Hours />
          <a className="button" href={site.mapUrl} target="_blank" rel="noreferrer">Get directions</a>
        </div>
      </section>

      <section className="newsletter black" aria-labelledby="newsletter-title">
        <div className="wrap grid">
          <Photo name="noire-packaging-brand-still-life-4x5" sizes="(max-width: 767px) 60vw, 25vw" />
          <div className="newsletter-text">
            <h2 id="newsletter-title" className="display">A letter when a new coffee arrives</h2>
            <p>About once a month. Nothing else.</p>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}
