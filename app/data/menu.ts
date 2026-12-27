export type Item = { name: string; note: string; price: number };
export type Ground = "cream" | "beige" | "caramel" | "espresso" | "black";
export type Category = { id: string; name: string; intro: string; ground: Ground; image: string; items: Item[] };

export const signatures = [
  { name: "First Light", hour: "8 a.m.", image: "noire-signature-first-light-4x5", price: 5.2, note: "A small flat white with a thread of orange blossom honey, stirred once and drunk quickly." },
  { name: "Midday Tonic", hour: "Noon", image: "noire-signature-midday-tonic-4x5", price: 6.4, note: "A bright Ethiopian espresso poured over tonic, clear ice and pink grapefruit peel." },
  { name: "Slow Black", hour: "4 p.m.", image: "noire-signature-slow-black-4x5", price: 6, note: "Cold brew steeped for eighteen hours, served over a single block of ice that takes its time." },
  { name: "After Dark", hour: "8 p.m.", image: "noire-signature-after-dark-4x5", price: 6.8, note: "Espresso and dark cacao beneath a cool layer of cream. Closer to dessert than to coffee." },
];

export const categories: Category[] = [
  {
    id: "espresso", name: "Espresso", ground: "cream", image: "noire-espresso-extraction-closeup-4x5",
    intro: "One house blend, and one single origin that changes with the harvest.",
    items: [
      { name: "Espresso", note: "Cocoa, toasted hazelnut, dried cherry", price: 3 },
      { name: "Macchiato", note: "Espresso marked with a spoon of milk foam", price: 3.4 },
      { name: "Cortado", note: "Equal parts espresso and warm milk", price: 3.9 },
      { name: "Cappuccino", note: "Double espresso under a deep, glossy foam", price: 4.4 },
      { name: "Flat White", note: "Two ristretto shots, fine milk, very little foam", price: 4.6 },
      { name: "Americano", note: "Double espresso, lengthened with hot water", price: 3.6 },
    ],
  },
  {
    id: "filter-coffee", name: "Filter Coffee", ground: "beige", image: "noire-barista-pour-over-4x5",
    intro: "Lighter roasts, brewed by the cup. Allow four minutes.",
    items: [
      { name: "Hand Pour", note: "Washed Ethiopia: jasmine, lemon, black tea", price: 5.5 },
      { name: "Batch Brew", note: "Our daily filter, brewed fresh every hour", price: 3.8 },
      { name: "Syphon for Two", note: "Washed Kenya: blackcurrant, brown sugar", price: 11 },
      { name: "Filter Flight", note: "Three origins, side by side in small cups", price: 9.5 },
    ],
  },
  {
    id: "signature-drinks", name: "Signature Drinks", ground: "caramel", image: "noire-signature-first-light-4x5",
    intro: "Four drinks, each made for one hour of the day. We serve all of them at any time.",
    items: signatures.map(({ name, note, price }) => ({ name, note, price })),
  },
  {
    id: "cold-coffee", name: "Cold Coffee", ground: "caramel", image: "noire-signature-slow-black-4x5",
    intro: "Steeped, shaken or poured over ice, and never sweetened unless you ask.",
    items: [
      { name: "Cold Brew", note: "Eighteen hours in cold water, clean and dark", price: 5 },
      { name: "Iced Filter", note: "Brewed hot, straight onto ice", price: 5.4 },
      { name: "Shaken Espresso", note: "Double shot shaken hard with ice until it foams", price: 4.8 },
      { name: "Iced Latte", note: "Espresso over cold milk", price: 5 },
    ],
  },
  {
    id: "tea", name: "Tea", ground: "espresso", image: "noire-cup-saucer-detail-1x1",
    intro: "Loose leaf, weighed and timed with the same care as the coffee.",
    items: [
      { name: "Darjeeling First Flush", note: "Black tea, light and floral", price: 4.5 },
      { name: "Sencha", note: "Steamed Japanese green tea, sweet and grassy", price: 4.5 },
      { name: "Roasted Oolong", note: "Warm stone, caramel, a long finish", price: 4.8 },
      { name: "Fresh Verbena", note: "Whole leaves, no caffeine", price: 4.2 },
    ],
  },
  {
    id: "pastries", name: "Pastries", ground: "black", image: "noire-pastries-counter-3x2",
    intro: "Baked each morning. When the counter is empty, it is empty.",
    items: [
      { name: "Dark Butter Croissant", note: "Baked a little longer than usual", price: 3.6 },
      { name: "Cardamom Knot", note: "Soft dough, coarse sugar", price: 4.2 },
      { name: "Olive Oil Loaf", note: "A thick slice, with sea salt", price: 4.4 },
      { name: "Cacao Tart", note: "Dark chocolate in a rye crust", price: 5.8 },
    ],
  },
];

export const euro = (n: number) => `€${n.toFixed(2)}`;
