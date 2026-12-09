import { Closing, Cta, Faq, Footer, Icon, Navbar, PageChrome, SITE, SplitHeading, css } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

/* Review of 2026-12-09: the model is one flat 20% fee, and the page no longer competes on payment terms (no day-90
   framing). The calculator counts what an empty seat costs while a role is unfilled. */

const PAGE: PageMeta & { path: string } = {
  path: "/pricing",
  title: "Pricing | One flat 20% fee | Hero Scouter",
  description:
    "One flat fee for every role: 20% of the hire's first-year base salary. Cheaper than an agency once you count the weeks a seat sits empty, because our searches start with people we already know.",
  audience: "company",
  nav: "pricing",
  tone: "plain",
  popup: 30,
};

export const metadata = pageMetadata(PAGE);

/** The calculator's starting values; the same sums run in src/lib/behaviors.ts as the sliders move. */
const CALC = { salary: 180, multiple: 2, weeks: 12, fee: 20, speedup: 2 };
const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
function sums(salaryK: number, multiple: number, weeks: number) {
  const salary = salaryK * 1000;
  const weekly = (salary * multiple) / 52;
  const fee = (salary * CALC.fee) / 100;
  const ourWeeks = weeks / CALC.speedup;
  return { salary, weekly, fee, ourWeeks, agency: weeks * weekly + fee, ours: ourWeeks * weekly + fee, saved: (weeks - ourWeeks) * weekly };
}

