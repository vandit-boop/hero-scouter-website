import Link from "next/link";
import {
  Closing,
  Dot,
  RoleStrip,
  Faq,
  Footer,
  Icon,
  LeadForm,
  Navbar,
  PHOTOS,
  PageChrome,
  Photo,
  css,
} from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { jsonLd, pageMetadata } from "@/lib/seo";
import { ROLES, tidy } from "@/lib/roles";

/** Lets a link from a role page (?role=HS-020) fill in the "role you have seen here" field with its name. */
const roleLabels = () => Object.fromEntries(ROLES.map((r) => [r.id, `${r.t} at ${tidy(r.c)} (${r.id})`]));
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/candidates",
  title: "For candidates | A recruiter in your corner | Hero Scouter",
  description:
    "Hero Scouter puts a recruiter in your corner: someone who knows the hiring manager and gets your profile seen at funded startups from pre-seed to Series C. Replies within 48 hours.",
  audience: "talent",
  nav: "candidates",
  tone: "sky",
  photo: "portrait",
};

export const metadata = pageMetadata(PAGE);

export default function UcandidatesPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Hero, restored from the V0 candidates page after the 2026-12-09 review: a person against the sky, copy on the
          left, and some of the searches we are running drifting along the bottom. The rest of the page is to be re-engineered. */}
      <header className="hs-hero hs-hero--portrait hs-on-inverse" id="top">
        <Photo src={PHOTOS.portrait} alt="" sizes="(max-width: 767px) 350vw, 100vw" priority /> <Navbar page={PAGE} />{" "}
        <div className="hs-hero__portrait">
          <h1 className="hs-h1" data-reveal="up" suppressHydrationWarning>
            Your next role is <span className="hs-hero__dim">already on our desk</span>
          </h1>{" "}
          <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
            Hero Scouter recruits for funded startups, from seed to Series C. Send us one profile and a recruiter puts you in front of the
            hiring manager.
          </p>{" "}
          <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
            <Link className="hs-btn-arrow" href="/roles">
              <span>See what&apos;s on our radar</span>
              <span className="hs-btn-arrow__disc">
                <Icon name="arrow" size="sm" />
              </span>
            </Link>
          </div>{" "}
          <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
            <span className="hs-pulse" aria-hidden="true" />
            <span>
              {m.roles_n} searches at {m.companies_n} funded startups
            </span>
          </p>
        </div>{" "}
        <div data-reveal="rise" suppressHydrationWarning>
          <RoleStrip />
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. Two routes to the same job. Same component as the home page comparison */}
        <section className="hs-section" id="routes">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Why go through a recruiter
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Two routes to the same job
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                What each route looks like from where you sit.
              </p>
            </div>{" "}
            <div className="hs-compare" data-reveal="rise" suppressHydrationWarning>
              <article className="hs-card">
                <div className="hs-compare__head">
                  <span className="hs-label hs-muted">The usual way</span>
                  <h3 className="hs-h5">Applying cold</h3>
                </div>{" "}
                <ul className="hs-compare__rows">
                  <li>
                    <Icon name="close" />
                    <span>Your CV joins the general queue on a careers page</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>A startup receives 298 or more applications for one technical hire</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>It interviews 18 of them</span>
                  </li>
                  <li>
                    <Icon name="close" />
                    <span>Most applicants never learn why they were passed over</span>
                  </li>
                </ul>
              </article>{" "}
              <article className="hs-card hs-card--inverse">
                <div className="hs-compare__head">
                  <span className="hs-label hs-muted">Our way</span>
                  <h3 className="hs-h5">Through Hero Scouter</h3>
                </div>{" "}
                <ul className="hs-compare__rows">
                  <li>
                    <Icon name="check" />
                    <span>You speak to a recruiter who knows the role and the hiring manager</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>Your profile reaches the hiring manager with context</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>You hear back within 48 hours, fit or no fit</span>
                  </li>
                  <li>
                    <Icon name="check" />
                    <span>It costs you nothing</span>
                  </li>
                </ul>
              </article>
            </div>{" "}
            <p className="hs-caption hs-muted" data-reveal="up" suppressHydrationWarning>
              {"Application and interview figures are for venture-backed startups: "}
              <a
                className="hs-link hs-link--inline"
                href="https://www.ashbyhq.com/talent-trends-report/reports/startup-hiring"
                rel="noopener"
              >
                Ashby, State of Startup Hiring, February 2026
              </a>
              .
            </p>
          </div>
        </section>
        {/* 3. Who is hiring: the live market, drawn at build time */}
        <section className="hs-section" id="market">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Who is hiring
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Funded startups, hiring now
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                {"We only partner with startups that have capital behind them and are actively hiring. These are the "}
                {m.roles_n}
                {" roles we are searching for today, as of "}
                {m.asof}.
              </p>
            </div>{" "}
            <ul className="hs-stats" data-reveal="rise" suppressHydrationWarning>
              <li>
                <span className="hs-stat__value" data-count={m.roles_n}>
                  {m.roles_n}
                </span>
                <span className="hs-body-sm hs-muted">Searches we&apos;re running</span>
              </li>
              <li>
                <span className="hs-stat__value" data-count={m.companies_n}>
                  {m.companies_n}
                </span>
                <span className="hs-body-sm hs-muted">Startups hiring</span>
              </li>
              <li>
                <span className="hs-stat__value">{m.inperson_all}%</span>
                <span className="hs-body-sm hs-muted">Work in person, so location matters</span>
              </li>
              <li>
                <span className="hs-stat__value">{m.early_all}%</span>
                <span className="hs-body-sm hs-muted">At pre-seed, seed or Series A</span>
              </li>
            </ul>{" "}
            <ul className="hs-roles" data-reveal="rise" suppressHydrationWarning>
              {m.featured_roles}
            </ul>{" "}
            <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
              <Link className="hs-btn hs-btn--inverse hs-btn--lg" href="/roles">
                {`See all ${m.roles_n} searches`}
              </Link>
              <Link className="hs-link hs-link--arrow" href="/roles#market">
                Pay bands by role
                <Icon name="arrow" size="sm" />
              </Link>
            </div>
          </div>
        </section>
        {/* 4. Three steps, each with its own small illustration */}
        <section className="hs-section" id="steps">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                How it works for you
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Three steps to your next role
              </h2>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "0" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky"
                  role="img"
                  aria-label="Illustration: a short profile with three parts filled in"
                  data-reveal="illus"
                  suppressHydrationWarning
                >
                  <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini">
                      <div className="hs-mini__block" style={css({ "--i": "0" })}>
                        <span className="hs-mini__label">Your profile</span>
                        <span className="hs-mini__caption">Takes three minutes</span>
                      </div>{" "}
                      <div className="hs-mini__rows" style={css({ "--i": "1" })}>
                        <div className="hs-mini__row" style={css({ "--i": "0" })}>
                          <Dot icon="check" />
                          <div>
                            <span className="hs-mini__label">Your background</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "1" })}>
                          <Dot icon="check" />
                          <div>
                            <span className="hs-mini__label">What you are looking for</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "2" })}>
                          <Dot icon="check" />
                          <div>
                            <span className="hs-mini__label">Compensation</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">Step 1</span> <h3 className="hs-h5">Submit your profile</h3>{" "}
                  <p className="hs-body-sm hs-muted">Share your background, what you are looking for and your compensation expectations.</p>
                </div>
              </article>{" "}
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky"
                  role="img"
                  aria-label="Illustration: your profile matched against our searches and presented to a hiring team"
                  data-reveal="illus"
                  suppressHydrationWarning
                >
                  <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini">
                      <div className="hs-mini__search" style={css({ "--i": "0" })}>
                        <svg aria-hidden="true">
                          <use href="#i-search" />
                        </svg>
                        your profile · our searches
                      </div>{" "}
                      <div className="hs-mini__block" style={css({ "--i": "1" })}>
                        <span className="hs-mini__label">Reviewed against openings</span>
                        <div className="hs-mini__meter">
                          <span style={css({ "--n": "64" })} />
                        </div>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                        <span>Recruiter call</span>
                        <span>Done</span>
                      </div>{" "}
                      <div className="hs-mini__ledger is-active" style={css({ "--i": "3" })}>
                        <span>Presented to the team</span>
                        <span>Sent</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">Step 2</span> <h3 className="hs-h5">We match and present you</h3>{" "}
                  <p className="hs-body-sm hs-muted">
                    Our team reviews your profile against active openings and presents you directly to the hiring team, with full context.
                  </p>
                </div>
              </article>{" "}
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky"
                  role="img"
                  aria-label="Illustration: an interview loop with preparation and feedback at each stage, through to the first day"
                  data-reveal="illus"
                  suppressHydrationWarning
                >
                  <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini">
                      <div className="hs-mini__block" style={css({ "--i": "0" })}>
                        <span className="hs-mini__label">Your interviews</span>
                        <span className="hs-mini__caption">With your recruiter beside you</span>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "1" })}>
                        <span>Prepared for each stage</span>
                        <span>Done</span>
                      </div>{" "}
                      <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                        <span>Feedback</span>
                        <span>Real time</span>
                      </div>{" "}
                      <div className="hs-mini__ledger is-active" style={css({ "--i": "3" })}>
                        <span>First day</span>
                        <span>With you</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">Step 3</span> <h3 className="hs-h5">Interview and close</h3>{" "}
                  <p className="hs-body-sm hs-muted">
                    We prepare you for every stage, give feedback in real time and support you through to your first day.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* 5. The profile form. Template: Contact form V2, the form card (7) beside a photo card with the details (5) */}
        <section className="hs-section" id="profile">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Submit your profile
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Three minutes, then pick a time to talk
              </h2>
            </div>{" "}
            <div className="hs-grid">
              <div className="hs-card hs-col-7" data-reveal="side" suppressHydrationWarning>
                <p className="hs-body-sm hs-muted" data-lead-intro="">
                  No CV upload and no account. A recruiter reads this before you speak.
                </p>{" "}
                <LeadForm kind="candidate" className="hs-form">
                  <div className="hs-form__row">
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="cd-name">
                        Full name
                      </label>
                      <input className="hs-input hs-input--xl" id="cd-name" name="fullName" autoComplete="name" required />
                    </div>{" "}
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="cd-email">
                        Email
                      </label>
                      <input className="hs-input hs-input--xl" id="cd-email" name="email" type="email" autoComplete="email" required />
                    </div>
                  </div>{" "}
                  <div className="hs-form__row">
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="cd-linkedin">
                        LinkedIn profile
                      </label>
                      <input
                        className="hs-input hs-input--xl"
                        id="cd-linkedin"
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
                      <label className="hs-field-label" htmlFor="cd-comp">
                        Compensation you expect
                      </label>
                      <input className="hs-input hs-input--xl" id="cd-comp" name="compensation" placeholder="e.g. $180k base" required />
                    </div>
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="cd-now">
                      What you do today
                    </label>
                    <input className="hs-input hs-input--xl" id="cd-now" name="currentRole" aria-describedby="cd-now-help" required />
                    <p className="hs-field-help" id="cd-now-help">
                      Be specific: title, company stage and industry.
                    </p>
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="cd-want">
                      What you are looking for
                    </label>
                    <textarea
                      className="hs-textarea"
                      id="cd-want"
                      name="lookingFor"
                      placeholder="The kinds of roles and companies you would consider"
                      required
                    />
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="cd-role">
                      A role you have seen here (optional)
                    </label>
                    <input className="hs-input hs-input--xl" id="cd-role" name="role" data-role-field="" />
                  </div>{" "}
                  <button className="hs-btn hs-btn--inverse hs-btn--lg" type="submit">
                    Submit and pick a time
                  </button>
                </LeadForm>{" "}
                <script type="application/json" id="hs-role-labels" dangerouslySetInnerHTML={{ __html: jsonLd(roleLabels()) }} />
                <div className="hs-stack" data-lead-done="" hidden>
                  <span className="hs-icon-box">
                    <Icon name="check" />
                  </span>{" "}
                  <h3 className="hs-h5">Thank you. One step left.</h3>{" "}
                  <p className="hs-body hs-muted">Our calendar is ready in a new tab so you can choose a time to talk.</p>{" "}
                  <div className="hs-cluster">
                    <a className="hs-btn hs-btn--inverse hs-btn--lg" data-calendar="" href="#top" target="_blank" rel="noopener">
                      Go to the calendar
                    </a>
                  </div>
                </div>
              </div>{" "}
              <aside className="hs-photo-card hs-photo-card--fill hs-col-5" data-reveal="side" suppressHydrationWarning>
                <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <div className="hs-photo-card__panel">
                  <span className="hs-tag">What you can hold us to</span>{" "}
                  <ul className="hs-check-list">
                    <li>
                      <Icon name="check" size="sm" />
                      Every role is at a startup with capital behind it
                    </li>{" "}
                    <li>
                      <Icon name="check" size="sm" />
                      Your profile goes to the hiring manager, with context
                    </li>{" "}
                    <li>
                      <Icon name="check" size="sm" />
                      You hear back within 48 hours
                    </li>{" "}
                    <li>
                      <Icon name="check" size="sm" />
                      If there is no fit, we tell you
                    </li>
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
        {/* 6. Questions */}
        <section className="hs-section" id="faq">
          <div className="hs-container hs-container--prose">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Questions
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Working with us as a candidate
              </h2>
            </div>{" "}
            <div className="hs-accordion" data-stagger="">
              <Faq q="Does this cost me anything?" open>
                No. Companies pay us when they hire. There is nothing for you to pay at any point.
              </Faq>{" "}
              <Faq q="Which companies do you work with?">
                {"Funded startups from pre-seed to Series C that are actively hiring. Today that is "}
                {m.companies_n}
                {" companies, most of them in AI, fintech, healthcare and consumer tech."}
              </Faq>{" "}
              <Faq q="How soon will I hear back?">Within 48 hours. If there is no fit we tell you, and if there is we move quickly.</Faq>{" "}
              <Faq q="What if no current search fits me?">
                Send your profile anyway. We match it against new searches as they start, including ones that are never posted.
              </Faq>{" "}
              <Faq q="I am not looking right now. Should I still send a profile?">
                Yes. We keep in touch with people between searches, so you hear about a role that fits when it starts. Tell us what would
                make you move, and that is what we look for.
              </Faq>{" "}
              <Faq q="Who sees my profile?">
                A recruiter at Hero Scouter reads it first. A hiring company sees your details when you are presented for one of its roles,
                after a recruiter has spoken to you about it.
              </Faq>{" "}
              <Faq q="Do I need a CV?">
                Not to start. The form asks for your background in your own words and a LinkedIn profile. A recruiter will ask for anything
                else when you speak.
              </Faq>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="For candidates"
          title="Roles that fit, from people who know the hiring manager"
          text="Send your profile once. A recruiter replies within 48 hours."
        />
      </main>
      <Footer />
    </>
  );
}
