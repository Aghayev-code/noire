import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { pages, site } from "../data/site";

export function Header({ overPhoto }: { overPhoto: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => dialog.current?.close(), [pathname]);

  // The panel belongs to small screens; close it if the window grows past them.
  useEffect(() => {
    const wide = matchMedia("(min-width: 768px)");
    const close = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className={`header ${overPhoto ? "header-over" : ""}`}>
      <Link to="/" viewTransition className="logo" aria-label={`${site.name}, home`}>{site.name}</Link>
      <nav className="header-nav" aria-label="Main">
        {pages.map((p) => <NavLink key={p.to} to={p.to} viewTransition className="link">{p.label}</NavLink>)}
      </nav>
      <button
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => { dialog.current?.showModal(); setOpen(true); }}
      >
        Menu
      </button>
      <dialog ref={dialog} id="mobile-menu" className="mobile-menu" aria-label="Main menu" onClose={() => setOpen(false)}>
        <div className="mobile-top">
          <Link to="/" viewTransition className="logo" onClick={() => dialog.current?.close()}>{site.name}</Link>
          <button type="button" className="menu-button" onClick={() => dialog.current?.close()}>Close</button>
        </div>
        <nav aria-label="Main, small screens">
          {[{ to: "/", label: "Home" }, ...pages].map((p) => (
            <NavLink key={p.to} to={p.to} end={p.to === "/"} viewTransition onClick={() => dialog.current?.close()}>{p.label}</NavLink>
          ))}
        </nav>
        <p>{site.address.join(", ")}</p>
      </dialog>
    </header>
  );
}
