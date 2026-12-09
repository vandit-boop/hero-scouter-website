import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Closing, Cta, Faq, Footer, Icon, Navbar, PHOTOS, PageChrome, Photo, SplitHeading, css } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { LANDINGS, hireContext, landingBySlug } from "@/lib/landings";

/** Only the pages written at build time exist; anything else is a 404. */
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };


export function generateStaticParams() {
  return LANDINGS.map((l) => ({ slug: l.slug }));
}

function pageFor(slug: string) {
  const L = landingBySlug(slug);
  if (!L) notFound();
  const m = hireContext(L);
  const PAGE: PageMeta & { path: string } = {
    path: `/hire/${L.slug}`,
    audience: "company",
    nav: L.slug,
    tone: "sky",
    photo: "sky",
    popup: 10,
    title: `Hire ${L.label} talent | Hero Scouter`,
    description: m.description,
  };
  return { m, PAGE };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { PAGE } = pageFor((await params).slug);
  return pageMetadata(PAGE);
}

export default async function HirePage({ params }: Props) {
  const { m, PAGE } = pageFor((await params).slug);
  return (
    <>
      {/* 1. Hero: the niche, with what is on the radar for it right now */}
      <header className="hs-hero hs-hero--photo hs-on-inverse" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority /> <Navbar page={PAGE} />{" "}
        <div className="hs-hero__split">
          <div className="hs-hero__copy">
            <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
              {"Hire for "}
              {m.label}
            </span>{" "}
            <SplitHeading as="h1" text={`${m.h1}`} className="hs-h1" />{" "}
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              {m.sub}
            </p>{" "}
            <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
              <Cta page={PAGE} label="Book a call" />{" "}
              <a className="hs-btn hs-btn--secondary hs-btn--lg" href="#market">
                See the live market
              </a>
            </div>{" "}
            <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
              <span className="hs-pulse" aria-hidden="true" />
              <span>
                <strong>
                  {m.n}
                  {" live "}
                  {m.label}
                  {" searches"}
                </strong>
                {" at "}
                {m.companies}
                {" startups right now"}
              </span>
            </p>
          </div>{" "}
          <div className="hs-hero__art">
            <div
              className="hs-illus hs-illus--static"
              role="img"
              aria-label={`Illustration: a radar showing the ${m.label} roles we are searching for most right now`}
              data-reveal="illus" suppressHydrationWarning>
              <div className="hs-orbit">
                <span className="hs-orbit__ring" style={css({ "--i": "0" })} />
                <span className="hs-orbit__ring" style={css({ "--i": "1" })} />
                <span className="hs-orbit__ring" style={css({ "--i": "2" })} /> <span className="hs-orbit__sweep" />{" "}
                <div className="hs-orbit__center" style={css({ "--i": "3" })}>
                  <img loading="lazy" decoding="async" src="/brand/heroscouter-symbol-ink.svg" alt="" />
                </div>{" "}
                {m.pills}
              </div>
            </div>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. Why this niche is hard, and what we do about it */}
        <section className="hs-section" id="why">
          <div className="hs-container">
            <div className="hs-grid">
              <div className="hs-section-head hs-col-5">
                <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                  Why it is hard
                </span>{" "}
                <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                  {m.why_title}
                </h2>{" "}
                <p className="hs-body hs-muted" data-reveal="up" suppressHydrationWarning>
                  {m.why_lead}
                </p>
              </div>{" "}
              <div className="hs-card hs-col-7" data-reveal="side" suppressHydrationWarning>
                <ol className="hs-numbered">{m.why_points}</ol>
              </div>
            </div>
          </div>
        </section>
        {/* 3. The market, drawn from our own live searches */}
        <section className="hs-section" id="market">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                On our radar now
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                {"The "}
                {m.label}
                {" market, from the searches we are running"}
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                {"These are the "}
                {m.n} {m.label}
                {" roles we are searching for today, as of "}
                {m.asof}.
              </p>
            </div>{" "}
            <ul className="hs-stats" data-reveal="rise" suppressHydrationWarning>
              <li>
                <span className="hs-stat__value" data-count={m.n}>
                  {m.n}
                </span>
                <span className="hs-body-sm hs-muted">
                  {m.label.charAt(0).toUpperCase() + m.label.slice(1)}
                  {" searches we are running"}
                </span>
              </li>
              <li>
                <span className="hs-stat__value" data-count={m.companies}>
                  {m.companies}
                </span>
                <span className="hs-body-sm hs-muted">Startups hiring</span>
              </li>
              <li>
                <span className="hs-stat__value">{m.top_pay}</span>
                <span className="hs-body-sm hs-muted">Top of the highest pay band below</span>
              </li>
              <li>
                <span className="hs-stat__value">{m.early}%</span>
                <span className="hs-body-sm hs-muted">At pre-seed, seed or Series A</span>
              </li>
            </ul>{" "}
            <figure className="hs-chart" data-reveal="rise" suppressHydrationWarning>
              <div className="hs-chart__head">
                <h3 className="hs-h6">Pay bands by role</h3>{" "}
                <p className="hs-body-sm hs-muted">Lowest to highest base salary offered, US dollars a year</p>
              </div>{" "}
              {m.chart_pay} <p className="hs-chart__note">{m.pay_note}</p>
            </figure>
          </div>
        </section>
        {/* 4. Live searches in this niche */}
        <section className="hs-section" id="searches">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Roles we fill
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                {m.roles_title}
              </h2>{" "}
              <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
                {m.tags}
              </div>
            </div>{" "}
            <div className="hs-table-wrap" data-reveal="rise" suppressHydrationWarning>
              <table className="hs-table">
                <thead>
                  <tr>
                    <th scope="col">Role</th>
                    <th scope="col">Company</th>
                    <th scope="col">Stage</th>
                    <th scope="col">Location</th>
                    <th scope="col" className="is-num">
                      Pay
                    </th>
                  </tr>
                </thead>
                <tbody>{m.rows}</tbody>
              </table>
            </div>{" "}
            <div className="hs-cluster">
              <Link className="hs-btn hs-btn--inverse hs-btn--lg" href={m.board}>
                {`See all ${m.n} ${m.label} searches`}
              </Link>{" "}
              <button className="hs-btn hs-btn--ghost hs-btn--lg" type="button" data-open="book">
                Add your role to the list
              </button>
            </div>
          </div>
        </section>
        {/* 5. The process and the terms, in three cards. Template: service cards */}
        <section className="hs-section" id="how">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                How it works
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                One call from you. The rest is ours.
              </h2>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "0" })} suppressHydrationWarning>
                <span className="hs-icon-box hs-icon-box--neutral">
                  <Icon name="phone" />
                </span>{" "}
                <div className="hs-card__body">
                  <h3 className="hs-h5">You brief us once</h3>
                  <p className="hs-body-sm hs-muted">
                    The role, the team, the compensation and what a great hire looks like to you. We agree the fee on the same call.
                  </p>
                </div>{" "}
                <Link className="hs-link hs-link--arrow" href="/how-it-works">
                  The six steps
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>{" "}
              <article className="hs-card hs-col-4" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <span className="hs-icon-box hs-icon-box--neutral">
                  <Icon name="users" />
                </span>{" "}
                <div className="hs-card__body">
                  <h3 className="hs-h5">You meet a shortlist</h3>
                  <p className="hs-body-sm hs-muted">
                    A few people, each assessed against your brief, spoken to by a recruiter and confirmed interested in your role.
                  </p>
                </div>{" "}
                <Link className="hs-link hs-link--arrow" href="/how-it-works#shortlist">
                  What a shortlist entry contains
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>{" "}
              <article className="hs-card hs-card--accent hs-col-4" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <span className="hs-icon-box">
                  <Icon name="dollar" />
                </span>{" "}
                <div className="hs-card__body">
                  <h3 className="hs-h5">One flat 20% fee</h3>
                  <p className="hs-body-sm">
                    The same fee for every role, confirmed in writing on the first call. Faster than an agency, so the seat costs you less
                    while it sits empty.
                  </p>
                </div>{" "}
                <Link className="hs-link hs-link--arrow" href="/pricing">
                  How the fee works
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>
            </div>
          </div>
        </section>
        {/* 6. Reading */}
        <section className="hs-section" id="reading">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                From our notes
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                {"What we have learned hiring for "}
                {m.label}
              </h2>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              {m.posts}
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
                {"Hiring for "}
                {m.label}
                {" with us"}
              </h2>
            </div>{" "}
            <div className="hs-accordion" data-stagger="">
              {m.faq_first}{" "}
              <Faq q="What does it cost?">
                {
                  "A flat 20% fee for every role, confirmed in writing on the first call before any work starts. "
                }
                <Link className="hs-link hs-link--inline" href="/pricing">
                  How the fee works
                </Link>
                .
              </Faq>{" "}
              <Faq q="How do you find people who are not looking?">
                {
                  "We scout all year and keep in touch with strong people between searches. When your brief arrives, AI matches it against far more profiles than a person could read, and recruiters speak to each match before you hear a name. "
                }
                <Link className="hs-link hs-link--inline" href="/how-it-works">
                  The full process
                </Link>
                .
              </Faq>{" "}
              <Faq q="Who will we work with?">
                One point of contact from brief to offer, with a network of specialist sourcers behind them.
              </Faq>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="Book a call"
          title={<>{m.cta_title}</>}
          text="One call with a recruiter. You leave with a plan for the search."
        />
      </main>
      <Footer />
    </>
  );
}
