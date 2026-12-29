import { Link } from "react-router";
import { Photo } from "../components/Photo";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta("Our Story | NOIRÉ Coffee House", "How NOIRÉ chooses, roasts and serves its coffee, and the people who do the work.", "/our-story");

const people = [
  { role: "The roaster", text: "Starts at six, before the street is awake. Listens for the first crack, and pulls the batch by colour, by smell and by a great deal of habit." },
  { role: "The baristas", text: "Taste every coffee before the doors open and set the grind again after lunch. Ask them what they are drinking. It is usually the best thing on the menu." },
  { role: "The baker", text: "Leaves the croissants in longer than most would dare, and is gone before anyone can say thank you." },
];

export default function OurStory() {
  return (
    <>
      <section className="page-head cream">
        <div className="wrap grid">
          <h1>Our Story</h1>
          <p>NOIRÉ takes its name from <i lang="fr">noir</i>, the French word for black. It is what the coffee is, and what the evening becomes.</p>
        </div>
      </section>

      <section className="story-philosophy cream" aria-labelledby="believe">
        <div className="wrap grid">
          <Photo name="noire-packaging-brand-still-life-4x5" sizes="(max-width: 767px) 80vw, 40vw" priority />
          <div>
            <h2 id="believe" className="display">A coffee house should ask very little of you</h2>
            <p>There is no music you have to talk over, and no menu that needs explaining. There is a counter, a window, somewhere to sit, and a cup that somebody has thought about.</p>
            <p>We took away what most cafés add. What remained was light, material and coffee, and we have tried to do those three things properly.</p>
          </div>
        </div>
      </section>

      <section className="story-source beige" aria-labelledby="sourcing">
        <div className="wrap grid">
          <h2 id="sourcing" className="display">We choose coffee with our eyes closed</h2>
          <p>Samples arrive as numbers. We roast them the same way, pour them into the same white bowls, and taste without knowing the farm, the country or the price.</p>
          <p>Only then do we turn the cards over. It keeps the list short and honest: usually five coffees, never more than seven.</p>
        </div>
        <Photo name="noire-cupping-table-3x2" sizes="(max-width: 767px) 100vw, 75vw" className="story-cupping" reveal />
      </section>

      <section className="story-roast caramel" aria-labelledby="roasting">
        <div className="wrap grid">
          <div>
            <h2 id="roasting" className="display">Dark is a room, not a roast</h2>
            <p>Despite the name, we roast on the lighter side of medium. Take a good coffee too far and it tastes only of the roaster. Stop in time and it still tastes of fruit, flowers and the ground it came from.</p>
            <dl className="roast-facts">
              <div><dt>Batch size</dt><dd>12 kg</dd></div>
              <div><dt>Roast time</dt><dd>10 to 12 min</dd></div>
              <div><dt>Rest before brewing</dt><dd>7 days</dd></div>
            </dl>
          </div>
          <Photo name="noire-coffee-beans-fresh-roast-3x2" sizes="(max-width: 767px) 100vw, 50vw" />
        </div>
      </section>

      <section className="story-people espresso" aria-labelledby="people">
        <div className="wrap grid">
          <h2 id="people" className="display">The people behind the coffee</h2>
          <Photo name="noire-barista-pour-over-4x5" sizes="(max-width: 767px) 86vw, 40vw" className="people-a" />
          <ul>{people.map((p) => <li key={p.role}><h3>{p.role}</h3><p>{p.text}</p></li>)}</ul>
          <Photo name="noire-roaster-hands-sample-3x2" sizes="(max-width: 767px) 100vw, 50vw" className="people-b" reveal />
          <p className="people-end">Come and meet them. <Link to="/contact" viewTransition className="link">Plan your visit</Link></p>
        </div>
      </section>
    </>
  );
}
