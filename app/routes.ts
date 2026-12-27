import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { categories } from "./data/menu";

export default [
  index("routes/home.tsx"),
  // Categories are listed one by one so that any other address is a real 404.
  route("menu", "routes/menu.tsx", [
    index("routes/menu-all.tsx"),
    ...categories.map((c) => route(c.id, "routes/menu-category.tsx", { id: `menu-${c.id}` })),
  ]),
  route("our-story", "routes/our-story.tsx"),
  route("contact", "routes/contact.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
