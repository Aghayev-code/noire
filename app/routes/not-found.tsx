import { Link } from "react-router";

export const meta = () => [{ title: "Page not found | NOIRÉ Coffee House" }, { name: "robots", content: "noindex" }];

export default function NotFound() {
  return (
    <section className="not-found cream">
      <div className="wrap">
        <h1>This cup is empty.</h1>
        <p>The page you were looking for is not here. Try the <Link className="link" to="/menu" viewTransition>menu</Link>, or go back to the <Link className="link" to="/" viewTransition>homepage</Link>.</p>
      </div>
    </section>
  );
}
