# Redesign: audit and direction

Written before any change was made. Figures come from the build of commit `8e3b31a`, measured locally at 320 to 1920 px.

## What exists and stays

React 19, React Router (pre-rendered, no server), Vite, plain CSS with tokens, 17 photographs in AVIF and WebP, two typefaces (Gloock, Hanken Grotesk). Five page types, two validated forms that say honestly that nothing is sent, 28 browser tests. Lighthouse on the homepage: 100 in every category. The palette, the typefaces, the copy, every section and every route stay.

## Findings

| Where | Finding |
| --- | --- |
| Our Story, 320 px | The page title is wider than the screen, so the page scrolls sideways. |
| All pages, phone and tablet | Text links are 39 px high. The minimum comfortable target is 44. |
| Hero, desktop | The wordmark covers the counter and the barista, which are the subject of the photograph. |
| Signature drinks | Four equal columns of picture, title, text. The best idea on the site (one drink for each hour, all photographed on the same counter in the same frame) is not visible. |
| Signature drinks, phone | The strip shows that it scrolls, but not how far or where you are. |
| Our space | The text says that only light moves across the walls. Nothing moves. The headline sits outside the room it describes. |
| Our space, phone | A 16:9 photograph at 390 px is 219 px high. The tallest room on the site is its smallest picture. |
| Sourcing, roasting, preparation | Sourcing has no picture, although the cupping photograph exists. |
| Photographs | Every photograph below the fold uses the same reveal, and every one enlarges on hover, although none is a link. |
| Menu, phone | Category photographs fill 62% of the width and leave a dead area beside them. The selected category can be outside the category bar. |
| Mobile menu | A plain dark panel with a fade. It could belong to any site. |
| Visit | "Open now" is the first thing a visitor wants and the last thing shown. |
| Stylesheet | 25 colours written outside the token block. |

## Direction

The site already has an idea: *coffee changes through the day*. The redesign makes the page behave that way and adds nothing that does not serve it.

1. **The signature** is the four drinks. On a wide screen the counter stays in place while the hours pass: each photograph is uncovered over the last from the window side, and the column beside it moves from cream to espresso. On a phone it is a hand-sized strip with the hour written on the plaster, and four hours to tap.
2. **Light moves in the room.** The headline is written on the back wall of the interior, and a window of light crosses the wall as the page moves.
3. **The first paragraph darkens as it is read,** pale at eight, dark by evening.

Everything else is still. The mobile menu is the day in four bands, each one a target as tall as a quarter of the screen. Motion uses GSAP, loaded after the page is usable, and none of it runs when the visitor prefers reduced motion; without scripts every photograph and word is simply there.

## Result

Checked at 320, 360, 375, 390, 414, 430, 480, 768, 820, 1024, 1280, 1440 and 1920 px on five pages: no sideways scrolling, clipped headings, missing pictures, targets under 44 px or console errors. 42 browser tests pass. Lighthouse on the homepage, measured locally: 100 in every category on a phone and a desktop.
