import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/*
 * Lead capture for the site's forms (company, candidate, recruiter) and the founder shortlist pages (founder).
 *
 * - With script, the form sends JSON here in the background and opens the calendar itself.
 * - Without script, the form posts here (urlencoded) and the visitor is sent on to the calendar (303).
 *
 * The lead is checked (known kind, known fields, length limits, honeypot, same origin, body size) and forwarded to
 * LEAD_WEBHOOK_URL, a server-only setting (e.g. https://api.heroscouter.com/api/submissions, which takes {kind, payload}).
 * If LEAD_WEBHOOK_SECRET is set it is sent as a bearer token, so the receiving end can refuse posts that skipped
 * these checks. Nothing is stored here. If LEAD_WEBHOOK_URL is missing the lead is only logged, so set it before launch.
 */

// field → max length. Multi-line fields are marked; all others lose line breaks.
const FIELDS: Record<string, Record<string, number>> = {
  company: { fullName: 120, companyName: 160, workEmail: 200, roles: 2000, website: 0 },
  candidate: { fullName: 120, email: 200, linkedin: 300, compensation: 120, currentRole: 300, lookingFor: 2000, role: 300, website: 0 },
  recruiter: { fullName: 120, email: 200, linkedin: 300, bandwidth: 60, experience: 60, specialism: 300, website: 0 },
  // the /shortlist pages: who the founder is, which masked profiles they asked for, and where they came from
  founder: {
    fullName: 120, workEmail: 200, companyName: 160, timeline: 40, headcount: 20,
    campaign: 80, candidates: 300, page: 200, utmSource: 80, utmMedium: 80, utmCampaign: 120, website: 0,
  },
};
const MULTILINE = new Set(["roles", "lookingFor", "specialism"]);
const MAX_BODY = 16 * 1024;

// Best-effort per-instance rate limit: 8 submissions per IP per 10 minutes. For a hard limit across instances add a
// Vercel WAF rate-limit rule on /api/lead.
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.delete(ip);
  hits.set(ip, recent); // re-insert so Map order is least recently seen first
  while (hits.size > 5000) hits.delete(hits.keys().next().value!); // evict the oldest, never reset everyone
  return recent.length > 8;
}

/** The client address as the platform saw it. x-forwarded-for's first entry is client-controlled, so it is a last resort. */
function clientIp(req: Request) {
  const h = req.headers;
  return (
    h.get("x-vercel-forwarded-for")?.split(",")[0].trim() ||
    h.get("x-real-ip")?.trim() ||
    h.get("x-forwarded-for")?.split(",").pop()?.trim() ||
    "unknown"
  );
}

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true; // browsers always send Origin on POST; non-browser clients are rate-limited and validated
  try {
    const host = new URL(origin).host;
    return host === new URL(SITE.url).host || host === new URL(req.url).host;
  } catch {
    return false; // "null" and malformed origins
  }
}

/** Text that a spreadsheet would run as a formula gets a leading apostrophe. */
const noFormula = (v: string) => (/^[=+\-@\t\r]/.test(v) ? "'" + v : v);

function clean(kind: string, raw: Record<string, unknown>) {
  const allowed = FIELDS[kind];
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw)) {
    if (!Object.hasOwn(allowed, k) || k === "website" || typeof v !== "string") continue;
    let value = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
    if (!MULTILINE.has(k)) value = value.replace(/[\r\n]+/g, " ");
    value = value.trim();
    if (value) out[k] = noFormula(value.slice(0, allowed[k]));
  }
  return out;
}

const emailOk = (s?: string) => !!s && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const linkedinOk = (s?: string) => !s || /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/[^\s]*$/i.test(s);

export async function POST(req: Request) {
  const type = (req.headers.get("content-type") || "").toLowerCase();
  const isJson = type.startsWith("application/json");
  const isForm = type.startsWith("application/x-www-form-urlencoded");
  const reply = (ok: boolean, status = ok ? 200 : 400) =>
    isJson || !isForm ? NextResponse.json({ ok }, { status }) : NextResponse.redirect(ok ? SITE.calendarUrl : new URL("/book-a-call", SITE.url), 303);

  if (!isJson && !isForm) return reply(false, 415); // no multipart: nothing here takes files
  if (!sameOrigin(req)) return reply(false, 403);

  // A body without a declared length (chunked) is refused rather than buffered.
  const len = Number(req.headers.get("content-length"));
  if (!Number.isFinite(len) || len <= 0) return reply(false, 411);
  if (len > MAX_BODY) return reply(false, 413);

  if (limited(clientIp(req))) return reply(false, 429);

  let kind = "";
  let payload: Record<string, unknown> = {};
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return reply(false, 413);
    if (isJson) {
      const body = JSON.parse(text);
      kind = String(body?.kind || "");
      payload = body?.payload && typeof body.payload === "object" && !Array.isArray(body.payload) ? body.payload : {};
    } else {
      const form = new URLSearchParams(text);
      kind = form.get("kind") || "";
      payload = Object.fromEntries(form.entries());
    }
  } catch {
    return reply(false);
  }

  if (!Object.hasOwn(FIELDS, kind)) return reply(false);
  // honeypot filled: answer as if it worked, keep nothing
  if (typeof payload.website === "string" && payload.website.trim()) return reply(true);

  const data = clean(kind, payload);
  const email = data.workEmail || data.email;
  if (!data.fullName || !emailOk(email) || !linkedinOk(data.linkedin)) return reply(false, 422);

  // Founder leads go to the Google Sheet (FOUNDER_SHEET_WEBHOOK_URL, an Apps Script web app: scripts/founder-leads-sheet.gs)
  // when it is set; everything else, and founder leads without it, go to LEAD_WEBHOOK_URL.
  const sheet = kind === "founder" ? process.env.FOUNDER_SHEET_WEBHOOK_URL : undefined;
  const hook = sheet || process.env.LEAD_WEBHOOK_URL;
  if (hook) {
    // Apps Script cannot read request headers, so the sheet gets its secret in the body instead.
    const secret = sheet ? process.env.FOUNDER_SHEET_SECRET : process.env.LEAD_WEBHOOK_SECRET;
    try {
      const res = await fetch(hook, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(secret && !sheet ? { Authorization: `Bearer ${secret}` } : {}) },
        body: JSON.stringify({ kind, payload: data, source: "website", ...(sheet && secret ? { secret } : {}) }),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error(`[lead] webhook answered ${res.status} for a ${kind} lead`);
    } catch (err) {
      console.error(`[lead] webhook failed for a ${kind} lead:`, (err as Error).message);
    }
  } else {
    console.warn(`[lead] no webhook is set; a ${kind} lead was received and not forwarded.`);
  }
  return reply(true);
}
