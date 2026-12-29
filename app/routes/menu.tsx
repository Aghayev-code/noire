import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { categories } from "../data/menu";

/** The heading and category bar stay in place while the list below them changes. */
export default function Menu() {
  const { pathname } = useLocation();
  const current = pathname.replace(/\/$/, "");
  const bar = useRef<HTMLUListElement>(null);

  // Keep the chosen category in view on a narrow screen.
  useEffect(() => {
    const list = bar.current!;
    const item = list.querySelector<HTMLElement>("[aria-current]");
    if (item) list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: "instant" });
  }, [current]);

  return (
    <>
      <section className="page-head cream">
        <div className="wrap grid">
          <h1>Menu</h1>
          <p>From the first espresso to the last tart. This is demonstration content, and all prices are samples.</p>
        </div>
      </section>
      <nav className="category-nav" aria-label="Menu categories">
        <ul ref={bar} className="wrap">
          {[{ to: "/menu", name: "Everything" }, ...categories.map((c) => ({ to: `/menu/${c.id}`, name: c.name }))].map((c) => (
            <li key={c.to}>
              <Link to={c.to} preventScrollReset viewTransition aria-current={current === c.to ? "page" : undefined}>{c.name}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <Outlet />
    </>
  );
}
