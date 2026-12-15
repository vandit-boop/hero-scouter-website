#!/usr/bin/env node
/*
 * Refresh the live roles from the "🌐 Live roles - Heroscouter website" Google Sheet.
 *
 *   npm run roles:refresh                  download the sheet tab and rewrite src/data/ if anything changed
 *   npm run roles:refresh -- --from x.csv  use a saved CSV export of the tab instead
 *   npm run roles:refresh -- --dry-run     transform and report, write nothing
 *
 * A role goes on the site when its "Public Status" is Active (and "Show Publicly" is not FALSE, where the tab has it).
 * Columns are found by their header name, so they can be moved around. The sheet must stay viewable by anyone with
 * the link: the tab is read as a CSV export, with no Google key. ROLES_SHEET_ID and ROLES_SHEET_GID point it at
 * another sheet or tab.
 *
 * Writes src/data/roles.json (cards for lists, the board, counts and charts) and src/data/role-details.json (the role
 * pages), only when the roles changed. .github/workflows/refresh-roles.yml runs this twice a day and commits the
 * result, and the push makes Vercel rebuild the site. Only text survives from the sheet's HTML, so nothing from the
 * source markup can reach the page; rows with a bad id are skipped and bad links are dropped.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Parser } from "htmlparser2";

const SHEET_ID = process.env.ROLES_SHEET_ID || "15ZSo4_vMTkL2zy8wwwVvKHUPDfA4ql-AdFN10xk9r2U";
const SHEET_GID = process.env.ROLES_SHEET_GID || "923613847"; // the "Website connection" tab
const SHEET = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${SHEET_GID}`;
const SOURCE = "the Live roles Google Sheet";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "src", "data");
const args = process.argv.slice(2);
const DRY = args.includes("--dry-run");

/** Sheet header → the field name the transforms below use. The first column with a header wins. */
const COLUMNS = {
  "HS Role ID": "id", Title: "title", Company: "company", Industry: "industry", "Funding Stage": "fundingStage",
  "Company Size": "companySize", "Company Website": "companyWebsite", "Company Logo URL": "companyLogoUrl",
  "Public Status": "status", "Show Publicly": "showPublicly", "Work Location Type": "workLocation", Location: "location",
  "Salary Min": "salaryMin", "Salary Max": "salaryMax", Currency: "currency", "Equity Min": "equityMin", "Equity Max": "equityMax",
  "Job Category": "jobCategory", "Employment Type": "employmentType", YOE: "yoe", Positions: "positions",
  "Interview Stages": "interviewStages", Responsibilities: "responsibilities", "Responsibilities HTML": "responsibilitiesHtml",
  Requirements: "requirements", Benefits: "benefits",
};
const REQUIRED = ["HS Role ID", "Title", "Company", "Public Status"];
const INDUSTRY = { "AI Tools": "AI", "AI Consulting": "AI", "B2B AI & SaaS": "AI", "Real-world AI": "AI", "Physical AI": "AI",
  FinTech: "Fintech", Fintech: "Fintech", Healthcare: "Healthcare", "Consumer Tech": "Consumer tech" };
const INDUSTRY_LABEL = { FinTech: "Fintech", "AI Tools": "AI tools", "Consumer Tech": "Consumer tech", Govtech: "Govtech",
  "Supply Chain": "Supply chain", "Property Tech": "Property tech", "Tech for Tech": "Developer tools", "Legal Tech": "Legal tech" };
