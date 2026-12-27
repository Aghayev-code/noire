import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

// SITE_BASE is the folder the site lives in, such as /noire/ on GitHub Pages.
export default defineConfig({ base: process.env.SITE_BASE ?? "/", plugins: [reactRouter()] });
