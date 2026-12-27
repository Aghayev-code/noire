import { site } from "../data/site";

/** Title, description, social card and (when the domain is known) canonical address. */
export function pageMeta(title: string, description: string, path: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:image", content: `${site.url}/social-card.jpg` },
    { name: "twitter:card", content: "summary_large_image" },
    ...(site.url
      ? [{ tagName: "link", rel: "canonical", href: site.url + path }, { property: "og:url", content: site.url + path }]
      : []),
  ];
}