const TEAM = { "Full-Stack": "Engineering", Backend: "Engineering", Frontend: "Engineering", Engineering: "Engineering",
  "FDE/Solutions": "Engineering", AI: "Engineering", "Machine Learning": "Engineering", "Research Engineering": "Engineering",
  Research: "Engineering", Hardware: "Engineering", "Data Science": "Engineering", "Account Executive": "Go-to-market", Sales: "Go-to-market", Marketing: "Go-to-market",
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
const httpUrl = (u) => (/^https?:\/\/[^\s"'<>]+$/i.test(String(u ?? "").trim()) ? String(u).trim() : "");
/** Logos load inside the page, so they must be https. */
const httpsUrl = (u) => (/^https:\/\//i.test(httpUrl(u)) ? httpUrl(u) : "");

/** RFC 4180 CSV: quoted fields may hold commas, quotes ("") and line breaks. */
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += ch;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

async function load() {
  const from = args.includes("--from") ? args[args.indexOf("--from") + 1] : null;
  if (from) return fs.readFileSync(from, "utf8");
  const res = await fetch(SHEET, { headers: { "User-Agent": "heroscouter-site-build" }, redirect: "follow", signal: AbortSignal.timeout(60000) });
  const type = res.headers.get("content-type") || "";
  // A sheet that is no longer shared answers with a Google sign-in page, not an error code.
  if (!res.ok || !type.includes("text/csv")) throw new Error(`The roles sheet answered ${res.status} ${type}. Is it still viewable by anyone with the link?`);
  return await res.text();
}

const [header, ...body] = parseCsv((await load()).replace(/^\uFEFF/, ""));
const at = {};
header.forEach((h, i) => {
  const key = COLUMNS[h.trim()];
  if (key && !(key in at)) at[key] = i;
});
const missing = REQUIRED.filter((h) => !(COLUMNS[h] in at));
if (missing.length) {
  console.error(`The roles sheet has no ${missing.join(", ")} column. Nothing written.`);
  process.exit(1);
}
const num = (v) => {
  const n = Number(String(v ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : null;
};
const rows = body.map((cells) => Object.fromEntries(Object.entries(at).map(([k, i]) => [k, (cells[i] ?? "").trim()])));
const active = rows.filter((r) => r.status.toLowerCase() === "active" && (r.showPublicly ?? "").toUpperCase() !== "FALSE");

const cards = [];
const details = {};
const seen = new Set();
for (const r of active) {
  const id = r.id.toUpperCase();
  const title = cleanTitle(r.title);
  if (!/^HS-\d+$/.test(id)) {
    console.warn(`skipped a row with role id ${JSON.stringify(r.id)} (${title}): ids look like HS-123`);
    continue;
  }
  if (seen.has(id)) {
    console.warn(`skipped a second row for ${id}`);
    continue;
  }
  if (!title || !r.company) {
    console.warn(`skipped ${id}: no title or company`);
    continue;
  }
  if (/\btester job\b/i.test(title)) continue; // a test record in the live data
  seen.add(id);
  r.salaryMin = num(r.salaryMin);
  r.salaryMax = num(r.salaryMax);
  r.equityMin = num(r.equityMin);
  r.equityMax = num(r.equityMax);
  r.positions = num(r.positions);
  // "600" for $600k: nobody hires at under 1,000 a month or a year, so small figures are shorthand for thousands.
  if (r.currency !== "₹" && Math.max(r.salaryMin || 0, r.salaryMax || 0) < 1000) {
    if (r.salaryMin) r.salaryMin *= 1000;
    if (r.salaryMax) r.salaryMax *= 1000;
  }
  const [s, su, ss] = money(r.salaryMin, r.salaryMax, r.currency || "$");
  const category = String(r.jobCategory ?? "").trim();
  const industry = String(r.industry ?? "").trim();
  const card = {
    id, t: title, c: squash(r.company), l: httpsUrl(r.companyLogoUrl),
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

const companies = new Set(cards.map((c) => c.c)).size;
console.log(`${cards.length} live roles at ${companies} companies (${rows.length} rows in the sheet)`);
if (!cards.length) {
  // Most likely a broken sheet or a filter left on; keep what the site shows now.
  console.error("No live roles in the sheet; nothing written.");
  process.exit(1);
}
const read = (f) => {
  try {
    return JSON.parse(fs.readFileSync(path.join(OUT, f), "utf8")).data;
  } catch {
    return null;
  }
};
const same = JSON.stringify(read("roles.json")) === JSON.stringify(cards) && JSON.stringify(read("role-details.json")) === JSON.stringify(details);
const today = new Date().toISOString().slice(0, 10);
const head = `Written by scripts/refresh-roles.mjs from ${SOURCE} on ${today}. Do not edit by hand.`;
if (DRY) {
  console.log(`dry run: nothing written${same ? " (no changes)" : ""}. First card:`, JSON.stringify(cards[0]).slice(0, 300));
} else if (same) {
  console.log("No changes since the last refresh; nothing written.");
} else {
  fs.writeFileSync(path.join(OUT, "roles.json"), JSON.stringify({ _source: head, data: cards }));
  fs.writeFileSync(path.join(OUT, "role-details.json"), JSON.stringify({ _source: head, data: details }));
  console.log("wrote src/data/roles.json and src/data/role-details.json. Run npm run build to publish them.");
}
