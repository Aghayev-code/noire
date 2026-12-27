export const site = {
  name: "NOIRÉ",
  url: (import.meta.env?.VITE_SITE_URL ?? "").replace(/\/$/, ""),
  address: ["Zuid district", "2000 Antwerp, Belgium"],
  mapUrl: "https://www.openstreetmap.org/?mlat=51.2090&mlon=4.3920#map=16/51.2090/4.3920",
  email: "hello@noire.example",
};

export const pages = [
  { to: "/menu", label: "Menu" },
  { to: "/our-story", label: "Our Story" },
  { to: "/contact", label: "Contact" },
];

// Replace with Craftlane Studio's own profiles when they are supplied.
export const social = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Pinterest", href: "https://www.pinterest.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

// day: 0 is Sunday, as in Date.getDay(). Times are minutes after midnight.
export const hours = [
  { label: "Monday to Friday", days: [1, 2, 3, 4, 5], open: 450, close: 1260 },
  { label: "Saturday", days: [6], open: 510, close: 1260 },
  { label: "Sunday", days: [0], open: 540, close: 1080 },
];
