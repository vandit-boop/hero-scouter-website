import "server-only";
import rolesFile from "@/data/roles.json";
import detailsFile from "@/data/role-details.json";

/** One live role, as written by scripts/refresh-roles.mjs from the Live roles Google Sheet. Short keys keep the file small. */
export type Role = {
  id: string;
  /** title */ t: string;
  /** company */ c: string;
  /** logo URL */ l: string;
  /** industry group */ ind: string;
  /** industry label */ il: string;
  /** team */ g: string;
  /** role family */ k: string;
  /** funding stage */ st: string;
  /** work arrangement */ w: string;
  /** place */ p: string;
  /** salary text */ s: string;
  /** salary unit */ su: string;
  /** salary for sorting, US dollars a year */ ss: number;
  /** years of experience */ y: string;
  /** search text */ q: string;
};

export type Block = { p?: string; h?: string; ul?: string[] };
export type RoleDetail = {
  about?: Block[];
  req?: string[];
  ben?: string[];
  steps?: string[];
  eq?: string;
  size?: string;
  web?: string;
  type?: string;
  n?: number;
};

export const ROLES: Role[] = rolesFile.data as Role[];
export const DETAILS: Record<string, RoleDetail> = detailsFile.data as Record<string, RoleDetail>;

// The role data comes from a Google Sheet snapshot. Fail the build rather than publish anything unexpected:
// ids end up in URLs and redirect patterns, links end up in href and src.
for (const r of ROLES) {
  if (!/^HS-\d+$/.test(r.id)) throw new Error(`roles.json: unexpected role id ${JSON.stringify(r.id)}`);
  if (r.l && !/^https:\/\//.test(r.l)) throw new Error(`roles.json: logo for ${r.id} is not an https URL`);
  const web = DETAILS[r.id]?.web;
  if (web && !/^https?:\/\//.test(web)) throw new Error(`role-details.json: website for ${r.id} is not an http(s) URL`);
}

/** "Written by ... on 2026-12-05." → "5 December 2026" */
export const ASOF = (() => {
  const m = /on (\d{4})-(\d{2})-(\d{2})/.exec(rolesFile._source);
  if (!m) return "today";
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
})();
export const SNAPSHOT_DATE = /on (\d{4}-\d{2}-\d{2})/.exec(rolesFile._source)?.[1] ?? "2026-12-05";

/** (low, high) in thousands of US dollars a year, or null. */
export function pay(r: Role): [number, number] | null {
  if (r.su !== "/year" || !r.s?.startsWith("$")) return null;
  const nums = [...r.s.matchAll(/\$(\d+(?:\.\d+)?)k/g)].map((m) => parseFloat(m[1]));
  if (!nums.length) return null;
  return [Math.min(...nums), Math.max(...nums)];
}

/** Company names as written for the job board, without the legal tails. */
export const tidy = (name: string) =>
  name.replace(/\s*\((?:formerly|Formerly)[^)]*\)/, "").replace(/,?\s+(?:Inc\.?|Technologies, Inc\.)$/, "");

export const money = (k: number) => (k >= 1000 ? `$${(k / 1000).toFixed(1).replace(".0", "")}m` : `$${Math.round(k)}k`);

export const rolePay = (r: Role) => (r.s ? r.s + (r.su || "") : "");

export const FAMILY: Record<string, string> = {
  "Full-Stack": "Full-stack engineer", Backend: "Back-end engineer", AI: "AI engineer", Operations: "Operations",
  "Account Executive": "Account executive", Sales: "Sales", "FDE/Solutions": "Forward deployed engineer",
  Marketing: "Marketing", "Machine Learning": "ML engineer", "Customer Success": "Customer success",
  Frontend: "Front-end engineer", Design: "Designer", "Research Engineering": "Research engineer", Research: "Researcher",
  Hardware: "Hardware engineer", "Data Science": "Data scientist", "Product Management": "Product manager",
};
export const STAGES = ["Pre-seed", "Seed", "Series A", "Series B"];
export const EARLY = new Set(["Pre-seed", "Seed", "Series A"]);

export function region(r: Role) {
  if (r.w === "Remote") return "Remote";
  const p = r.p || "";
  if (/San Francisco|San Mateo|Palo Alto|Bay Area/.test(p)) return "San Francisco Bay Area";
  if (/New York|Brooklyn|Manhattan/.test(p)) return "New York";
  return "Elsewhere";
}

/** A Counter like Python's: insertion order kept, most_common sorts stably. */
export function count<T>(items: T[]): Map<T, number> {
  const m = new Map<T, number>();
  for (const x of items) m.set(x, (m.get(x) || 0) + 1);
  return m;
}
export const mostCommon = <T,>(m: Map<T, number>, n?: number) =>
  [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n ?? m.size);

/** Best-paid role of each company first, so no company fills a list. */
export function bestPerCompany(roles: Role[], limit: number) {
  const seen = new Set<string>();
  const out: Role[] = [];
  for (const r of [...roles].sort((a, b) => (b.ss || 0) - (a.ss || 0))) {
    if (seen.has(r.c)) continue;
    seen.add(r.c);
    out.push(r);
  }
  return out.slice(0, limit);
}

export function companies() {
  const by = new Map<string, { name: string; logo: string; n: number }>();
  for (const r of ROLES) {
    const c = by.get(r.c) || { name: r.c, logo: r.l, n: 0 };
    c.n += 1;
    by.set(r.c, c);
  }
  return [...by.values()].sort((a, b) => b.n - a.n);
}

export const roleById = (id: string) => ROLES.find((r) => r.id === decodeURIComponent(id));
