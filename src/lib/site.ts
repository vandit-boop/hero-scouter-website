/** Site-wide settings. Anything that changes per deployment comes from the environment. */
export const SITE = {
  name: "Hero Scouter",
  /** Canonical origin, no trailing slash. Set NEXT_PUBLIC_SITE_URL on staging so it is not indexed as production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://heroscouter.com").replace(/\/$/, ""),
  mail: "basecamp@heroscouter.com",
  /** The booking page the lead forms open after they are sent. */
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || "https://calendly.com/purveshnaik007a/meeting-with-purvesh",
  /** Where the live blog covers are served from. */
  live: "https://heroscouter.com",
  tagline: "The AI-native recruiting firm for funded startups. Your next hire is already on our radar.",
} as const;

export type Audience = "company" | "talent" | "recruiter";
export type Tone = "light" | "plain" | "ink" | "sky";

/** What a page tells the shell: which navbar, which call to action, whether the booking dialog opens by itself. */
export type PageMeta = {
  title: string;
  description: string;
  /** Route of the page, e.g. "/pricing". Used for the canonical URL and to pick the call to action. */
  path?: string;
  audience?: Audience;
  nav?: string;
  tone?: Tone | string;
  /** Seconds before the book-a-call dialog opens by itself (company pages only). */
  popup?: number;
  photo?: string;
  noindex?: boolean | string;
  scripts?: string;
};

export const HIRE: { slug: string; label: string }[] = [
  { slug: "ai", label: "AI" },
  { slug: "fintech", label: "Fintech" },
  { slug: "healthcare", label: "Healthcare" },
  { slug: "consumer-tech", label: "Consumer tech" },
  { slug: "engineering", label: "Engineering" },
  { slug: "go-to-market", label: "Go-to-market" },
];
/** The hire menu has a divider between the sectors and the teams. */
export const HIRE_SECTORS = HIRE.slice(0, 4);
export const HIRE_TEAMS = HIRE.slice(4);

export const roleHref = (id: string) => `/roles/${id}`;
export const postHref = (slug: string) => `/blog/${slug}`;
