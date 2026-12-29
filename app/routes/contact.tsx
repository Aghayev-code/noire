import { ContactForm } from "../components/ContactForm";
import { Photo } from "../components/Photo";
import { SocialLinks } from "../components/SocialLinks";
import { Visit } from "../components/Visit";
import { site, social } from "../data/site";
import { pageMeta } from "../lib/meta";

export const meta = () =>
  pageMeta("Contact | NOIRÉ Coffee House", "Where to find NOIRÉ Coffee House in Antwerp, when it is open, and how to write to us.", "/contact");

export default function Contact() {
  return (
    <>
      <section className="page-head cream">
        <div className="wrap grid">
          <h1>Contact</h1>
          <p>You never need a reservation for a coffee. For anything else, write to us.</p>
        </div>
      </section>
      <Visit id="place" title="Find us" ground="beige" priority>
        <p className="small">NOIRÉ is fictional, so the map opens on the district and not on a door.</p>
      </Visit>
      <section className="contact-write espresso" aria-labelledby="write">
        <div className="wrap grid">
          <div className="contact-side">
            <h2 id="write" className="display">Write to us</h2>
            <h3>Email</h3>
            <p>{site.email}</p>
            {social.length > 0 && <><h3>Follow</h3><SocialLinks /></>}
            <Photo name="noire-cup-saucer-detail-1x1" sizes="(max-width: 767px) 50vw, 25vw" />
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
