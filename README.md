# Hero Scouter website (Next.js)

The full Hero Scouter site rebuilt in Next.js 16: the company home page, how it works, six "Hire for" pages, pricing,
about, book a call, candidates, recruiters, the roles board with one page per live role, the blog with its posts,
privacy, terms and the 404 page. 120 pages, all prerendered as static HTML.

It is a port of the static site in `../Hero Website Inspiration/hero-scouter-template/hero-scouter-site/`: same design
system, same copy, same sections, same animations. Measured side by side at 1280 px and 375 px wide, every page's
sections have the same heights as the static version.

## Run it

Needs Node 20.9 or newer (Node 22 recommended; this Mac has one at `~/.local/node22`).

```bash
export PATH="$HOME/.local/node22/bin:$PATH"   # only on this Mac, where the system Node is 18
npm install
npm run dev        # http://localhost:3000, live reload
npm run check      # type check + lint + production build
npm run build && npm start   # the production build on http://localhost:3000
```

## Put it online (Vercel)

1. Push this folder to a GitHub repository and import it in Vercel (framework: Next.js, no settings to change).
2. Add the environment variables from `.env.example` in Vercel → Settings → Environment Variables.
   **Set `LEAD_WEBHOOK_URL` before launch**, or form submissions are only written to the server log.
3. Point heroscouter.com at the Vercel project. Old URLs (`/companies`, `role-hs-008.html`, `hire-ai.html`,
   `job.html?id=…`, `blog-….html`) redirect to the new ones.

Preview deployments and any address other than https://heroscouter.com send `Disallow: /` in robots.txt, so only
production is indexed.

## Everyday changes

| To change | Edit |
|---|---|
| Roles and the counts on every page | Edit the **Live roles - Heroscouter website** Google Sheet ("Website connection" tab). A role is shown when its *Public Status* is `Active`. The site picks changes up at 09:00 and 21:00 India time; to publish sooner, open the repository's **Actions** tab → *Refresh roles from the sheet* → **Run workflow**. `npm run roles:refresh` does the same locally. The sheet must stay viewable by anyone with the link. |
| A page's copy or sections | `src/app/<page>/page.tsx` (home is `src/app/page.tsx`) |
| The six "Hire for" pages | copy in `src/lib/landings.tsx`, layout in `src/app/hire/[slug]/page.tsx` |
| Blog posts | `src/data/posts.json` |
| Navbar, footer, book-a-call dialog, buttons | `src/components/shell.tsx` |
| Closing call-to-action band, FAQ item, headings | `src/components/blocks.tsx` |
| Charts and role lists | `src/components/data.tsx`, figures in `src/lib/market.tsx` |
| Colours, spacing, type, components | `src/styles/tokens.css`, `src/styles/components.css` (the design system, unchanged) |
| Photographs | `src/components/photo.tsx` (files in `src/assets/photos/`) |
| Email, calendar link, site address | `src/lib/site.ts` and `.env` |

## Founder shortlist pages (`/shortlist/…`)

Campaign pages for links shared in communities ("Founders hiring FDEs in SF…"). Phone first.

| Step | Where | What happens |
|---|---|---|
| 1. Land | `/shortlist/<slug>` | One-line promise, then masked profile cards straight away: score ring, badges, masked employers, highlights. Filter chips (All / Scouter Heroes / Can start soon). |
| 2. Look closer | `/shortlist/<slug>/<id>` | The masked resume: who, the animated Hero Scouter confidence card (ring, four signals, what it rests on), the recruiter's note, experience with employers and school masked, practical facts, and what the call unlocks. |
| 3. Always in reach | the dock, on both | Fixed bottom bar: the candidate or the founder's picks on the left, the one action on the right ("Meet them", "Meet these 2", "Meet #2041"). Picks are kept in the browser. |
| 4. Ask | the form sheet | Two steps, two fields each (name, work email; company, two one-tap questions). Then the calendar. |
| 5. Capture | `/api/lead`, kind `founder` | Checked, then appended to a Google Sheet: name, email, company, candidates asked for, timing, headcount, campaign, page, UTM tags. |

- **Pages are generated:** `node --env-file=.env.local scripts/build-shortlists.mjs` reads the candidate sheet and `data/masked-profiles.json`
  (one masked profile per submission id, written from the resume) and writes `src/data/shortlists.json`: every role in
  every place with at least 3 candidates. Roles, metros, the minimum and how many each page shows are at the top of the
  script. `SHORTLIST-PAGES.md` lists the pages. `src/data/shortlists.json` is sent to the browser, so it must never
  contain a name, employer, school or LinkedIn URL.
- **Scores are resume-based.** Nobody on these pages has been interviewed, and the pages say so. Do not add interview,
  availability or pay claims unless they are true for that candidate.
- **Approval:** `APPROVED` in the script is `true`. Set it to `false` to put a preview notice on every page and keep the pages out of search.
- **`sample: true`** shows a "sample profiles" notice and keeps the campaign out of search engines. Profile pages are
  always `noindex`. Set it to `false` when the profiles are real.
