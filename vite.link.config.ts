import { defineConfig } from "vite";

// `npm run build:link`: the whole site as one relative-path page in build/link.
export default defineConfig({
  root: "link",
  base: "./",
  mode: "link",
  publicDir: false,
  build: { outDir: "../build/link", emptyOutDir: true, assetsInlineLimit: 0, rolldownOptions: { output: { entryFileNames: "site.js", assetFileNames: "[name][extname]" } } },
});
