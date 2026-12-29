# NOIRÉ: creative direction

Craftlane Studio portfolio project. Fictional brand. Status: awaiting approval of direction and images.

## The idea: from cream to black

The name plays on *noir*, French for black, with an ending that suggests something turned black. Each page starts in morning cream and ends in espresso black, the way a day in the coffee house does. The five brand colours stop being swatches and become hours. As you scroll, the ground darkens, shadows in the photographs turn, and the last thing you see is the wordmark on black.

This idea makes the difficult decisions. It sets the order of sections, the light in every photograph, and what makes the four signature drinks a set: one drink for each time of day.

| Hour | Ground | Homepage section |
|---|---|---|
| 8 a.m. | Cream #F3EFE7 | Hero, introduction |
| Noon | Beige #D8C8B5 | Signature menu |
| 4 p.m. | Caramel #B58A62 | Our space |
| 6 p.m. | Espresso #30221C | Coffee philosophy, visit us |
| 8 p.m. | Black #171513 | Newsletter, footer |

**Directions set aside.** An all-dark site suits the name but loses the warmth and the morning light the brief asks for. A white gallery-style site would photograph well but could belong to any coffee brand.

## Page architecture

**Home.** Full-bleed hero, with NOIRÉ set across the width and the headline beside it, and one action: Discover Our Coffee, which goes to the menu. The introduction is a single large paragraph with the espresso photograph hung off the grid. The signature menu puts four drinks on one shared counter line, so the four photographs read as one long picture; on phones it becomes a horizontal scroller. Our Space is a full-width interior with text sitting in its empty plaster. Philosophy covers sourcing, roasting and preparation as three unequal passages. Visit Us, newsletter and footer close on black.

**Menu.** Six categories: Espresso, Filter Coffee, Signature Drinks, Cold Coffee, Tea and Pastries. Set as a printed list, not cards. A sticky category bar filters the list and updates the address, so any category can be linked. A line at the top states that prices are sample content.

**Our Story.** Philosophy, sourcing, roasting, people. The people section shows roles and hands at work, not invented biographies.

**Contact.** Location, hours, form and social links. The current day is marked in the hours.

**Also built.** A designed 404 page, and per-page titles, descriptions, social cards and structured data.

## Design system

**Type.** Gloock for headlines. It has the thick and thin contrast of an old magazine masthead, and its thin strokes stay visible over photographs, where Bodoni's vanish. Hanken Grotesk for navigation, body and prices.

| Role | Desktop | Phone |
|---|---|---|
| Wordmark | 32.3vw | 32.3vw |
| Headline 1 | 104 / 0.98 | 52 / 1.0 |
| Headline 2 | 64 / 1.04 | 38 / 1.08 |
| Lead paragraph | 30 / 1.35 | 22 / 1.4 |
| Body | 17 / 1.6 | 17 / 1.6 |
| Label | 14 / 1.4 | 14 / 1.4 |

**Colour rules, from measured contrast.** Black on cream is 15.9:1 and cream on espresso is 13.4:1. Caramel on cream is only 2.7:1, so caramel never carries text on a light ground. It may be used for text on black (5.9:1) and espresso (4.9:1). Text on a caramel ground is always black.

**Grid.** Twelve columns with a 24px gutter, and margins of 64, 40 and 20px on desktop, tablet and phone. Section spacing runs from 96 to 200px. Corners are square everywhere. There are no cards, borders around images or shadows.

**Controls.** Text links with a rule that draws in from the left. One solid button style. Fields are a single line beneath the text. Targets are at least 44px, with a visible 2px focus outline.

## Motion

- Updated by `redesign.md`: the four drinks are uncovered hour by hour, light crosses the wall of the room, the first paragraph darkens as it is read.
- A few photographs uncover once, from the side the light comes from, over 900ms.
- The page ground changes in flat bands from hour to hour, so text is always readable.
- Page changes cross-fade over 350ms, and the wordmark holds still.
- With reduced motion switched on, everything appears at once.

There is no scroll hijacking, cursor effect or loading screen.

## Development plan

1. Vite, React, TypeScript and React Router, with every route pre-rendered to real HTML for search engines.
2. Plain CSS with design tokens. Self-hosted fonts. No component library.
3. Images converted to AVIF and WebP at several widths, with fixed dimensions so nothing jumps while loading.
4. Build shared parts, then Home, Menu, Our Story and Contact.
5. Screenshots at 1440, 768 and 390px, then fixes.
6. Automated checks of links, menu categories, mobile navigation, both forms, keyboard use and accessibility.

## Decisions I made that you can change

- **Location:** a sample address in Antwerp's Zuid district. Directions open a map of the district, not a false address.
- **Forms:** they validate fully, then say clearly that this is a demonstration and nothing was sent.
- **Social links:** they need real destinations. Send Craftlane's profiles, or they will open each platform's homepage.
- **Prices:** in euros, marked as samples.