export default function PricingPage() {
  const d = sums(CALC.salary, CALC.multiple, CALC.weeks);
  return (
    <>
      {/* 1. Header. Template: Pricing, a centred header on the white page */}
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            Pricing
          </span>{" "}
          <SplitHeading as="h1" text={"One flat fee for every role"} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            20% of the hire&apos;s first-year base salary, the same for a founding engineer as for a head of sales. Confirmed in writing on
            the first call, before any work starts.
          </p>{" "}
          <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
            <Cta page={PAGE} label="Book a call" inverse />{" "}
            <a className="hs-btn hs-btn--ghost hs-btn--lg" href="#calculator">
              Count the cost of an empty seat
            </a>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. Three ways to hire through a firm. The template's pricing shell, used to compare models instead of plans */}
        <section className="hs-section" id="models" aria-label="Three ways to hire through a firm">
          <div className="hs-container">
            <div className="hs-shell hs-pricing" data-reveal="rise" suppressHydrationWarning>
              <article className="hs-card">
                <span className="hs-tag">Retained search</span>{" "}
                <div className="hs-price">
                  <span className="hs-price__value">~33%</span>
                  <span className="hs-body-sm hs-muted">of first-year pay</span>
                </div>{" "}
                <p className="hs-body-sm hs-muted">Usually kept for senior roles. The search starts once the contract is signed.</p>{" "}
                <ul className="hs-check-list hs-check-list--neutral">
                  <li>
                    <Icon name="calendar" size="sm" />
                    Billed from signing, in thirds
                  </li>
                  <li>
                    <Icon name="clock" size="sm" />
                    Sourcing starts from zero
                  </li>
                  <li>
                    <Icon name="dollar" size="sm" />
                    The most expensive way to hire
                  </li>
                </ul>
              </article>{" "}
              <article className="hs-card">
                <span className="hs-tag">Agency</span>{" "}
                <div className="hs-price">
                  <span className="hs-price__value">20%</span>
                  <span className="hs-body-sm hs-muted">of salary, the most common fee</span>
                </div>{" "}
                <p className="hs-body-sm hs-muted">The search starts when you brief them, with whoever answers a job post.</p>{" "}
                <ul className="hs-check-list hs-check-list--neutral">
                  <li>
                    <Icon name="clock" size="sm" />
                    Sourcing starts after the brief
                  </li>
                  <li>
                    <Icon name="doc" size="sm" />A stack of CVs to sort
                  </li>
                  <li>
                    <Icon name="users" size="sm" />
                    The reach of one recruiter
                  </li>
                </ul>
              </article>{" "}
              <article className="hs-card hs-card--accent">
                <div className="hs-cluster">
                  <span className="hs-tag">Hero Scouter</span>
                  <span className="hs-badge hs-badge--inverse">Flat, every role</span>
                </div>{" "}
                <div className="hs-price">
                  <span className="hs-price__value">20%</span>
                  <span className="hs-body-sm">of first-year base salary</span>
                </div>{" "}
                <p className="hs-body-sm">The search starts with people we already know, so the seat is filled sooner.</p>{" "}
                <ul className="hs-check-list">
                  <li>
                    <Icon name="check" size="sm" />
                    The same fee for every role
                  </li>
                  <li>
                    <Icon name="check" size="sm" />
                    Every candidate spoken to before you meet them
                  </li>
                  <li>
                    <Icon name="check" size="sm" />
                    One point of contact, a network behind them
                  </li>
                </ul>{" "}
                <button className="hs-btn hs-btn--inverse hs-btn--block" type="button" data-open="book">
                  Book a call
                </button>
              </article>
            </div>{" "}
            <p className="hs-caption hs-muted" data-reveal="up" suppressHydrationWarning>
              {"Retained search: Heidrick & Struggles describes a retainer of about one-third of estimated first-year compensation ("}
              <a
                className="hs-link hs-link--inline"
                href="https://www.sec.gov/Archives/edgar/data/1066605/000106660525000017/hsii-20241231.htm"
                rel="noopener"
              >
                annual report for 2024
              </a>
              ). Agency: 20% is the most common direct-hire fee, reported by 42% of staffing firms (
              <a
                className="hs-link hs-link--inline"
                href="https://www.staffingindustry.com/editorial/cws-30-contingent-workforce-strategies/benchmarks-how-much-do-staffing-firms-typically"
                rel="noopener"
              >
                Staffing Industry Analysts, 2022
              </a>
              ). Terms vary from firm to firm; these are the most commonly reported ones.
            </p>
          </div>
        </section>
        {/* 3. The calculator: what the empty seat costs while the role is unfilled, with an agency and with us */}
        <section className="hs-section" id="calculator">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Run the numbers
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                What an empty seat costs you
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Every week a role stays unfilled, the work it should do goes undone. Set the salary, what the role is worth to you and how
                long an agency search would take. Both columns include the same 20% fee; only the time to hire changes.
              </p>
            </div>{" "}
            <div className="hs-grid" data-calc="" data-reveal="rise" suppressHydrationWarning>
              <form className="hs-card hs-col-5" aria-label="Calculator inputs">
                <div className="hs-field">
                  <div className="hs-slider-row">
                    <label className="hs-field-label" htmlFor="calc-salary">
                      Base salary
                    </label>
                    <output htmlFor="calc-salary" data-calc-out="salary">
                      {usd(d.salary)}
                    </output>
                  </div>{" "}
                  <input
                    className="hs-slider"
                    id="calc-salary"
                    type="range"
                    min="80"
                    max="400"
                    step="5"
                    defaultValue={CALC.salary}
                    data-calc-in="salary"
                  />
                </div>{" "}
                <div className="hs-field">
                  <div className="hs-slider-row">
                    <label className="hs-field-label" htmlFor="calc-multiple">
                      What the role is worth to you
                    </label>
                    <output htmlFor="calc-multiple" data-calc-out="multiple">
                      {CALC.multiple}× its salary
                    </output>
                  </div>{" "}
                  <input
                    className="hs-slider"
                    id="calc-multiple"
                    type="range"
                    min="1"
                    max="5"
                    step="0.5"
                    defaultValue={CALC.multiple}
                    data-calc-in="multiple"
                    aria-describedby="calc-multiple-help"
                  />{" "}
                  <p className="hs-field-help" id="calc-multiple-help">
                    The revenue or output the role should bring in a year, as a multiple of its salary. Use your own figure.
                  </p>
                </div>{" "}
                <div className="hs-field">
                  <div className="hs-slider-row">
                    <label className="hs-field-label" htmlFor="calc-weeks">
                      An agency search takes
                    </label>
                    <output htmlFor="calc-weeks" data-calc-out="weeks">
                      {CALC.weeks} weeks
                    </output>
                  </div>{" "}
                  <input
                    className="hs-slider"
                    id="calc-weeks"
                    type="range"
                    min="4"
                    max="26"
                    step="1"
                    defaultValue={CALC.weeks}
                    data-calc-in="weeks"
                  />
                </div>
              </form>{" "}
              <div className="hs-chart hs-col-7">
                <div className="hs-chart__head">
                  <h3 className="hs-h6">Weeks the seat sits empty</h3>{" "}
                  <p className="hs-body-sm hs-muted">
                    Each week costs <strong data-calc-out="weekly">{usd(d.weekly)}</strong> in work that does not get done
                  </p>
                </div>{" "}
                <ul className="hs-bars" aria-live="polite">
                  <li>
                    <span>Typical agency</span>
                    <span className="hs-bars__track">
                      <span className="hs-bars__fill" style={css({ "--n": ((CALC.weeks / 26) * 100).toFixed(1) })} data-calc-bar="agency" />
                    </span>
                    <span className="hs-bars__value" data-calc-out="agency-weeks">
                      {CALC.weeks} wk
                    </span>
                  </li>
                  <li className="is-active">
                    <span>Hero Scouter</span>
                    <span className="hs-bars__track">
                      <span className="hs-bars__fill" style={css({ "--n": ((d.ourWeeks / 26) * 100).toFixed(1) })} data-calc-bar="ours" />
                    </span>
                    <span className="hs-bars__value" data-calc-out="our-weeks">
                      {d.ourWeeks} wk
                    </span>
                  </li>
                </ul>{" "}
                <div className="hs-verdicts" aria-live="polite">
                  <div className="hs-verdict">
                    <span className="hs-label hs-muted">Typical agency</span>{" "}
                    <span className="hs-verdict__value" data-calc-out="agency">
                      {usd(d.agency)}
                    </span>{" "}
                    <p className="hs-body-sm hs-muted" data-calc-out="agency-note">
                      {`${usd(d.fee)} fee, plus ${CALC.weeks} weeks of an empty seat.`}
                    </p>
                  </div>{" "}
                  <div className="hs-verdict hs-verdict--accent">
                    <span className="hs-label">Hero Scouter</span>{" "}
                    <span className="hs-verdict__value" data-calc-out="ours">
                      {usd(d.ours)}
                    </span>{" "}
                    <p className="hs-body-sm" data-calc-out="ours-note">
                      {`The same ${usd(d.fee)} fee, and ${usd(d.saved)} less lost to the empty seat.`}
                    </p>
                  </div>
                </div>{" "}
                <p className="hs-chart__note">
                  The empty seat is the role&apos;s yearly worth spread over 52 weeks. Our search is shown at half the agency&apos;s length,
                  in line with our 2× faster figure; on the first call we tell you who we already know for your role.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* 4. Questions: the template's pricing page puts the FAQ in a 5 / 7 split */}
        <section className="hs-section" id="faq">
          <div className="hs-container">
            <div className="hs-grid">
              <div className="hs-section-head hs-col-5">
                <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                  Questions
                </span>{" "}
                <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                  About the fee
                </h2>{" "}
                <p className="hs-body hs-muted" data-reveal="up" suppressHydrationWarning>
                  {"Anything else, ask on the call or write to "}
                  <a className="hs-link hs-link--inline" href={`mailto:${SITE.mail}`}>
                    {SITE.mail}
                  </a>
                  .
                </p>
              </div>{" "}
              <div className="hs-accordion hs-col-7" data-stagger="">
                <Faq q="How much is the fee?" open>
                  A flat 20% of the hire&apos;s first-year base salary. We confirm it in writing on the first call, before any work starts.
                </Faq>{" "}
                <Faq q="Is it more for senior roles?">No. It is 20% for every role, from a founding engineer to a head of sales.</Faq>{" "}
                <Faq q="If the fee is like an agency's, why is it cheaper?">
                  Because the search starts with people we already know, so the seat sits empty for fewer weeks. The calculator above shows
                  what those weeks are worth for your role.
                </Faq>{" "}
                <Faq q="Is there a contract before the search starts?">
                  We confirm the fee and the terms in writing on the first call, before any work starts.
                </Faq>
              </div>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="Book a call"
          title="One flat fee. A seat filled sooner."
          text="One call with a recruiter. You leave with a plan for the search and the terms in writing."
        />
      </main>
      <Footer />
    </>
  );
}
