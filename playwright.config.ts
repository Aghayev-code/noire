import { defineConfig } from "@playwright/test";

// Run `npm run build` first; the tests use the finished site.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  use: { baseURL: "http://localhost:4174" },
  webServer: { command: "node scripts/serve.mjs", url: `http://localhost:4174${process.env.SITE_BASE ?? "/"}`, env: { PORT: "4174", SITE_BASE: process.env.SITE_BASE ?? "/" } },
});
