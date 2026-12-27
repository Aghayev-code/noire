import type { Config } from "@react-router/dev/config";
import { categories } from "./app/data/menu";

// Every route is written out as real HTML at build time; no server is needed.
export default {
  ssr: false,
  basename: process.env.SITE_BASE ?? "/",
  prerender: ["/", "/menu", ...categories.map((c) => `/menu/${c.id}`), "/our-story", "/contact", "/404"],
} satisfies Config;
