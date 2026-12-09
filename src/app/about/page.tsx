import Link from "next/link";
import { Closing, Cta, Footer, Icon, Navbar, PHOTOS, PageChrome, Photo, SITE, SplitHeading, css } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/about",
  title: "About Hero Scouter | An AI-native recruiting firm for funded startups",
  description:
    "Hero Scouter helps companies hire the few people who matter most, and helps those people find work that fits. One network with three sides: startups, candidates and specialist recruiters.",
  audience: "company",
  nav: "about",
  tone: "sky",
  photo: "sky",
  popup: 40,
};

export const metadata = pageMetadata(PAGE);

export default function UaboutPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Hero. Template: About V1, hero split. The artwork is the firm's shape: one centre, three sides */}
      <header className="hs-hero hs-hero--photo hs-on-inverse" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority /> <Navbar page={PAGE} />{" "}
        <div className="hs-hero__split">
          <div className="hs-hero__copy">
            <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
              About
            </span>{" "}
            <SplitHeading as="h1" text={"A recruiting firm built on a network of specialist recruiters"} className="hs-h1" />{" "}
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              Hero Scouter recruits for funded startups, from pre-seed to Series C. Companies brief us once, candidates send one profile,
              and specialist recruiters source for the searches that match their desk.
            </p>{" "}
            <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
              <Cta page={PAGE} label="Book a call" />{" "}
              <a className="hs-btn hs-btn--secondary hs-btn--lg" href="#network">
                How the network fits together
              </a>
            </div>
          </div>{" "}
          <div className="hs-hero__art">
            <div
              className="hs-illus hs-illus--static"
              role="img"
              aria-label="Illustration: Hero Scouter at the centre of a radar, with companies, candidates and recruiters around it"
              data-reveal="illus" suppressHydrationWarning>
              <div className="hs-orbit">
                <span className="hs-orbit__ring" style={css({ "--i": "0" })} />
                <span className="hs-orbit__ring" style={css({ "--i": "1" })} />
                <span className="hs-orbit__ring" style={css({ "--i": "2" })} /> <span className="hs-orbit__sweep" />{" "}
                <div className="hs-orbit__center" style={css({ "--i": "3" })}>
                  <img loading="lazy" decoding="async" src="/brand/heroscouter-symbol-ink.svg" alt="" />
                </div>{" "}
                <div className="hs-orbit__arm hs-orbit__arm--outer" style={css({ "--n": "100" })}>
                  <div className="hs-orbit__pill" style={css({ "--i": "0" })}>
                    Companies
                    <span className="hs-mini__delta">
                      {m.companies_n}
                      {" hiring"}
                    </span>
                  </div>
                </div>{" "}
                <div className="hs-orbit__arm" style={css({ "--n": "35" })}>
                  <div className="hs-orbit__pill" style={css({ "--i": "1" })}>
                    Candidates
                    <span className="hs-mini__delta">
                      {m.roles_n}
                      {" roles"}
                    </span>
                  </div>
                </div>{" "}
                <div className="hs-orbit__arm hs-orbit__arm--inner" style={css({ "--n": "-133" })}>
                  <div className="hs-orbit__pill" style={css({ "--i": "2" })}>
                    Recruiters<span className="hs-mini__delta">A network</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. The shape of the firm: three parties, what each brings and gets. Template: white cards in a grey shell */}
        <section className="hs-section" id="network">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                How we are built
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                One network, three sides
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                We sit in the middle of three groups of people. We scout all year, match briefs to profiles with AI, and a recruiter speaks
                to every person before anyone is introduced.
              </p>
            </div>{" "}
            <div className="hs-shell hs-pricing" data-reveal="rise" suppressHydrationWarning>
              <article className="hs-card">
                <span className="hs-icon-box hs-icon-box--neutral">
                  <Icon name="briefcase" />
                </span>{" "}
                <h3 className="hs-h5">Companies</h3>{" "}
                <dl className="hs-kv">
                  <div>
                    <dt>Bring</dt>
                    <dd>One brief</dd>
                  </div>
                  <div>
                    <dt>Get</dt>
                    <dd>A shortlist of people already spoken to</dd>
                  </div>
                  <div>
                    <dt>Pay</dt>
                    <dd>A flat 20% fee</dd>
                  </div>
                </dl>{" "}
                <Link className="hs-link hs-link--arrow" href="/how-it-works">
                  How it works
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>{" "}
              <article className="hs-card">
                <span className="hs-icon-box hs-icon-box--neutral">
                  <Icon name="users" />
                </span>{" "}
                <h3 className="hs-h5">Candidates</h3>{" "}
                <dl className="hs-kv">
                  <div>
                    <dt>Bring</dt>
                    <dd>A three-minute profile</dd>
                  </div>
                  <div>
                    <dt>Get</dt>
                    <dd>An introduction to the hiring team</dd>
                  </div>
                  <div>
                    <dt>Pay</dt>
                    <dd>Nothing</dd>
                  </div>
                </dl>{" "}
                <Link className="hs-link hs-link--arrow" href="/candidates">
                  For candidates
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>{" "}
              <article className="hs-card">
                <span className="hs-icon-box hs-icon-box--neutral">
                  <Icon name="search" />
                </span>{" "}
                <h3 className="hs-h5">Recruiters</h3>{" "}
                <dl className="hs-kv">
                  <div>
                    <dt>Bring</dt>
                    <dd>Sourcing skill in one specialism</dd>
                  </div>
                  <div>
                    <dt>Get</dt>
                    <dd>Roles matched to them, with no client hunting</dd>
                  </div>
                  <div>
                    <dt>Earn</dt>
                    <dd>Commission after day 90</dd>
                  </div>
                </dl>{" "}
                <Link className="hs-link hs-link--arrow" href="/recruiters">
                  For recruiters
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>
            </div>
          </div>
        </section>
        {/* 3. The firm today. Template: about / stats bento, 6 / 3 / 3 */}
        <section className="hs-section" id="today">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                The firm today
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                The firm in numbers
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                {"Read from the searches we are running, as of "}
                {m.asof}.
              </p>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              <figure
                className="hs-photo-card hs-photo-card--landscape hs-on-inverse hs-col-6"
                data-reveal="side"
                style={css({ "--i": "0" })} suppressHydrationWarning>
                <Photo src={PHOTOS.meadow} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <figcaption className="hs-photo-card__body">
                  <span className="hs-tag">Why we exist</span>{" "}
                  <p className="hs-h4">The best people are rarely applying. Someone has to already know them.</p>
                </figcaption>
              </figure>{" "}
              <article className="hs-card hs-card--accent hs-col-3" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <div className="hs-stat">
                  <span className="hs-stat__value" data-count={m.roles_n}>
                    {m.roles_n}
                  </span>
                  <span className="hs-body-sm">Searches running</span>
                </div>{" "}
                <div className="hs-stat">
                  <span className="hs-stat__value" data-count={m.companies_n}>
                    {m.companies_n}
                  </span>
                  <span className="hs-body-sm">Startups hiring through us</span>
                </div>
              </article>{" "}
              <article className="hs-card hs-card--inverse hs-col-3" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <span className="hs-icon-box">
                  <Icon name="target" />
                </span>{" "}
                <div className="hs-card__body">
                  <h3 className="hs-h5">Pre-seed to Series C</h3>{" "}
                  <p className="hs-body-sm hs-muted">
                    {m.early_all}% of our live searches are at pre-seed, seed or Series A, where one hire changes the company.
                  </p>
                </div>{" "}
                <Link className="hs-link hs-link--arrow" href="/roles">
                  See what is on our radar
                  <Icon name="arrow" size="sm" />
                </Link>
              </article>
            </div>
          </div>
        </section>
        {/* 4. The people who write our notes: bylines, since there are no portraits yet */}
        <section className="hs-section" id="people">
          <div className="hs-container">
            <div className="hs-grid">
              <div className="hs-section-head hs-col-5">
                <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                  People
                </span>{" "}
                <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                  Our recruiters write down what they learn
                </h2>{" "}
                <p className="hs-body hs-muted" data-reveal="up" suppressHydrationWarning>
                  {m.posts_n}
                  {" pieces so far, on hiring for the roles we fill."}
                </p>{" "}
                <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
                  <Link className="hs-btn hs-btn--inverse hs-btn--lg" href="/blog">
                    Read the blog
                  </Link>
                  <a className="hs-link hs-link--inline" href={`mailto:${SITE.mail}`}>
                    {SITE.mail}
                  </a>
                </div>
              </div>{" "}
              <div className="hs-card hs-col-7" data-reveal="side" suppressHydrationWarning>
                <dl className="hs-kv">{m.author_rows}</dl>
              </div>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="Book a call"
          title="Tell us the role. We will tell you who is already on our radar."
          text="One call with a recruiter. You leave with a plan for the search."
        />
      </main>
      <Footer />
    </>
  );
}
