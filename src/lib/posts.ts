import "server-only";
import postsFile from "@/data/posts.json";
import { SITE } from "./site";

export type Post = {
  id: string;
  slug: string;
  cover: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  content: string;
  featured?: boolean;
};

/** Oldest first, as on the live site. */
export const POSTS: Post[] = postsFile as Post[];

// Post bodies are rendered as HTML. They are the firm's own articles; this check keeps it that way if posts.json is
// ever produced by a CMS: no scripts, event handlers, javascript: links, frames, embeds or inline styles.
for (const p of POSTS) {
  if (/<\s*(script|iframe|object|embed|style|form|svg|math)\b|\son\w+\s*=|javascript:|data:text\/html/i.test(p.content))
    throw new Error(`posts.json: "${p.slug}" contains markup that is not allowed in a post`);
  if (!/^[a-z0-9-]+$/.test(p.slug)) throw new Error(`posts.json: unexpected slug ${JSON.stringify(p.slug)}`);
}
export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
export const coverUrl = (p: Post) => SITE.live + p.cover;
export const initials = (name: string) =>
  name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

/** "Aug 10, 2026" → "2026-08-10" for structured data and <time>. */
export function isoDate(d: string) {
  const t = Date.parse(d + " UTC");
  return Number.isNaN(t) ? undefined : new Date(t).toISOString().slice(0, 10);
}

const LINKS: Record<string, string> = { "/candidates": "/candidates", "/roles": "/roles", "/companies": "/", "/recruiters": "/recruiters", "/blog": "/blog", "/": "/" };

/**
 * The article as written on the live site (our own content, from the live site's bundle), with its headings moved up
 * one level (h3 → h2, so no level is skipped), an id on each for the contents list, and outbound links marked.
 */
export function postBody(post: Post): { html: string; heads: string[] } {
  let text = post.content.trim();
  text = text.replace(/href="\/blog\/([a-z0-9-]+)"/g, (_, s) => `href="/blog/${s}"`);
  text = text.replace(/href="(\/[a-z]*)"/g, (_, p) => `href="${LINKS[p] ?? "/"}"`);
  text = text.replace(/<a href="(https?:\/\/[^"]+)"/g, '<a href="$1" rel="noopener" target="_blank"');
  const heads: string[] = [];
  text = text.replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, (_, inner: string) => {
    heads.push(inner.replace(/<[^>]+>/g, "").trim());
    return `<h2 id="s-${heads.length}">${inner}</h2>`;
  });
  text = text.replace(/\n\s+/g, "\n");
  return { html: text, heads };
}
