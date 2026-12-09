import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Anything that is not the production origin (previews, staging) asks not to be indexed.
  const production = SITE.url === "https://heroscouter.com" && process.env.VERCEL_ENV !== "preview";
  return {
    rules: production ? [{ userAgent: "*", allow: "/", disallow: ["/api/"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
