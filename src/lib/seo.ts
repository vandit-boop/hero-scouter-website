import type { Metadata } from "next";
import { SITE, type PageMeta } from "./site";

export const OG_IMAGE = { url: "/brand/heroscouter-link-preview-1200x630.png", width: 1200, height: 630, alt: "Hero Scouter" };

/** Per-page metadata: title, description, canonical URL, link previews and robots, from the page's meta block. */
export function pageMetadata(page: PageMeta & { path: string }, extra: Metadata = {}): Metadata {
  const { title, description, path } = page;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
    ...extra,
  };
}

/** JSON-LD for a <script type="application/ld+json">. `<` is escaped so no string in the data can close the tag. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

export const ORG_ID = `${SITE.url}/#organization`;

export const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/brand/heroscouter-app-icon-ink-square.svg`,
      email: SITE.mail,
      description: SITE.tagline,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ],
};

export function breadcrumbs(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })),
  };
}
