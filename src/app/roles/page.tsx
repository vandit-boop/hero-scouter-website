import Link from "next/link";
import { Closing, Footer, Icon, Navbar, PageChrome, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/roles",
  title: "Searches we're running at funded startups | Hero Scouter",
  description:
    "Handpicked openings at funded startups from pre-seed to Series C. Filter by team, industry, stage and work mode, and apply through a recruiter who knows the hiring manager.",
  audience: "talent",
  nav: "roles",
  tone: "plain",
  scripts: "board",
};

export const metadata = pageMetadata(PAGE);

export default function UrolesPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Header. Template: Blog, a header on the white page. The board's one input is the search, so it sits here */}
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            On our radar
          </span>{" "}
          <SplitHeading as="h1" text={`${m.roles_n} searches at ${m.companies_n} funded startups`} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            Every role shows its pay band, stage and location. Apply through a recruiter and hear back within 48 hours.
          </p>{" "}
          <form className="hs-pill-field" role="search" data-board-search="" data-reveal="scale" suppressHydrationWarning>
            <Icon name="search" />{" "}
            <label className="hs-sr-only" htmlFor="q">
              Search roles
            </label>{" "}
            <input id="q" name="q" type="search" placeholder="Title, company, skill or city" autoComplete="off" />{" "}
            <button className="hs-btn hs-btn--inverse hs-btn--sm" type="submit">
              Search
            </button>
          </form>{" "}
          <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
            <span className="hs-pulse" aria-hidden="true" />
            <span>
              <strong>Live searches</strong>
              {" as of "}
              {m.asof}
            </span>
          </p>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. The board: filters, the list, and a summary of whatever is in view */}
        <section className="hs-section" id="board" data-board="">
          <div className="hs-container">
            <div className="hs-filters" data-reveal="up" suppressHydrationWarning>
              {m.board_filters}{" "}
              <div className="hs-filters__row" role="group" aria-label="Sort">
                <span className="hs-label">Sort</span>
                <button className="hs-chip" type="button" aria-pressed="true" data-key="sort" data-value="">
                  By company
                </button>
                <button className="hs-chip" type="button" aria-pressed="false" data-key="sort" data-value="pay">
                  Highest pay first
                </button>
              </div>
            </div>{" "}
            <div className="hs-aside">
              <div className="hs-stack">
                <ul className="hs-roles" data-board-list="">
                  {m.board_items}
                </ul>{" "}
                <div className="hs-empty" data-board-empty="" hidden>
                  <span className="hs-icon-box hs-icon-box--neutral">
                    <Icon name="target" />
                  </span>{" "}
                  <h2 className="hs-h5">Nothing on our radar matches</h2>{" "}
                  <p className="hs-body-sm hs-muted">
                    New searches start most weeks. Clear the filters, or send your profile and we will match it to what comes next.
                  </p>{" "}
                  <div className="hs-cluster">
                    <button className="hs-btn hs-btn--neutral" type="button" data-board-clear="">
                      Clear filters
                    </button>
                    <Link className="hs-btn hs-btn--inverse" href="/candidates#profile">
                      Submit your profile
                    </Link>
                  </div>
                </div>{" "}
                <div className="hs-cluster">
                  <button className="hs-btn hs-btn--neutral hs-btn--lg" type="button" data-board-more="" hidden>
                    Show more
                  </button>
                </div>
              </div>{" "}
              <aside className="hs-aside__sticky">
                <figure className="hs-chart">
                  <div className="hs-chart__head">
                    <h2 className="hs-h6">In this view</h2> <p className="hs-body-sm hs-muted">Updates as you filter</p>
                  </div>{" "}
                  <dl className="hs-kv" aria-live="polite">
                    <div>
                      <dt>Roles</dt>
                      <dd data-board-out="roles">{m.roles_n}</dd>
                    </div>
                    <div>
                      <dt>Companies</dt>
                      <dd data-board-out="companies">{m.companies_n}</dd>
                    </div>
                    <div>
                      <dt>Base pay, per year</dt>
                      <dd data-board-out="pay">
                        {"Up to "}
                        {m.top_pay_all}
                      </dd>
                    </div>
                    <div>
                      <dt>Remote or hybrid</dt>
                      <dd data-board-out="flex">See filters</dd>
                    </div>
                  </dl>
                </figure>{" "}
                <div className="hs-card hs-card--inverse">
                  <span className="hs-tag">Not listed yet?</span> <h2 className="hs-h5">Send your profile once</h2>{" "}
                  <p className="hs-body-sm hs-muted">
                    A recruiter matches it to every search we run, including the ones that are not posted yet, and replies within 48 hours.
                  </p>{" "}
                  <Link className="hs-btn hs-btn--block" href="/candidates#profile">
                    Submit your profile
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
        {/* 3. The same list as a market: what these startups pay, and where */}
        <section className="hs-section" id="market">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                The board, as a market
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                What these startups pay, and where
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                {"Drawn from the "}
                {m.roles_n}
                {" roles above, as of "}
                {m.asof}.
              </p>
            </div>{" "}
            <div className="hs-grid">
              <figure className="hs-chart hs-col-7" data-reveal="rise" suppressHydrationWarning>
                <div className="hs-chart__head">
                  <h3 className="hs-h6">Pay bands by role</h3>{" "}
                  <p className="hs-body-sm hs-muted">Lowest to highest base salary offered, US dollars a year</p>
                </div>{" "}
                {m.chart_pay_all} <p className="hs-chart__note">{m.pay_note_all}</p>
              </figure>{" "}
              <div className="hs-col-5 hs-stack" data-reveal="side" suppressHydrationWarning>
                <figure className="hs-chart">
                  <div className="hs-chart__head">
                    <h3 className="hs-h6">Where the work happens</h3>
                  </div>{" "}
                  {m.chart_work_all}
                </figure>{" "}
                <figure className="hs-chart">
                  <div className="hs-chart__head">
                    <h3 className="hs-h6">Company stage</h3>
                  </div>{" "}
                  {m.chart_stage_all}
                </figure>
              </div>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="For candidates"
          title="A recruiter in your corner, from the first message to your first day"
          text="Send your profile once. It takes three minutes."
        />
      </main>
      <Footer />
    </>
  );
}
