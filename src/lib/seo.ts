/** Per-route head() meta: every content route calls this with its own title and description. */
export const seo = (title: string, description: string) => [
  { title: `${title} | FIXORA` },
  { name: "description", content: description },
  { property: "og:title", content: `${title} | FIXORA` },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];
