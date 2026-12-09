import type { MetadataRoute } from "next";
import { HIRE, SITE } from "@/lib/site";
import { ROLES, SNAPSHOT_DATE } from "@/lib/roles";
import { POSTS, isoDate } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => SITE.url + path;
  const roles = new Date(SNAPSHOT_DATE);
  const pages: MetadataRoute.Sitemap = [
    { url: u("/"), changeFrequency: "weekly", priority: 1, lastModified: roles },
    { url: u("/how-it-works"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/pricing"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/book-a-call"), changeFrequency: "monthly", priority: 0.8 },
    { url: u("/about"), changeFrequency: "monthly", priority: 0.6 },
    ...HIRE.map((h) => ({ url: u(`/hire/${h.slug}`), changeFrequency: "weekly" as const, priority: 0.8, lastModified: roles })),
    { url: u("/candidates"), changeFrequency: "weekly", priority: 0.7 },
    { url: u("/recruiters"), changeFrequency: "monthly", priority: 0.6 },
    { url: u("/roles"), changeFrequency: "daily", priority: 0.8, lastModified: roles },
    ...ROLES.map((r) => ({ url: u(`/roles/${r.id}`), changeFrequency: "weekly" as const, priority: 0.6, lastModified: roles })),
    { url: u("/blog"), changeFrequency: "weekly", priority: 0.6 },
    ...POSTS.map((p) => {
      const d = isoDate(p.date);
      return { url: u(`/blog/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.6, ...(d ? { lastModified: new Date(d) } : {}) };
    }),
    { url: u("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: u("/terms"), changeFrequency: "yearly", priority: 0.2 },
  ];
  return pages;
}
