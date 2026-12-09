#!/usr/bin/env node
/*
 * Refresh the open roles from the public roles API.
 *
 *   npm run roles:refresh                  pull https://api.heroscouter.com/api/roles and rewrite src/data/
 *   npm run roles:refresh -- --from x.json use a saved copy of the API reply instead
 *   npm run roles:refresh -- --dry-run     transform and report, write nothing
 *
 * Writes src/data/roles.json (cards for lists, the board and charts) and src/data/role-details.json (the role pages).
 * Port of tools/make_hs_pages.py from the static site, so the data keeps the same shape. Only text survives from the
 * API's HTML, so nothing from the source markup can reach the page. Rebuild (npm run build) after refreshing.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Parser } from "htmlparser2";

const API = "https://api.heroscouter.com/api/roles";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src", "data");
const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");

const KEEP = ["id", "title", "company", "industry", "fundingStage", "companySize", "companyWebsite", "companyLogoUrl", "status",
  "workLocation", "location", "salaryMin", "salaryMax", "currency", "equityMin", "equityMax", "jobCategory", "employmentType", "yoe",
  "positions", "interviewStages", "responsibilities", "responsibilitiesHtml", "requirements", "benefits"];
const INDUSTRY = { "AI Tools": "AI", "AI Consulting": "AI", "B2B AI & SaaS": "AI", "Real-world AI": "AI", "Physical AI": "AI",
  FinTech: "Fintech", Fintech: "Fintech", Healthcare: "Healthcare", "Consumer Tech": "Consumer tech" };
const INDUSTRY_LABEL = { FinTech: "Fintech", "AI Tools": "AI tools", "Consumer Tech": "Consumer tech", Govtech: "Govtech",
  "Supply Chain": "Supply chain", "Property Tech": "Property tech", "Tech for Tech": "Developer tools", "Legal Tech": "Legal tech" };
const TEAM = { "Full-Stack": "Engineering", Backend: "Engineering", Frontend: "Engineering", Engineering: "Engineering",
  "FDE/Solutions": "Engineering", AI: "Engineering", "Machine Learning": "Engineering", "Research Engineering": "Engineering",
  Research: "Engineering", "Account Executive": "Go-to-market", Sales: "Go-to-market", Marketing: "Go-to-market",
  "Customer Success": "Go-to-market", Operations: "Operations", Legal: "Operations", Design: "Product & design",
  "Product Management": "Product & design" };
const COUNTRY = { US: "United States", IN: "India", BR: "Brazil" };
const PIPELINE_ONLY = new Set(["new lead", "reached out", "replied", "application review"]);

const squash = (s) => String(s ?? "").split(/\s+/).filter(Boolean).join(" ");
const g = (n) => String(Number(n.toPrecision(6)));

function cleanTitle(t) {
  t = squash(t);
  const m = /^(REMOTE|LATAM|INDIA)\s+(.+)$/.exec(t);
  if (m) t = m[2] + { REMOTE: "", LATAM: " (LATAM)", INDIA: " (India)" }[m[1]];
  return t;
}

function place(loc) {
  loc = String(loc ?? "").trim();
  const m = /^([A-Z]{2})-([A-Z0-9]{2})-(.+)$/.exec(loc);
  if (m) {
    const [, cc, region, city0] = m;
    const city = city0 === "New York City" ? "New York" : city0;
    return `${city}, ${cc === "US" ? region : COUNTRY[cc] ?? cc}`;
  }
  if (COUNTRY[loc]) return COUNTRY[loc];
  return loc === "San Francisco" ? "San Francisco, CA" : loc;
}

const short = (v, cur) =>
  cur === "₹" ? (v >= 1e7 ? `${g(Math.round(v / 1e6) / 10)}Cr` : `${g(Math.round(v / 1e4) / 10)}L`) : v >= 1000 ? `${g(Math.round(v / 100) / 10)}k` : g(v);

function money(lo, hi, cur) {
  lo = lo || hi || 0;
  hi = hi || lo || 0;
  const monthly = cur === "$" && hi < 20000; // LATAM and contract roles quote a monthly figure
  const text = lo === hi ? cur + short(lo, cur) : `${cur}${short(lo, cur)} – ${cur}${short(hi, cur)}`;
  const annualUsd = (hi * (monthly ? 12 : 1)) / (cur === "₹" ? 85 : 1);
  return [text, monthly ? "/month" : "/year", Math.round(annualUsd)];
}

function paragraphs(text, limit = 430) {
  const out = [];
  let cur = "";
  for (const sentence of squash(text).split(/(?<=[.!?])\s+(?=[A-Z"'(])/)) {
    if (cur && cur.length + sentence.length > limit) {
      out.push(cur);
      cur = sentence;
    } else cur = (cur + " " + sentence).trim();
  }
  if (cur) out.push(cur);
  return out;
}

/** A role description → plain blocks {h}, {p}, {ul}. A paragraph that is all bold is a heading. */
function blocks(markup, fallback) {
  const out = [];
  let buf = "", strong = "", items = null, depth = 0, inStrong = false;
  const flush = (kind = "p") => {
    const t = squash(buf), s = squash(strong);
    buf = "";
    strong = "";
    if (!t) return;
    if (items) items.push(t);
    else if (kind === "h" || (t === s && t.length < 90)) out.push({ h: t.replace(/:+$/, "") });
    else out.push({ p: t });
  };
  const p = new Parser(
    {
      onopentag(tag) {
        if (["h1", "h2", "h3", "h4", "p", "blockquote", "li", "br"].includes(tag)) flush();
        else if (tag === "ul" || tag === "ol") {
          flush();
          if (!items) items = [];
          depth += 1;
        } else if (tag === "strong" || tag === "b") inStrong = true;
      },
      onclosetag(tag) {
        if (["h1", "h2", "h3", "h4"].includes(tag)) flush("h");
        else if (["p", "blockquote", "li"].includes(tag)) flush();
        else if (tag === "ul" || tag === "ol") {
          flush();
          depth -= 1;
          if (depth <= 0 && items) {
            if (items.length) out.push({ ul: items });
            items = null;
            depth = 0;
          }
        } else if (tag === "strong" || tag === "b") inStrong = false;
      },
      ontext(data) {
        buf += data;
        if (inStrong) strong += data;
      },
    },
    { decodeEntities: true },
  );
  p.write(markup || "");
  p.end();
  flush();
  if (items?.length) out.push({ ul: items });
  return out.length ? out : paragraphs(fallback).map((x) => ({ p: x }));
}

