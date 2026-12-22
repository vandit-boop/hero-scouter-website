#!/usr/bin/env node
/*
 * Builds every founder shortlist page ("Founders looking for [role] in [location]") from two inputs:
 *   1. the candidate sheet (CSV export): submission id, city, country. Names and links in it are never copied.
 *   2. data/masked-profiles.json: one masked profile per submission id, written from the resume
 *      (no names, employers or schools; see README "Founder shortlist pages").
 *
 *   node --env-file=.env.local scripts/build-shortlists.mjs   reads the sheet's CSV export (CANDIDATE_SHEET_CSV_URL)
 *   node scripts/build-shortlists.mjs candidates.csv  reads a local CSV
 *
 * Writes src/data/shortlists.json. A candidate joins every role the resume shows, and every place they belong to
 * (metro, country, and the role-only page). To change a grouping, edit ROLES or METROS and run this again.
 */
import { readFileSync, writeFileSync } from "node:fs";

// The sheet holds names and resume links, so its address is kept out of this (public) repository: set it in .env.local.
const SHEET = process.env.CANDIDATE_SHEET_CSV_URL;
const MASKED = new URL("../data/masked-profiles.json", import.meta.url);
const OUT = new URL("../src/data/shortlists.json", import.meta.url);
const MIN = 3; // a page with fewer candidates than this is not worth posting
const SHOWN = 24; // a page lists its strongest candidates, not all 180
const HERO_SHARE = 0.12; // the top share of the whole pool that carries "Scouter Hero"
const APPROVED = true; // false: every page shows "Preview · not approved for sharing yet" and is kept out of search

const ENGINEERING = ["software-engineers", "full-stack-engineers", "ai-engineers", "ml-engineers", "founding-engineers", "fdes", "backend-infra-engineers", "security-engineers", "data-engineers", "engineering-leaders"];
const GTM = ["account-executives", "marketing-growth"];
const ROLES = [
  { slug: "engineers", name: "Engineer", plural: "Engineers", short: "Engineer", shortPlural: "Engineers", any: ENGINEERING },
  { slug: "software-engineers", name: "Software Engineer", plural: "Software Engineers", short: "SWE", shortPlural: "Software Engineers" },
  { slug: "full-stack-engineers", name: "Full-Stack Engineer", plural: "Full-Stack Engineers", short: "Full-stack", shortPlural: "Full-Stack Engineers" },
  { slug: "ai-engineers", name: "AI Engineer", plural: "AI Engineers", short: "AI Eng", shortPlural: "AI Engineers" },
  { slug: "ml-engineers", name: "Machine Learning Engineer", plural: "Machine Learning Engineers", short: "ML Eng", shortPlural: "ML Engineers" },
  { slug: "founding-engineers", name: "Founding Engineer", plural: "Founding Engineers", short: "Founding", shortPlural: "Founding Engineers" },
  { slug: "fdes", name: "Forward Deployed Engineer", plural: "Forward Deployed Engineers", short: "FDE", shortPlural: "FDEs" },
  { slug: "backend-infra-engineers", name: "Backend & Infrastructure Engineer", plural: "Backend & Infrastructure Engineers", short: "Backend", shortPlural: "Backend Engineers" },
  { slug: "security-engineers", name: "Security Engineer", plural: "Security Engineers", short: "Security", shortPlural: "Security Engineers" },
  { slug: "data-engineers", name: "Data Engineer & Scientist", plural: "Data Engineers & Scientists", short: "Data", shortPlural: "Data people" },
  { slug: "engineering-leaders", name: "Engineering Leader", plural: "Engineering Leaders", short: "Eng lead", shortPlural: "Engineering Leaders" },
  { slug: "gtm", name: "GTM hire", plural: "GTM hires", short: "GTM", shortPlural: "GTM hires", any: GTM },
  { slug: "account-executives", name: "Account Executive", plural: "Account Executives", short: "AE", shortPlural: "AEs" },
  { slug: "marketing-growth", name: "Marketing & Growth hire", plural: "Marketing & Growth hires", short: "Growth", shortPlural: "Marketers" },
  { slug: "product-managers", name: "Product Manager", plural: "Product Managers", short: "PM", shortPlural: "PMs" },
  { slug: "operations", name: "Operations hire", plural: "Operations hires", short: "Ops", shortPlural: "Ops hires" },
];

