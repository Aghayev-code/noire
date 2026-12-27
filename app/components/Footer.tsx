import { Link } from "react-router";
import { categories } from "../data/menu";
import { pages, site, social } from "../data/site";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="footer black">
      <div className="wrap footer-grid">
        <nav aria-label="Footer">
          <h2>The house</h2>
          <ul>
            <li><Link className="link" to="/" viewTransition>Home</Link></li>
            {pages.map((p) => <li key={p.to}><Link className="link" to={p.to} viewTransition>{p.label}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label="Menu sections">
          <h2>On the menu</h2>
          <ul>{categories.map((c) => <li key={c.id}><Link className="link" to={`/menu/${c.id}`} viewTransition>{c.name}</Link></li>)}</ul>
        </nav>
        {social.length > 0 && <div><h2>Follow</h2><SocialLinks /></div>}
        <div>
          <h2>Find us</h2>
          <p>{site.address.map((l) => <span key={l} className="line">{l}</span>)}</p>
          <a className="link" href={site.mapUrl} target="_blank" rel="noreferrer">Open the map</a>
        </div>
      </div>
      <p className="wrap footer-note">
        NOIRÉ is a fictional coffee house, designed and built by Craftlane Studio as a portfolio project. Its address, prices and drinks are samples.
      </p>
      <div className="footer-mark" aria-hidden="true" />
    </footer>
  );
}
