// The same site as one page, for hosts that only pass a plain #name in the address.
import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createMemoryRouter, useLocation } from "react-router";
import { categories } from "../app/data/menu";
import App from "../app/root";
import Contact from "../app/routes/contact";
import Home from "../app/routes/home";
import Menu from "../app/routes/menu";
import MenuAll from "../app/routes/menu-all";
import MenuCategory from "../app/routes/menu-category";
import NotFound from "../app/routes/not-found";
import OurStory from "../app/routes/our-story";

const names: Record<string, string> = {
  home: "/", menu: "/menu", "our-story": "/our-story", contact: "/contact",
  ...Object.fromEntries(categories.map((c) => [`menu-${c.id}`, `/menu/${c.id}`])),
};
const nameOf = (path: string) => Object.keys(names).find((n) => names[n] === path) ?? "home";
const fromHash = () => (location.hash ? names[location.hash.slice(1)] : "/");

let last = fromHash() ?? "/";

function Page() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname === last) return;
    // Changing menu category keeps the reader where they are.
    if (!(pathname.startsWith("/menu") && last.startsWith("/menu"))) scrollTo({ top: 0, behavior: "instant" });
    last = pathname;
    if (fromHash() !== pathname) location.hash = nameOf(pathname);
  }, [pathname]);
  return <App />;
}

const router = createMemoryRouter(
  [{
    element: <Page />,
    children: [
      { index: true, element: <Home /> },
      { path: "menu", element: <Menu />, children: [{ index: true, element: <MenuAll /> }, ...categories.map((c) => ({ path: c.id, element: <MenuCategory /> }))] },
      { path: "our-story", element: <OurStory /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <NotFound /> },
    ],
  }],
  { initialEntries: [last] },
);

// Back, forward and shared #name links. Names that are not pages, such as #main, are left alone.
addEventListener("hashchange", () => {
  const path = fromHash();
  if (path && path !== router.state.location.pathname) router.navigate(path);
});

createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