const pipes = (text) => String(text ?? "").split("|").map((x) => x.trim()).filter(Boolean);
/** Only http(s) links reach the page. */
const httpUrl = (u) => (/^https?:\/\//i.test(String(u ?? "").trim()) ? String(u).trim() : "");

async function load() {
  const from = args.includes("--from") ? args[args.indexOf("--from") + 1] : null;
  if (from) return { raw: JSON.parse(fs.readFileSync(from, "utf8")), source: API };
  const res = await fetch(API, { headers: { "User-Agent": "heroscouter-site-build" }, signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`${API} answered ${res.status}`);
  return { raw: await res.json(), source: API };
}

const { raw, source } = await load();
const list = Array.isArray(raw) ? raw : raw.data ?? raw.roles ?? [];
const active = list.filter((r) => r.status === "Active").map((r) => Object.fromEntries(KEEP.map((k) => [k, r[k] ?? null])));
const cards = [];
const details = {};
for (const r of active) {
  const title = cleanTitle(r.title);
  if (/\btester job\b/i.test(title)) continue; // a test record in the live data
  const [s, su, ss] = money(r.salaryMin, r.salaryMax, r.currency || "$");
  const category = String(r.jobCategory ?? "").trim();
  const industry = String(r.industry ?? "").trim();
  const card = {
    id: String(r.id), t: title, c: squash(r.company), l: httpUrl(r.companyLogoUrl),
    ind: INDUSTRY[industry] ?? "Other", il: INDUSTRY_LABEL[industry] ?? industry,
    g: TEAM[category] ?? "Operations", k: category, st: r.fundingStage || "", w: r.workLocation || "", p: place(r.location),
    s, su, ss, y: squash(String(r.yoe ?? "").replace("years", "Years")),
  };
  card.q = [card.t, card.c, card.il, card.ind, card.g, card.k, card.p, card.w, card.st].join(" ").toLowerCase();
  cards.push(card);
  const lo = r.equityMin, hi = r.equityMax;
  const eq = !hi ? "" : !lo || lo === hi ? `${g(hi)}%` : `${g(lo)}% – ${g(hi)}%`;
  details[card.id] = {
    about: blocks(r.responsibilitiesHtml, r.responsibilities), req: pipes(r.requirements), ben: pipes(r.benefits),
    steps: pipes(r.interviewStages).filter((x) => !PIPELINE_ONLY.has(x.toLowerCase())),
    eq, size: r.companySize || "", web: httpUrl(r.companyWebsite), type: String(r.employmentType ?? "").replace("Full-time", "Full-Time"),
    n: r.positions || 1,
  };
}

const today = new Date().toISOString().slice(0, 10);
const head = `Written by scripts/refresh-roles.mjs from ${source} on ${today}. Do not edit by hand.`;
const companies = new Set(cards.map((c) => c.c)).size;
console.log(`${cards.length} open roles at ${companies} companies`);
if (!cards.length) {
  console.error("No open roles in the reply; nothing written.");
  process.exit(1);
}
if (DRY) {
  console.log("dry run: nothing written. First card:", JSON.stringify(cards[0]).slice(0, 300));
} else {
  fs.writeFileSync(path.join(OUT, "roles.json"), JSON.stringify({ _source: head, data: cards }));
  fs.writeFileSync(path.join(OUT, "role-details.json"), JSON.stringify({ _source: head, data: details }));
  console.log("wrote src/data/roles.json and src/data/role-details.json. Run npm run build to publish them.");
}
