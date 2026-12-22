import data from "@/data/shortlists.json";

/*
 * Founder campaign pages: one masked shortlist per role and city, shared as a link in communities.
 *   /shortlist/<slug>            the list of masked profiles
 *   /shortlist/<slug>/<id>       one masked resume
 * Everything comes from src/data/shortlists.json, so a new page is a new entry there and nothing else.
 */

export type BadgeKind = "hero" | "verified" | "fast" | "plain";
export type Badge = { kind: BadgeKind; label: string };
export type Signal = { label: string; score: number; note: string };
export type Job = { role: string; company: string; period: string; points: string[] };
export type School = { degree: string; school: string; year: string };
export type Fact = { label: string; value: string };

export type Profile = {
  /** Our reference for the candidate. Shown as "#2041" and used in the URL. Letters, digits and dashes only. */
  id: string;
  title: string;
  years: number;
  location: string;
  /** Hero Scouter confidence, 0 to 100. */
  confidence: number;
  verdict: string;
  badges: Badge[];
  highlights: string[];
  signals: Signal[];
  /** What the score rests on, e.g. "Resume read in full". Say only what was really done. */
  basis: string[];
  /** The recruiter's note to the founder. */
  note: string;
  /** `company` is a description ("Series B AI infrastructure company"), never the name. */
  experience: Job[];
  education: School[];
  skills: string[];
  facts: Fact[];
};

export type Campaign = {
  slug: string;
  /** True until the page is approved for sharing: shows a notice and keeps the pages out of search engines. */
  sample: boolean;
  role: string;
  rolePlural: string;
  roleShort: string;
  roleShortPlural: string;
  /** Empty for a role-only page ("Founders looking for AI Engineers"). */
  city: string;
  cityShort: string;
  /** How many candidates fit this role and place in all. The page shows the strongest of them (`profiles`). */
  total: number;
  /** ISO date the list was last refreshed. */
  updated: string;
  profiles: Profile[];
};

const ID = /^[a-z0-9-]{1,24}$/i;
const SLUG = /^[a-z0-9-]{1,60}$/;

type Stored = Omit<Campaign, "profiles"> & { candidates: string[] };
const POOL = data.profiles as unknown as Record<string, Profile>;

export const CAMPAIGNS: Campaign[] = (data.campaigns as unknown as Stored[]).map(({ candidates, ...rest }) => {
  // A candidate is written once in `profiles` and listed by id in every campaign they belong to, strongest first.
  const c: Campaign = { ...rest, profiles: candidates.map((id) => POOL[id]).filter(Boolean) };
  // The build stops on data that would make a broken or unsafe URL.
  if (!SLUG.test(c.slug)) throw new Error(`shortlists.json: bad campaign slug "${c.slug}"`);
  const seen = new Set<string>();
  for (const p of c.profiles) {
    if (!ID.test(p.id) || seen.has(p.id)) throw new Error(`shortlists.json: bad or repeated profile id "${p.id}" in ${c.slug}`);
    seen.add(p.id);
  }
  return c;
});

export const campaignBySlug = (slug: string) => CAMPAIGNS.find((c) => c.slug === slug);
export const profileById = (c: Campaign, id: string) => c.profiles.find((p) => p.id.toLowerCase() === id.toLowerCase());

export const listHref = (c: Campaign) => `/shortlist/${c.slug}`;
export const profileHref = (c: Campaign, p: Profile) => `/shortlist/${c.slug}/${p.id.toLowerCase()}`;

export const isHero = (p: Profile) => p.badges.some((b) => b.kind === "hero");
export const isFast = (p: Profile) => p.badges.some((b) => b.kind === "fast");

/** "22 Dec 2026" */
export const shortDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/** What stays hidden until the intro call. Shown as the locked rows on a profile. */
export const LOCKED = ["Full name", "LinkedIn profile", "Employer names", "School names", "Full CV (PDF)"];

/** " in San Francisco", or nothing on a role-only page. */
export const inCity = (c: Campaign) => (c.city ? ` in ${c.city}` : "");
export const inCityShort = (c: Campaign) => (c.cityShort ? ` in ${c.cityShort}` : "");

/** How many details a founder can see now, for the unlock meter. */
export function visibleCount(p: Profile) {
  return p.experience.length + p.education.length + p.facts.length + 2; // + score and recruiter note
}

/** The small set the client components need: never the whole profile. */
export type DockProfile = { id: string; label: string; confidence: number; href: string };
export const dockProfiles = (c: Campaign): DockProfile[] =>
  c.profiles.map((p) => ({ id: p.id, label: p.title, confidence: p.confidence, href: profileHref(c, p) }));
