import Link from "next/link";
import { Faq, Footer, Icon, LeadForm, Navbar, PHOTOS, PageChrome, Photo, SITE, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/book-a-call",
  title: "Book a call | Hero Scouter",
  description:
    "Tell us the role in four fields and pick a time. A recruiter reads your brief before the call and tells you who is already on our radar. One flat 20% fee for every role.",
  audience: "company",
  tone: "plain",
};

export const metadata = pageMetadata(PAGE);

export default function UbookUaUcallPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Header. Template: Contact V2, a centred header on the white page, then the form beside a photo card */}
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            Book a call
          </span>{" "}
          <SplitHeading as="h1" text={"Tell us the role. Meet who is already on our radar."} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            Four fields, then pick a time. A recruiter reads your brief before the call, so the first minute is already about your search.
          </p>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. The form. Template: Contact V2, a grey card that holds the white fields (7) beside a photo card with what the call covers (5) */}
        <section className="hs-section" id="brief">
          <div className="hs-container">
            <div className="hs-grid">
              <div className="hs-card hs-col-7" data-reveal="side" suppressHydrationWarning>
                <div className="hs-stack">
                  <h2 className="hs-h4">Your brief</h2>{" "}
                  <p className="hs-body-sm hs-muted" data-lead-intro="">
                    Every field is needed. It takes about a minute.
                  </p>
                </div>{" "}
                <LeadForm kind="company" className="hs-form">
                  <div className="hs-form__row">
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="bc-name">
                        Full name
                      </label>
                      <input className="hs-input hs-input--xl" id="bc-name" name="fullName" autoComplete="name" required />
                    </div>{" "}
                    <div className="hs-field hs-field--xl">
                      <label className="hs-field-label" htmlFor="bc-company">
                        Company
                      </label>
                      <input className="hs-input hs-input--xl" id="bc-company" name="companyName" autoComplete="organization" required />
                    </div>
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="bc-email">
                      Work email
                    </label>
                    <input
                      className="hs-input hs-input--xl"
                      id="bc-email"
                      name="workEmail"
                      type="email"
                      autoComplete="email"
                      aria-describedby="bc-email-help"
                      required
                    />
                    <p className="hs-field-help" id="bc-email-help">
                      Use your company email address.
                    </p>
                  </div>{" "}
                  <div className="hs-field hs-field--xl">
                    <label className="hs-field-label" htmlFor="bc-roles">
                      Which roles are you hiring for?
                    </label>
                    <textarea
                      className="hs-textarea"
                      id="bc-roles"
                      name="roles"
                      placeholder="e.g. 2 product managers, 1 full-stack engineer, 1 head of sales"
                      required
                    />
                  </div>{" "}
                  <button className="hs-btn hs-btn--inverse hs-btn--lg" type="submit">
                    Pick a time
                  </button>
                </LeadForm>{" "}
                <div className="hs-stack" data-lead-done="" hidden>
                  <span className="hs-icon-box">
                    <Icon name="check" />
                  </span>{" "}
                  <h3 className="hs-h5">Thank you. One step left.</h3>{" "}
                  <p className="hs-body hs-muted">Our calendar is ready in a new tab so you can choose a time for the intro call.</p>{" "}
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
                  <span className="hs-tag">On the call</span> <h2 className="hs-h5">What we cover</h2>{" "}
                  <ul className="hs-rows">
                    <li>
                      <span className="hs-icon-box hs-icon-box--neutral">
                        <Icon name="target" />
                      </span>
                      <div>
                        <strong>Who we already know</strong>
                        <span className="hs-body-sm hs-muted">The people on our radar for a role like yours.</span>
                      </div>
                    </li>
                    <li>
                      <span className="hs-icon-box hs-icon-box--neutral">
                        <Icon name="doc" />
                      </span>
                      <div>
                        <strong>The brief</strong>
                        <span className="hs-body-sm hs-muted">
                          The role, the team, the compensation and what a great hire looks like to you.
                        </span>
                      </div>
                    </li>
                    <li>
                      <span className="hs-icon-box hs-icon-box--neutral">
                        <Icon name="dollar" />
                      </span>
                      <div>
                        <strong>The fee</strong>
                        <span className="hs-body-sm hs-muted">A flat 20% for every role, confirmed in writing before any work starts.</span>
                      </div>
                    </li>
                  </ul>{" "}
                  <p className="hs-body-sm hs-muted">
                    {"Rather write first? "}
                    <a className="hs-link hs-link--inline" href={`mailto:${SITE.mail}`}>
                      {SITE.mail}
                    </a>
                  </p>
                </div>
              </aside>
            </div>
          </div>
        </section>
        {/* 3. The terms, in one row */}
        <section className="hs-section hs-section--md" id="next" aria-label="The terms">
          <div className="hs-container">
            <ul className="hs-stats" data-reveal="rise" suppressHydrationWarning>
              <li>
                <span className="hs-stat__value">20%</span>
                <span className="hs-body-sm hs-muted">One flat fee, every role</span>
              </li>
              <li>
                <span className="hs-stat__value">100%</span>
                <span className="hs-body-sm hs-muted">Of candidates spoken to before you meet them</span>
              </li>
              <li>
                <span className="hs-stat__value">1</span>
                <span className="hs-body-sm hs-muted">Point of contact, brief to offer</span>
              </li>
              <li>
                <span className="hs-stat__value">
                  {m.roles_n}
                </span>
                <span className="hs-body-sm hs-muted">Searches we are running today</span>
              </li>
            </ul>{" "}
            <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
              <Link className="hs-link hs-link--arrow" href="/how-it-works">
                The full process
                <Icon name="arrow" size="sm" />
              </Link>{" "}
              <Link className="hs-link hs-link--arrow" href="/pricing">
                How the fee works
                <Icon name="arrow" size="sm" />
              </Link>
            </div>
          </div>
        </section>
        {/* 4. The three questions people ask before booking */}
        <section className="hs-section" id="faq">
          <div className="hs-container hs-container--prose">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Before you book
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Three quick answers
              </h2>
            </div>{" "}
            <div className="hs-accordion" data-stagger="">
              <Faq q="Do we need a job description first?" open>
                No. A sentence per role is enough to book. We take the full brief on the call: the role, the team culture, the compensation
                and what a great hire looks like to you.
              </Faq>{" "}
              <Faq q="Does the call commit us to anything?">
                No. The call is free. If you go ahead, the fee is a flat 20% for every role, confirmed in writing before any work starts.
              </Faq>{" "}
              <Faq q="Can we brief more than one role?">
                Yes. List every role in the last field and we will go through them in order on the call.
              </Faq>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
