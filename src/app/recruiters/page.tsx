import Link from "next/link";
import {
  Closing,
  Cta,
  Dot,
  Faq,
  Footer,
  Icon,
  LeadForm,
  Navbar,
  PHOTOS,
  PageChrome,
  Photo,
  SITE,
  SplitHeading,
  css,
} from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/recruiters",
  title: "For recruiters | Roles come to you | Hero Scouter",
  description:
    "Join the Hero Scouter recruiter network. We bring the clients and the mandates; you receive roles matched to your expertise, source with any tool, and earn commission when the hire completes 90 days.",
  audience: "recruiter",
  nav: "recruiters",
  tone: "sky",
  photo: "sky",
};

export const metadata = pageMetadata(PAGE);

export default function UrecruitersPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Hero: the offer is that work arrives, so the artwork is a role landing in your queue */}
      <header className="hs-hero hs-hero--photo hs-on-inverse" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority /> <Navbar page={PAGE} />{" "}
        <div className="hs-hero__split">
          <div className="hs-hero__copy">
            <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
              Join the network · commission per placement
            </span>{" "}
            <SplitHeading as="h1" text={`Source for ${m.roles_n} live startup roles. We bring the clients.`} className="hs-h1" />{" "}
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              We find the clients, hold the relationships and run the process. You receive roles matched to your specialism, submit
              candidates, and earn commission when your hire completes 90 days.
            </p>{" "}
            <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
              <Cta page={PAGE} label="Apply to join" />{" "}
              <a className="hs-btn hs-btn--secondary hs-btn--lg" href="#demand">
                See what you would source
              </a>
            </div>{" "}
            <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
              <span className="hs-pulse" aria-hidden="true" />
              <span>
                <strong>
                  {m.roles_n}
                  {" live roles"}
                </strong>
                {" to source for, at "}
                {m.companies_n}
                {" startups"}
              </span>
            </p>
          </div>{" "}
          <div className="hs-hero__art">
            <div
              className="hs-illus"
              role="img"
              aria-label="Illustration: a role allocated to you. The client relationship and the mandate are ours; your part is to source."
              data-reveal="illus" suppressHydrationWarning>
              <div className="hs-illus__stack">
                <div className="hs-mini hs-mini--back-right">
                  <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                    <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                      You source.
                    </span>
                    <span style={css({ "--i": "1" })}>We do the rest.</span>
                  </div>
                </div>{" "}
                <div className="hs-mini">
                  <div className="hs-mini__block" style={css({ "--i": "0" })}>
                    <span className="hs-mini__status">Allocated to you</span>
                    <span className="hs-mini__amount">
                      <span>Founding engineer</span>
                    </span>
                    <span className="hs-mini__caption">Seed · matched to back-end, payments</span>
                  </div>{" "}
                  <div className="hs-mini__ledger" style={css({ "--i": "1" })}>
                    <span>Client relationship</span>
                    <span>Ours</span>
                  </div>{" "}
                  <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                    <span>Mandate</span>
                    <span>Signed</span>
                  </div>{" "}
                  <div className="hs-mini__ledger is-active" style={css({ "--i": "3" })}>
                    <span>Your part</span>
                    <span>Source</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. What changes: the work you drop against the work you keep */}
        <section className="hs-section" id="split">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                What changes
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Keep the part you are good at
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Much of an independent recruiter's week goes on finding clients. In the network that half is ours.
              </p>
            </div>{" "}
            <div className="hs-compare" data-reveal="rise" suppressHydrationWarning>
              <article className="hs-card">
                <div className="hs-compare__head">
                  <span className="hs-label hs-muted">Running your own desk</span>
                  <h3 className="hs-h5">What you stop doing</h3>
                </div>{" "}
                <ul className="hs-compare__rows">
                  <li>
                    <Icon name="close" />
                    <span>Hunting for clients</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>Cold outreach to companies</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>Chasing mandates</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>Account management and client calls</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>Business development</span>
                  </li>
                </ul>
              </article>{" "}
              <article className="hs-card hs-card--inverse">
                <div className="hs-compare__head">
                  <span className="hs-label hs-muted">In the network</span>
                  <h3 className="hs-h5">What you do instead</h3>
                </div>{" "}
                <ul className="hs-compare__rows">
                  <li>
                    <Icon name="check" />
                    <span>Receive roles matched to your skills and bandwidth</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Source with LinkedIn, your own network or any tool you prefer</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Submit candidates through our portal</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Track their progress in real time</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Earn commission when the hire completes 90 days</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* 3. How one placement runs. Same pattern as the home page steps: three cards, each with a product card on a sky tile */}
        <section className="hs-section" id="flow">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                How a placement runs
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                From a role in your queue to commission
              </h2>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "0" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky"
                  role="img"
                  aria-label="Illustration: a role matched to a recruiter's specialism, stage and location"
                  data-reveal="illus" suppressHydrationWarning>
                  <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini hs-mini--inverse hs-mini--back-left">
                      <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                        <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                          Matched to
                        </span>
                        <span style={css({ "--i": "1" })}>your desk.</span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini">
                      <div className="hs-mini__block" style={css({ "--i": "0" })}>
                        <span className="hs-mini__label">New role for you</span>
                        <span className="hs-mini__amount">
                          <span>Back-end engineer</span>
                        </span>
                        <span className="hs-mini__caption">Seed · San Francisco · In person</span>
                      </div>{" "}
                      <div className="hs-mini__rows" style={css({ "--i": "1" })}>
                        <div className="hs-mini__row" style={css({ "--i": "0" })}>
                          <Dot icon="check" />
                          <div>
                            <span className="hs-mini__label">Your specialism</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "1" })}>
                          <Dot icon="check" />
                          <div>
                            <span className="hs-mini__label">Your time this month</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "2" })}>
                          <Dot icon="check" />
                          <div>
                            <span className="hs-mini__label">Mandate already signed</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">01</span>
                  <h3 className="hs-h5">A role reaches you</h3>
                  <p className="hs-body-sm hs-muted">
                    Matched to your specialism and the time you have. You did not pitch for it, and the client is already signed.
                  </p>
                </div>
              </article>{" "}
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky"
                  role="img"
                  aria-label="Illustration: a recruiter's pipeline in the portal, from submitted to offer"
                  data-reveal="illus" suppressHydrationWarning>
                  <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini hs-mini--inverse hs-mini--back-right">
                      <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                        <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                          Your tools,
                        </span>
                        <span style={css({ "--i": "1" })}>your way.</span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini">
                      <div className="hs-mini__block" style={css({ "--i": "0" })}>
                        <span className="hs-mini__label">Your pipeline</span>
                        <span className="hs-mini__caption">Back-end engineer · Seed</span>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "1" })}>
                        <span>Submitted</span>
                        <span>6</span>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                        <span>Interviewing</span>
                        <span>2</span>
                      </div>{" "}
                      <div className="hs-mini__ledger is-active" style={css({ "--i": "3" })}>
                        <span>Offer</span>
                        <span>1</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">02</span>
                  <h3 className="hs-h5">You source and submit</h3>
                  <p className="hs-body-sm hs-muted">
                    Source with LinkedIn, your own network or any tool you prefer. Submit through the portal and follow each candidate's
                    stage there.
                  </p>
                </div>
              </article>{" "}
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky"
                  role="img"
                  aria-label="Illustration: a placement counting from the start date to day 90, when commission is earned"
                  data-reveal="illus" suppressHydrationWarning>
                  <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini hs-mini--inverse hs-mini--back-left">
                      <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                        <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                          Paid when
                        </span>
                        <span style={css({ "--i": "1" })}>the hire stays.</span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini">
                      <div className="hs-mini__block" style={css({ "--i": "0" })}>
                        <span className="hs-mini__label">Your placement</span>
                        <span className="hs-mini__value">Day 90</span>
                        <span className="hs-mini__caption">Since the start date</span>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "1" })}>
                        <span>Offer accepted</span>
                        <span>Done</span>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                        <span>Joined</span>
                        <span>Done</span>
                      </div>{" "}
                      <div className="hs-mini__ledger is-active" style={css({ "--i": "3" })}>
                        <span>90 days completed</span>
                        <span>Commission</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">03</span>
                  <h3 className="hs-h5">You are paid at day 90</h3>
                  <p className="hs-body-sm hs-muted">
                    Commission is earned when the hire has joined and completed 90 days.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* 4. Demand: the live roles, by what a sourcer would need to know */}
        <section className="hs-section" id="demand">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Live demand
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                What you would be sourcing today
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                {"The "}
                {m.roles_n}
                {" roles we are filling right now, as of "}
                {m.asof}. Check them against the searches you do best.
              </p>
            </div>{" "}
            <ul className="hs-stats" data-reveal="rise" suppressHydrationWarning>
              <li>
                <span className="hs-stat__value" data-count={m.roles_n}>
                  {m.roles_n}
                </span>
                <span className="hs-body-sm hs-muted">Live roles</span>
              </li>
              <li>
                <span className="hs-stat__value" data-count={m.companies_n}>
                  {m.companies_n}
                </span>
                <span className="hs-body-sm hs-muted">Client startups</span>
              </li>
              <li>
                <span className="hs-stat__value">{m.early_all}%</span>
                <span className="hs-body-sm hs-muted">At pre-seed, seed or Series A</span>
              </li>
              <li>
                <span className="hs-stat__value">{m.inperson_all}%</span>
                <span className="hs-body-sm hs-muted">In person, so location matters</span>
              </li>
            </ul>{" "}
            <div className="hs-grid">
              <figure className="hs-chart hs-col-7" data-reveal="rise" suppressHydrationWarning>
                <div className="hs-chart__head">
                  <h3 className="hs-h6">Roles by specialism</h3> <p className="hs-body-sm hs-muted">Number of live roles in each family</p>
                </div>{" "}
                {m.chart_family_all}{" "}
                <p className="hs-chart__note">
                  {"Source: Hero Scouter live searches, "}
                  {m.asof}.
                </p>
              </figure>{" "}
              <article className="hs-card hs-card--inverse hs-col-5" data-reveal="side" suppressHydrationWarning>
                <span className="hs-icon-box">
                  <Icon name="search" />
                </span>{" "}
                <div className="hs-card__body">
                  <h3 className="hs-h5">Check them against your desk</h3>{" "}
                  <p className="hs-body-sm hs-muted">
                    Every live role is public, with its pay band, stage, location and interview steps. Read a few in your specialism before
                    you apply.
                  </p>
                </div>{" "}
                <Link className="hs-link hs-link--arrow" href="/roles">
                  Browse every live role
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>
            </div>
          </div>
        </section>
        {/* 5. When you are paid */}
        <section className="hs-section" id="earn">
          <div className="hs-container">
            <div className="hs-grid">
              <div className="hs-section-head hs-col-5">
                <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                  Earnings
                </span>{" "}
                <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                  Paid when your hire stays
                </h2>{" "}
                <p className="hs-body hs-muted" data-reveal="up" suppressHydrationWarning>
                  You earn a meaningful percentage of every hire that completes 90 days, so our interests and yours point the same way: a
                  hire who stays.
                </p>{" "}
                <p className="hs-body hs-muted" data-reveal="up" suppressHydrationWarning>
                  Your income is tied directly to your output, with no ceiling. We go through the commission terms on your onboarding call.
                </p>
              </div>{" "}
              <article className="hs-card hs-card--accent hs-col-7" data-reveal="side" suppressHydrationWarning>
                <div className="hs-stat">
                  <span className="hs-stat__value">0</span>
                  <span className="hs-body-sm">Clients you need to bring</span>
                </div>{" "}
                <div className="hs-stat">
                  <span className="hs-stat__value">Day 90</span>
                  <span className="hs-body-sm">When commission is earned, counted from the hire's start date</span>
                </div>{" "}
                <div className="hs-stat">
                  <span className="hs-stat__value">No ceiling</span>
                  <span className="hs-body-sm">On what you can earn. Income follows the hires you place.</span>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* 6. Apply. Template: Contact V2, the form card (7) beside a photo card (5) */}
        <section className="hs-section" id="apply">
          <div className="hs-container">
            <div className="hs-grid">
              <div className="hs-card hs-col-7" data-reveal="side" suppressHydrationWarning>
                <div className="hs-stack">
                  <h2 className="hs-h4">Apply to join</h2>{" "}
                  <p className="hs-body-sm hs-muted" data-lead-intro="">
                    Six fields. We read every application.
                  </p>
                </div>{" "}
                <LeadForm kind="recruiter" className="hs-form">
                  <div className="hs-form__row">
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="rc-name">
                        Full name
                      </label>
                      <input className="hs-input hs-input--xl" id="rc-name" name="fullName" autoComplete="name" required />
                    </div>{" "}
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="rc-email">
                        Email
                      </label>
                      <input className="hs-input hs-input--xl" id="rc-email" name="email" type="email" autoComplete="email" required />
                    </div>
                  </div>{" "}
                  <div className="hs-form__row">
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="rc-linkedin">
                        LinkedIn profile
                      </label>
                      <input
                        className="hs-input hs-input--xl"
                        id="rc-linkedin"
                        name="linkedin"
                        pattern="https://([a-zA-Z]{2,3}\.)?linkedin\.com/.*"
                        title="Your LinkedIn profile address, starting https://www.linkedin.com/"
                        type="url"
                        inputMode="url"
                        placeholder="https://www.linkedin.com/in/…"
                        required
                      />
                    </div>{" "}
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="rc-time">
                        Time you can give
                      </label>
                      <span className="hs-select-wrap">
                        <select className="hs-select hs-input--xl" id="rc-time" name="bandwidth" required>
                          <option value="">Choose one</option>
                          <option>A few hours a week</option>
                          <option>Part time</option>
                          <option>Full time</option>
                        </select>
                        <Icon name="chevron" size="sm" />
                      </span>
                    </div>
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="rc-years">
                      Years in recruiting
                    </label>
                    <input className="hs-input hs-input--xl" id="rc-years" name="experience" inputMode="numeric" required />
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="rc-desk">
                      The roles you source best
                    </label>
                    <textarea
                      className="hs-textarea"
                      id="rc-desk"
                      name="specialism"
                      placeholder="e.g. back-end and ML engineers for seed-stage fintech; founding AEs"
                      required
                    />
                  </div>{" "}
                  <button className="hs-btn hs-btn--inverse hs-btn--lg" type="submit">
                    Apply and pick a slot
                  </button>
                </LeadForm>{" "}
                <div className="hs-stack" data-lead-done="" hidden>
                  <span className="hs-icon-box">
                    <Icon name="check" />
                  </span>{" "}
                  <h3 className="hs-h5">Thank you. One step left.</h3>{" "}
                  <p className="hs-body hs-muted">Our calendar is ready in a new tab so you can choose an onboarding slot.</p>{" "}
                  <div className="hs-cluster">
                    <a className="hs-btn hs-btn--inverse hs-btn--lg" data-calendar="" href="#top" target="_blank" rel="noopener">
                      Go to the calendar
                    </a>
                  </div>
                </div>
              </div>{" "}
              <aside className="hs-photo-card hs-photo-card--fill hs-col-5" data-reveal="side" suppressHydrationWarning>
                <Photo src={PHOTOS.meadow} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <div className="hs-photo-card__panel">
                  <span className="hs-tag">After you apply</span> <h2 className="hs-h5">What happens next</h2>{" "}
                  <ul className="hs-rows">
                    <li>
                      <span className="hs-icon-box hs-icon-box--neutral">
                        <Icon name="calendar" />
                      </span>
                      <div>
                        <strong>Pick an onboarding slot</strong>
                        <span className="hs-body-sm hs-muted">Our calendar appears as soon as you send the form.</span>
                      </div>
                    </li>
                    <li>
                      <span className="hs-icon-box hs-icon-box--neutral">
                        <Icon name="message" />
                      </span>
                      <div>
                        <strong>Talk through your desk</strong>
                        <span className="hs-body-sm hs-muted">The roles you source best, the tools you use and the time you have.</span>
                      </div>
                    </li>
                    <li>
                      <span className="hs-icon-box hs-icon-box--neutral">
                        <Icon name="briefcase" />
                      </span>
                      <div>
                        <strong>Receive matched roles</strong>
                        <span className="hs-body-sm hs-muted">With portal access to submit and track.</span>
                      </div>
                    </li>
                  </ul>{" "}
                  <p className="hs-body-sm hs-muted">
                    {"Questions first? "}
                    <a className="hs-link hs-link--inline" href={`mailto:${SITE.mail}`}>
                      {SITE.mail}
                    </a>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
        {/* 7. Questions */}
        <section className="hs-section" id="faq">
          <div className="hs-container hs-container--prose">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Questions
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Joining the network
              </h2>
            </div>{" "}
            <div className="hs-accordion" data-stagger="">
              <Faq q="Do I need to bring my own clients?" open>
                No. We maintain the client relationships and bring in the mandates. You receive roles matched to your expertise.
              </Faq>{" "}
              <Faq q="Which sourcing tools do I have to use?">
                Whichever you prefer: LinkedIn, your own network or any sourcing tool. Candidates are submitted through our portal.
              </Faq>{" "}
              <Faq q="When am I paid?">
                When a candidate you submitted has joined and completed 90 days.
              </Faq>{" "}
              <Faq q="Will I speak to the client?">
                No. There is no account management and there are no client calls. You source and submit; we present the candidate and run
                the process.
              </Faq>{" "}
              <Faq q="How are roles shared out?">
                Roles are pushed to you based on your skills and your bandwidth, which we go through on the onboarding call.
              </Faq>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="For recruiters"
          title="Live, high-value roles, without chasing clients"
          text="Apply in a minute, then pick an onboarding slot."
        />
      </main>
      <Footer />
    </>
  );
}