- **Google Sheet:** follow the steps at the top of `scripts/founder-leads-sheet.gs`, then set
  `FOUNDER_SHEET_WEBHOOK_URL` and `FOUNDER_SHEET_SECRET`. Until then founder leads are only written to the server log.
- **Tracking a post:** add `?utm_source=slack&utm_campaign=fde-sf` (any values) to the link; they are saved with the lead.
- Code: pages in `src/app/shortlist/`, components in `src/components/shortlist/`, styles in `src/styles/shortlist.css`.

## How it is built, and why

**Speed**
- Every page is static HTML served from the CDN; there is no server work per visit except the lead form.
- Page markup is React Server Components: it ships no JavaScript of its own. The only client code is one small
  behaviour module (`src/lib/behaviors.ts`) for dialogs, menus, the typed headline, counters, the role board,
  the fee calculator and the lead forms.
- Reveal animations start from a 1 KB inline script before React loads (`src/lib/motion-script.ts`), so the hero
  is never held back waiting for JavaScript. They are CSS transitions from the design system: no animation library,
  nothing to download. Everything is still shown, without motion, under "reduce motion" or with JavaScript off.
- Photographs go through `next/image`: resized per screen, served as AVIF/WebP, lazy below the fold; the hero
  photo is preloaded with high priority.
- Fonts (Plus Jakarta Sans, Geist Mono) are self-hosted by `next/font` with size-matched fallbacks, so text does
  not jump when they arrive.
- Lighthouse, mobile, slow-4G simulation, against the production build on this Mac: Performance 95–96,
  Best Practices 100, SEO 100, Accessibility 100 (96 on the home page, see below), layout shift 0.

**SEO**
- Each page has its own title, description, canonical URL, Open Graph and Twitter card.
- `sitemap.xml` (114 URLs) and `robots.txt` are generated from the same data as the pages.
- Structured data: Organization and WebSite on every page, `JobPosting` on each role page (eligible for Google's
  job search), `BlogPosting` on posts, breadcrumbs on roles and posts.
- Charts, role lists and counts are rendered into the HTML, so search engines see them.
- Unknown URLs return a real 404.

**Security**
- Headers on every response: Content-Security-Policy, HSTS, `X-Frame-Options: DENY`, `nosniff`,
  `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. No `X-Powered-By`.
- The CSP allows inline scripts because the pages are prerendered (a per-request nonce would make every page
  dynamic); everything else is restricted to this site, and there are no third-party scripts at all.
- The lead endpoint (`src/app/api/lead/route.ts`) accepts only known fields with length limits, checks the email,
  rejects other origins, caps body size, rate-limits per IP, and has a honeypot field against bots. It stores
  nothing itself; it forwards to `LEAD_WEBHOOK_URL` (with `LEAD_WEBHOOK_SECRET` as a bearer token, if set). Fields that a
  spreadsheet would treat as formulas are neutralised; LinkedIn links must be linkedin.com addresses.
- The build fails if the role data contains an unexpected id or a non-http link, or if a blog post contains scripts,
  event handlers, frames or `javascript:` links.
- The per-instance rate limit is best effort. For a hard limit, add a Vercel Firewall rate-limit rule on `/api/lead`.
- If the calendar moves off calendly.com, update `form-action` in `next.config.ts` too.
- Links from the role data must be `http(s)`; role and post text is rendered as text, never as markup.

## Before launch

- **Testimonials** on the home page are placeholders ("Client quote goes here"). Replace with real clients, with
  their permission.
- **Claims** on the home page ("10× cheaper", "2× faster", "first profile within the hour"): confirm what each is
  measured against. With a flat 20% fee (the same as the most common agency fee), "10× cheaper" cannot rest on the fee;
  the site now argues cost through the empty seat (the pricing calculator), but the 10× figure itself still needs a basis.
- **Copy rules from the 2026-12-09 review**: no "open" for roles (use "searches we're running" / "on our radar"), no
  day-90 or payment-term framing, one flat 20% fee, FDE and GTM abbreviated together. Recruiter commission timing on the
  recruiters page is about recruiters' pay and was kept.
- **Fee wording**: the site says "20% of the hire's first-year base salary". Confirm "first-year base" is the basis.
- **Blog covers** are loaded from the current heroscouter.com (`/assets/…`). Copy them into this project before the
  domain moves here, or they will break.
- **`LEAD_WEBHOOK_URL`** must be set in production, and the receiving API should require `LEAD_WEBHOOK_SECRET`.
- The booking link is a personal Calendly page; consider a company account (`NEXT_PUBLIC_CALENDAR_URL`).
- The home page's scroll-lit statement starts its words in light grey and lights them as you scroll; automated
  contrast checks flag the unlit state (that is the 96 above). Darken `.hs-lit` in `components.css` if you prefer.