/* A metro is matched on the City column; its country follows from it, because the Country column is sometimes
   wrong (an "sf" row marked India). `label` is what a profile shows as its location: never the exact town. */
const METROS = [
  { slug: "san-francisco", name: "San Francisco", short: "SF", label: "SF Bay Area", country: "United States",
    test: (c) => /^sf$|san francisco|bay area|san jose|san mateo|redwood city|santa clara|cupertino|oakland|berkeley|palo alto|san ramon/.test(c) },
  { slug: "new-york", name: "New York", short: "NYC", label: "New York", country: "United States", test: (c) => /^ny$|^nyc$|new york|brooklyn|queens/.test(c) },
  { slug: "los-angeles", name: "Los Angeles", short: "LA", label: "Los Angeles", country: "United States", test: (c) => /los angeles/.test(c) },
  { slug: "bengaluru", name: "Bengaluru", short: "Bengaluru", label: "Bengaluru", country: "India", test: (c) => /bengaluru|bangalore/.test(c) },
  { slug: "mumbai", name: "Mumbai", short: "Mumbai", label: "Mumbai", country: "India", test: (c) => /mumbai|thane/.test(c) },
  { slug: "delhi", name: "Delhi NCR", short: "Delhi", label: "Delhi NCR", country: "India", test: (c) => /delhi|noida|gurgaon|gurugram/.test(c) },
];
const COUNTRIES = [
  { slug: "united-states", name: "the United States", short: "the US", match: "United States" },
  { slug: "india", name: "India", short: "India", match: "India" },
];
const PLACES = [...METROS, ...COUNTRIES, { slug: "anywhere", name: "", short: "" }];

const TAGS = {
  "ex-founder": { kind: "fast", label: "Ex-founder" },
  "early-stage": { kind: "fast", label: "Early-stage experience" },
  "big-tech": { kind: "plain", label: "Big Tech experience" },
  "people-manager": { kind: "plain", label: "Has managed a team" },
  "advanced-degree": { kind: "plain", label: "Advanced degree" },
};
const WEIGHT = { "Role fit": 0.3, Depth: 0.3, "Track record": 0.25, "Startup readiness": 0.15 };

