# NOIRÉ Coffee House

A fictional specialty coffee house. Portfolio project by Craftlane Studio.
React, TypeScript, React Router and Vite, pre-rendered to static HTML.

    npm install
    npm run images      # process the photographs
    npm run dev         # work on the site
    npm run build       # finished site in build/client
    npm run preview     # view the finished site at localhost:4173
    npm test            # build first; needs Playwright's Chromium

**Photographs.** Put originals in `assets/source/` under the filenames in `docs/imagegen-brief.md`,
then run `npm run images` and build again. A missing photograph shows a labelled tone in its place.
`npm run images:check` lists what is missing.

**Motion.** `app/lib/motion.ts` loads GSAP after the page is usable, and only for visitors who have not asked for reduced motion.
The audit and the reasons behind the design are in `docs/redesign.md`.

**Before publishing.** Set `VITE_SITE_URL` (for example `https://noire.example`) when building,
to add canonical addresses, a sitemap and working social cards. Set real social profiles in `app/data/site.ts`.
The forms validate but do not send; both say so.
Serve `build/client` from any static host that returns `404.html` for unknown addresses.

**GitHub Pages.** `npm run build:pages` builds for `/noire/`; the contents of `build/client` go on the `gh-pages` branch.
