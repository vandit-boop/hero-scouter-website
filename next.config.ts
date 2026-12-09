import type { NextConfig } from "next";
import roles from "./src/data/roles.json";

/*
 * Security headers for every response.
 * The pages are prerendered (static HTML from the CDN), so the Content-Security-Policy cannot carry a per-request
 * nonce; Next.js's inline bootstrap scripts therefore need 'unsafe-inline' in script-src. Everything else is locked
 * to this origin, except images: company logos come from whichever CDN the role data names. No eval, no plugins, no framing, no
 * third-party scripts.
 */

const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  // company logos come from several CDNs chosen by the role data, so any https image is allowed (images cannot run code)
  "img-src 'self' data: blob: https:",
  "font-src 'self'",
  "connect-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  // no-script lead forms post here, then are redirected to the booking calendar
  "form-action 'self' https://calendly.com",
  "frame-ancestors 'none'",
  "manifest-src 'self'",
  "worker-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
];

const hireOld: [string, string][] = [
  ["hire-ai", "ai"], ["hire-fintech", "fintech"], ["hire-healthcare", "healthcare"], ["hire-consumer-tech", "consumer-tech"],
  ["hire-engineering", "engineering"], ["hire-engineers", "engineering"], ["hire-go-to-market", "go-to-market"],
];

const nextConfig: NextConfig = {
  // Classic static generation, not Cache Components: every page here is static, and Cache Components keeps the
  // previous page mounted (hidden) after a navigation, which leaves duplicate ids (#main, #faq, #book) in the document
  // and an open mobile menu blocking the next page.
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // blog covers are served by the live site until they move into this project
    remotePatterns: [{ protocol: "https", hostname: "heroscouter.com", pathname: "/assets/**" }],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // brand files and images in /public do not change name, but may change content: a day, then revalidate
      { source: "/(brand|images)/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
  async redirects() {
    return [
      // URLs kept from the live site and the static draft (SITEMAP.md, "Redirects and URL changes")
      { source: "/companies", destination: "/", permanent: true },
      { source: "/hire", destination: "/", permanent: false },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/jobs.html", destination: "/roles", permanent: true },
      { source: "/job.html", has: [{ type: "query", key: "id", value: "(?<id>HS-\\d+)" }], destination: "/roles/:id", permanent: true },
      // the static draft's role pages used lower-case ids; the live and new URLs keep the API's upper-case id
      ...roles.data.map((r: { id: string }) => ({ source: `/role-${r.id.toLowerCase()}.html`, destination: `/roles/${r.id}`, permanent: true })),
      { source: "/blog-:slug.html", destination: "/blog/:slug", permanent: true },
      ...hireOld.map(([from, to]) => ({ source: `/${from}.html`, destination: `/hire/${to}`, permanent: true })),
      { source: "/hire/engineers", destination: "/hire/engineering", permanent: true },
      ...["how-it-works", "pricing", "about", "book-a-call", "candidates", "recruiters", "roles", "blog", "privacy", "terms"].map((p) => ({
        source: `/${p}.html`,
        destination: `/${p}`,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