function parseCsv(text) {
  const rows = [];
  let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") { row.push(cell); cell = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const source = process.argv[2];
if (!source && !SHEET) throw new Error("Give a CSV path, or set CANDIDATE_SHEET_CSV_URL to the sheet's CSV export address.");
const csv = source ? readFileSync(source, "utf8") : await (await fetch(SHEET)).text();
const [head, ...body] = parseCsv(csv);
const iId = head.indexOf("Submission ID"), iCity = head.indexOf("City"), iCountry = head.indexOf("Country");
const masked = JSON.parse(readFileSync(MASKED, "utf8"));
const iName = head.indexOf("Candidate Name"), iLinkedIn = head.indexOf("LinkedIn URL");

/* The same person sometimes submits twice. Their name and LinkedIn are read here only to spot that, and are not
   written anywhere; the latest submission wins. */
const person = (r) => [(r[iName] || "").trim().toLowerCase().replace(/\s+/g, " "), (r[iLinkedIn] || "").trim().toLowerCase().replace(/^https?:\/\/(www\.)?/, "").replace(/[?#].*$/, "").replace(/\/+$/, "")];
const latest = new Map();
for (const r of body) if (masked[(r[iId] || "").trim()]) for (const key of person(r)) if (key.length > 5) latest.set(key, (r[iId] || "").trim());
const superseded = (r) => person(r).some((key) => key.length > 5 && latest.get(key) !== (r[iId] || "").trim());

/* 1. One public profile per candidate that has a usable masked profile. */
const people = [];
for (const r of body) {
  const sub = (r[iId] || "").trim();
  const m = masked[sub];
  if (!m || m.flag === "thin" || m.flag === "not-a-resume" || !m.roles?.length || m.years < 1 || superseded(r)) continue;
  const city = (r[iCity] || "").trim().toLowerCase();
  const metro = METROS.find((x) => x.test(city));
  const countryName = metro ? metro.country : (r[iCountry] || "").trim();
  const country = COUNTRIES.find((x) => x.match === countryName);
  const signals = m.signals.map((s) => ({ label: s.label, score: Math.max(0, Math.min(100, Math.round(s.score))), note: s.note }));
  const confidence = Math.round(signals.reduce((sum, s) => sum + s.score * (WEIGHT[s.label] ?? 0.25), 0));
  const location = metro ? metro.label : country ? country.match : "Outside the US";
  const last = m.experience[0];
  people.push({
    sub, roles: m.roles, primary: m.roles[0], tags: m.tags || [],
    places: ["anywhere", ...(metro ? [metro.slug] : []), ...(country ? [country.slug] : [])],
    profile: {
      id: String(1000 + Number(sub.replace(/\D/g, ""))), // SUB-12 is shown as #1012
      title: m.title, years: m.years, location, confidence, verdict: m.verdict,
      badges: [], highlights: m.highlights.slice(0, 2), signals,
      basis: ["Resume read in full", "Work history as the candidate states it", "Not interviewed yet"],
      note: m.summary,
      experience: m.experience.slice(0, 4), education: (m.education || []).slice(0, 2), skills: m.skills.slice(0, 8),
      facts: [
        { label: "Experience", value: m.years === 1 ? "1 year" : `${m.years} years` },
        { label: "Based in", value: location },
        ...(last ? [{ label: "Most recent", value: last.company }] : []),
        ...(m.education?.[0] ? [{ label: "Education", value: m.education[0].degree }] : []),
      ],
    },
  });
}

/* 2. Badges. "Scouter Hero" goes to the top share of the whole pool, so it means the same on every page. */
const ranked = [...people].sort((a, b) => b.profile.confidence - a.profile.confidence);
const heroCut = ranked[Math.max(0, Math.ceil(ranked.length * HERO_SHARE) - 1)]?.profile.confidence ?? 101;
for (const p of people) {
  const badges = p.profile.confidence >= heroCut ? [{ kind: "hero", label: "Scouter Hero" }] : [];
  for (const [tag, badge] of Object.entries(TAGS)) if (p.tags.includes(tag)) badges.push(badge);
  p.profile.badges = badges.slice(0, 3);
}

/* 3. Campaigns: every role in every place with enough people. Someone whose main role is this one comes before
      someone for whom it is a second string; then by confidence. */
const today = new Date().toISOString().slice(0, 10);
const campaigns = [];
for (const role of ROLES) {
  const fits = (p) => (role.any ? p.roles.some((r) => role.any.includes(r)) : p.roles.includes(role.slug));
  const main = (p) => (role.any ? role.any.includes(p.primary) : p.primary === role.slug);
  const seen = new Set(); // the same people under a wider place would be the same page twice
  for (const place of PLACES) {
    const members = people.filter((p) => fits(p) && p.places.includes(place.slug))
      .sort((a, b) => main(b) - main(a) || b.profile.confidence - a.profile.confidence || a.sub.localeCompare(b.sub));
    const key = members.map((p) => p.sub).sort().join();
    if (members.length < MIN || seen.has(key)) continue;
    seen.add(key);
    campaigns.push({
      slug: place.slug === "anywhere" ? role.slug : `${role.slug}-${place.slug}`,
      sample: !APPROVED,
      role: role.name, rolePlural: role.plural, roleShort: role.short, roleShortPlural: role.shortPlural,
      city: place.name, cityShort: place.short,
      total: members.length, updated: today,
      candidates: members.slice(0, SHOWN).map((p) => p.profile.id),
    });
  }
}

const used = new Set(campaigns.flatMap((c) => c.candidates));
const profiles = Object.fromEntries(people.filter((p) => used.has(p.profile.id)).map((p) => [p.profile.id, p.profile]));
writeFileSync(OUT, JSON.stringify({
  _readme: "Generated by scripts/build-shortlists.mjs. Do not edit by hand. Profiles are MASKED: this file is shipped to the browser, so it must never hold a candidate's name, employer names, school names, LinkedIn URL or anything else that identifies them.",
  profiles, campaigns,
}, null, 1) + "\n");

console.log(`${people.length} candidates with a masked profile, ${Object.keys(profiles).length} shown on at least one page, ${campaigns.length} pages. Scouter Hero from confidence ${heroCut}.\n`);
for (const c of campaigns) console.log(String(c.total).padEnd(5) + c.slug.padEnd(44) + `Founders looking for ${c.rolePlural}${c.city ? " in " + c.city : ""}`);
