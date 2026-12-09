import Link from "next/link";
import {
  Dot,
  JobsLoop,
  KindCount,
  LogoTrack,
  ProofLogos,
  Closing,
  Cta,
  Faq,
  Footer,
  Icon,
  Navbar,
  PHOTOS,
  PageChrome,
  Photo,
  css,
} from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/",
  title: "Hero Scouter | The AI-native recruiting firm for funded startups",
  description:
    "Hero Scouter scouts exceptional people all year, so your shortlist starts with people we already know. Every candidate is spoken to before you meet them. One flat 20% fee.",
  audience: "company",
  tone: "sky",
  popup: 8,
};

export const metadata = pageMetadata(PAGE);

export default function UindexPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Hero. Template Home V1: the photograph at full brightness, centred copy */}
      <header className="hs-hero hs-hero--full hs-hero--bright hs-on-inverse" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority /> <Navbar page={PAGE} />{" "}
        <a className="hs-proof" href="#searches" data-reveal="up" suppressHydrationWarning>
          <ProofLogos />{" "}
          <span>
            <strong>
              <span>{m.companies_n}</span>
              {" companies"}
            </strong>
            {" are hiring through Hero Scouter"}
          </span>
        </a>{" "}
        <h1 className="hs-h1 hs-hero__title" aria-label="Your next hire is already on our radar" data-reveal="up" suppressHydrationWarning>
          <span aria-hidden="true">Your next</span>{" "}
          <span
            className="hs-typer"
            aria-hidden="true"
            data-phrases={'["full-stack","back-end","front-end","AI engineer","FDE","GTM","design"]'}
          >
            {/* Only the role is typed and highlighted; "hire" stays put after it (review of 2026-12-09) */}
            <span>
              <span className="hs-typer__text">full-stack</span>
              <span className="hs-typer__caret" /> hire
            </span>
          </span>{" "}
          <span className="hs-hero__dim" aria-hidden="true">
            is already on our radar
          </span>
        </h1>{" "}
        <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
          Hero Scouter is the AI-native recruiting firm for funded startups. We scout exceptional people all year, so your shortlist starts
          with people we already know.
        </p>{" "}
        <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
          <Cta page={PAGE} />{" "}
          <a className="hs-btn hs-btn--secondary hs-btn--lg" href="#how-it-works">
            See how it works
          </a>
        </div>{" "}
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. Who is hiring through us. Template Home V1: the logo loop, edge to edge */}
        <section className="hs-section hs-section--md hs-section--bleed" aria-label="Companies hiring through Hero Scouter">
          <div className="hs-marquee hs-marquee--slow hs-marquee--bleed">
            <LogoTrack />
          </div>
        </section>
        {/* 3. Proof of work, moved up after the 2026-12-09 review: the searches we are running, as role cards in two rows that drift in opposite directions, edge to edge. Logo, role, company, stage and place; no pay */}
        <section className="hs-section" id="searches">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                On our radar now
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                The searches we are running right now
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                <span>{m.roles_n}</span>
                {" searches at "}
                <span>{m.companies_n}</span>
                {
                  " companies, most at seed and Series A. If your role looks like one of these, we are already talking to people who could fill it."
                }
              </p>{" "}
              {/* "Add your role" is the action we want (review of 2026-12-09): the lime arrow button, lifted, with a ring that pulses */}
              <div className="hs-cluster hs-cluster--center" data-reveal="scale" suppressHydrationWarning>
                <button className="hs-btn-arrow hs-btn-arrow--pop" type="button" data-open="book">
                  <span>Add your role</span>
                  <span className="hs-btn-arrow__disc">
                    <Icon name="plus" size="sm" />
                  </span>
                </button>{" "}
                <Link className="hs-btn hs-btn--ghost hs-btn--lg hs-btn--underline" href="/roles">
                  {`See all ${m.roles_n} searches`}
                </Link>
              </div>
            </div>{" "}
            <div className="hs-jobs-loop" data-reveal="rise" suppressHydrationWarning>
              <JobsLoop />
            </div>
          </div>
        </section>
        {/* 3. The one idea, then the numbers. Template Home V1, About: a statement with icon chips between the words, over a three-column bento */}
        <section className="hs-section" id="radar">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Always scouting
              </span>{" "}
              <h2 className="hs-h2 hs-statement" data-lit="">
                <span>We</span> <span>scout</span> <span>exceptional</span> <span>people</span> <span>all</span> <span>year,</span>{" "}
                <span className="hs-statement__chip hs-statement__chip--sky" aria-hidden="true">
                  <Icon name="eye" size="lg" />
                </span>{" "}
                <span>so</span> <span>your</span> <span>next</span> <span>hire</span> <span>is</span>{" "}
                <span className="hs-statement__chip" aria-hidden="true">
                  <Icon name="check" size="lg" />
                </span>{" "}
                <span>someone</span> <span>we</span> <span>already</span> <span>know.</span>
              </h2>
            </div>{" "}
            <div className="hs-bento" data-stagger="">
              <figure className="hs-photo-card hs-photo-card--fill" data-reveal="side" style={css({ "--i": "0" })} suppressHydrationWarning>
                <Photo src={PHOTOS.figure} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <span className="hs-photo-card__mark">
                  <img loading="lazy" decoding="async" src="/brand/heroscouter-logo-horizontal-reverse.svg" alt="" />
                </span>{" "}
                <figcaption className="hs-photo-card__panel">
                  <div className="hs-stat">
                    <span className="hs-stat__value">
                      <span data-count={m.companies_n}>{m.companies_n}</span>
                    </span>
                    <span className="hs-body-sm hs-muted">Companies hiring through Hero Scouter right now.</span>
                  </div>
                </figcaption>
              </figure>{" "}
              <article className="hs-card" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <div className="hs-stat">
                  <span className="hs-body-sm">Spoken to before you meet them</span>
                  <span className="hs-stat__value">
                    <span data-count="100">100</span>%
                  </span>
                </div>{" "}
                <div className="hs-stack">
                  <span className="hs-avatar-stack" aria-hidden="true">
                    <span className="hs-avatar">
                      <img loading="lazy" decoding="async" src="/images/users-1.avif" alt="" />
                    </span>
                    <span className="hs-avatar">
                      <img loading="lazy" decoding="async" src="/images/users-2.avif" alt="" />
                    </span>
                    <span className="hs-avatar">
                      <img loading="lazy" decoding="async" src="/images/users-3.avif" alt="" />
                    </span>
                    <span className="hs-avatar">
                      <img loading="lazy" decoding="async" src="/images/users-4.avif" alt="" />
                    </span>
                  </span>{" "}
                  <p className="hs-body-sm hs-muted">
                    Every person on a shortlist has been assessed, spoken to and confirmed interested in your role.
                  </p>
                </div>
              </article>{" "}
              <article className="hs-card hs-card--accent" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <div className="hs-stat">
                  <span className="hs-body-sm">Searches we&apos;re running</span>
                  <span className="hs-stat__value">
                    <span data-count={m.roles_n}>{m.roles_n}</span>
                  </span>
                </div>{" "}
                <p className="hs-body-sm">Roles we are filling right now, most at seed and Series A.</p>
              </article>{" "}
              <article className="hs-card hs-card--inverse" data-reveal="side" style={css({ "--i": "3" })} suppressHydrationWarning>
                <div className="hs-stat">
                  <span className="hs-body-sm hs-muted">Point of contact</span>
                  <span className="hs-stat__value">1</span>
                </div>{" "}
                <p className="hs-body-sm hs-muted">A network of specialist sourcers behind them.</p>
              </article>
            </div>
          </div>
        </section>
        {/* 4. How it works. Three cards; each picture is the owner's streaked-sky photograph (a different part of it in each card), run to the card's edges */}
        <section className="hs-section" id="how-it-works">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                How it works
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Brief us once. We handle the rest.
              </h2>{" "}
              <Link className="hs-btn hs-btn--secondary" href="/how-it-works" data-reveal="up" suppressHydrationWarning>
                The full process, step by step
                <Icon name="arrow" size="sm" />
              </Link>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              <article className="hs-card hs-card--flush hs-col-4" data-reveal="side" style={css({ "--i": "0" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky hs-illus--lg"
                  role="img"
                  aria-label="Illustration: a role brief with four items ticked off"
                  data-reveal="illus"
                  suppressHydrationWarning
                >
                  <Photo className="hs-fit-start" src={PHOTOS.streak} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini hs-mini--inverse hs-mini--back-left">
                      <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                        <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                          What does
                        </span>
                        <span style={css({ "--i": "1" })}>great</span>
                        <span className="hs-mini__dim" style={css({ "--i": "2" })}>
                          look like?
                        </span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini">
                      <div className="hs-mini__block" style={css({ "--i": "0" })}>
                        <span className="hs-mini__label">Role brief</span>
                        <span className="hs-mini__amount">
                          <span>Founding engineer</span>
                        </span>
                        <span className="hs-mini__caption">Seed · San Francisco · In person</span>
                      </div>{" "}
                      <div className="hs-mini__rows" style={css({ "--i": "1" })}>
                        <div className="hs-mini__row" style={css({ "--i": "0" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">Role and level</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "1" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">Team and culture</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "2" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">Compensation</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "3" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">What great looks like</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">01</span>
                  <h3 className="hs-h5">Share your brief</h3>
                  <p className="hs-body-sm hs-muted">
                    Tell us the role, the team culture, the compensation and what a great hire looks like to you. The more specific you are,
                    the faster we move.
                  </p>
                </div>
              </article>{" "}
              <article className="hs-card hs-card--flush hs-col-4" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky hs-illus--lg"
                  role="img"
                  aria-label="Illustration: a radar sweeping past three candidates around the Hero Scouter symbol"
                  data-reveal="illus"
                  suppressHydrationWarning
                >
                  <Photo src={PHOTOS.streak} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-orbit">
                    <span className="hs-orbit__ring" style={css({ "--i": "0" })} />
                    <span className="hs-orbit__ring" style={css({ "--i": "1" })} />
                    <span className="hs-orbit__ring" style={css({ "--i": "2" })} /> <span className="hs-orbit__sweep" />{" "}
                    <div className="hs-orbit__center" style={css({ "--i": "3" })}>
                      <img loading="lazy" decoding="async" src="/brand/heroscouter-symbol-ink.svg" alt="" />
                    </div>{" "}
                    <div className="hs-orbit__arm hs-orbit__arm--outer" style={css({ "--n": "100" })}>
                      <div className="hs-orbit__pill" style={css({ "--i": "0" })}>
                        <img loading="lazy" decoding="async" src="/images/profile-1.avif" alt="" />
                        Back-end engineer<span className="hs-mini__delta">Spoken to</span>
                      </div>
                    </div>{" "}
                    <div className="hs-orbit__arm" style={css({ "--n": "35" })}>
                      <div className="hs-orbit__pill" style={css({ "--i": "1" })}>
                        <img loading="lazy" decoding="async" src="/images/profile-2.avif" alt="" />
                        Account executive<span className="hs-mini__delta">Interested</span>
                      </div>
                    </div>{" "}
                    <div className="hs-orbit__arm hs-orbit__arm--inner" style={css({ "--n": "-133" })}>
                      <div className="hs-orbit__pill" style={css({ "--i": "2" })}>
                        <img loading="lazy" decoding="async" src="/images/profile.avif" alt="" />
                        AI engineer<span className="hs-mini__delta">In range</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">02</span>
                  <h3 className="hs-h5">We scout and screen</h3>
                  <p className="hs-body-sm hs-muted">
                    AI reads the market while our recruiter network goes to work. Every person is assessed, spoken to and confirmed
                    interested in your role before you hear a name.
                  </p>
                </div>
              </article>{" "}
              <article className="hs-card hs-card--flush hs-col-4" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <div
                  className="hs-illus hs-illus--sky hs-illus--lg"
                  role="img"
                  aria-label="Illustration: a shortlisted candidate card with the reasons they fit and buttons to pass or interview"
                  data-reveal="illus"
                  suppressHydrationWarning
                >
                  <Photo className="hs-fit-end" src={PHOTOS.streak} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                  <div className="hs-illus__stack">
                    <div className="hs-mini hs-mini--inverse hs-mini--back-right">
                      <div className="hs-mini__bar" style={css({ "--i": "0" })}>
                        <span className="hs-mini__faces">
                          <img loading="lazy" decoding="async" src="/images/profile.avif" alt="" />
                          <img loading="lazy" decoding="async" src="/images/profile-1.avif" alt="" />
                          <img loading="lazy" decoding="async" src="/images/profile-2.avif" alt="" />
                        </span>
                        <span className="hs-mini__caption">Your shortlist</span>
                      </div>
                      <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "1" })}>
                        <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                          Not a pile
                        </span>
                        <span style={css({ "--i": "1" })}>of CVs.</span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini">
                      <div className="hs-mini__block hs-mini__block--inverse" style={css({ "--i": "0" })}>
                        <div className="hs-mini__head hs-mini__head--start">
                          <img loading="lazy" decoding="async" src="/images/profile-1.avif" alt="" />
                          <div>
                            <span className="hs-mini__title">Back-end engineer</span>
                            <span className="hs-mini__caption">8 years · payments · ready to move</span>
                          </div>
                        </div>
                      </div>{" "}
                      <div className="hs-mini__block" style={css({ "--i": "1" })}>
                        <span className="hs-mini__label">Why they fit</span>
                      </div>{" "}
                      <div className="hs-mini__rows" style={css({ "--i": "2" })}>
                        <div className="hs-mini__row" style={css({ "--i": "0" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">Has built what you need</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "1" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">Spoken to and interested</span>
                          </div>
                        </div>{" "}
                        <div className="hs-mini__row" style={css({ "--i": "2" })}>
                          <span className="hs-mini__dot">
                            <svg aria-hidden="true">
                              <use href="#i-check" />
                            </svg>
                          </span>
                          <div>
                            <span className="hs-mini__label">Inside your salary range</span>
                          </div>
                        </div>
                      </div>{" "}
                      <div className="hs-mini__actions" style={css({ "--i": "3" })}>
                        <span className="hs-mini__btn">Pass</span>
                        <span className="hs-mini__btn hs-mini__btn--accent">Interview</span>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                <div className="hs-card__body">
                  <span className="hs-label hs-muted">03</span>
                  <h3 className="hs-h5">You meet a shortlist</h3>
                  <p className="hs-body-sm hs-muted">
                    A few people worth your time, each with the reasoning behind them. Interview at your pace, with one point of contact
                    throughout.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* 5. The claim at poster size: three cards that stack as the page scrolls, each over one of the owner's pictures (banknotes, sprinters, hands). The figures are the owner's.
   CLAIMS TO CONFIRM before launch: what "10x cheaper" and "2x faster" are measured against, and that the first profile does arrive within the hour */}
        <section className="hs-section" id="numbers">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                In numbers
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Cheaper, faster and better than an agency
              </h2>
            </div>{" "}
            <ol className="hs-mega">
              <li className="hs-mega__card hs-mega__card--photo" data-reveal="rise" suppressHydrationWarning>
                <Photo src={PHOTOS.cash} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <span className="hs-label hs-mega__label">Cost</span>{" "}
                <div
                  className="hs-mega__art hs-tally"
                  role="img"
                  aria-label="Ten discs for a traditional agency fee, one disc for Hero Scouter"
                >
                  <span className="hs-body-sm">A traditional agency fee</span>
                  <span className="hs-tally__row" /> <span className="hs-body-sm">Hero Scouter</span>
                  <span className="hs-tally__row hs-tally__row--one" />
                </div>{" "}
                <p className="hs-mega__figure">
                  <span data-count="10">10</span>
                  <span className="hs-mega__unit">×</span>
                </p>{" "}
                <div className="hs-mega__body">
                  <h3 className="hs-h3">cheaper</h3>
                  <p className="hs-body-lg">
                    than a traditional agency search, once you count the weeks the seat sits empty. One flat 20% fee for every role.
                  </p>
                </div>
              </li>
              <li className="hs-mega__card hs-mega__card--photo" style={css({ "--i": "1" })} data-reveal="rise" suppressHydrationWarning>
                <Photo src={PHOTOS.run} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <span className="hs-label hs-mega__label">Speed</span>{" "}
                <div
                  className="hs-mega__art hs-pace"
                  role="img"
                  aria-label="Two bars: a traditional search, and a Hero Scouter search that is half as long"
                >
                  <span className="hs-body-sm">A traditional search</span>
                  <span className="hs-pace__bar" /> <span className="hs-body-sm">Hero Scouter</span>
                  <span className="hs-pace__bar hs-pace__bar--us" />
                </div>{" "}
                <p className="hs-mega__figure">
                  <span data-count="2">2</span>
                  <span className="hs-mega__unit">×</span>
                </p>{" "}
                <div className="hs-mega__body">
                  <h3 className="hs-h3">faster</h3>
                  <p className="hs-body-lg">from brief to accepted offer, because the search starts with people we already know.</p>
                </div>
              </li>
              <li
                className="hs-mega__card hs-mega__card--photo hs-mega__card--long"
                style={css({ "--i": "2" })}
                data-reveal="rise"
                suppressHydrationWarning
              >
                <Photo src={PHOTOS.rocks} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <span className="hs-label hs-mega__label">Quality</span>{" "}
                <div
                  className="hs-mega__art hs-screen"
                  role="img"
                  aria-label="Three checks ticked in turn: assessed, spoken to, confirmed interested"
                >
                  <span className="hs-screen__row" style={css({ "--i": "0" })}>
                    <Dot />
                    Assessed against your brief
                  </span>
                  <span className="hs-screen__row" style={css({ "--i": "1" })}>
                    <Dot />
                    Spoken to by a recruiter
                  </span>
                  <span className="hs-screen__row" style={css({ "--i": "2" })}>
                    <Dot />
                    Confirmed interested in your role
                  </span>
                </div>{" "}
                <p className="hs-mega__figure">
                  <span data-count="100">100</span>
                  <span className="hs-mega__unit">%</span>
                </p>{" "}
                <div className="hs-mega__body">
                  <h3 className="hs-h3">spoken to before you meet them</h3>
                  <p className="hs-body-lg">
                    Every person on your shortlist has been assessed, spoken to and confirmed interested in your role.
                  </p>
                </div>
              </li>
              <li className="hs-mega__card hs-mega__card--photo" style={css({ "--i": "3" })} data-reveal="rise" suppressHydrationWarning>
                <Photo className="hs-fit-end" src={PHOTOS.hands} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <span className="hs-label hs-mega__label">First person</span>{" "}
                <div
                  className="hs-mega__art hs-dial"
                  role="img"
                  aria-label="A clock hand going round once, then the first candidate profile arriving"
                >
                  <span className="hs-dial__face">
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                      <circle className="hs-dial__track" cx="20" cy="20" r="17" />
                      <circle className="hs-dial__arc" cx="20" cy="20" r="17" pathLength="100" />
                    </svg>
                    <span className="hs-dial__hand" />
                  </span>{" "}
                  <span className="hs-dial__pill">
                    <img loading="lazy" decoding="async" src="/images/profile-1.avif" alt="" />
                    First profile sent
                  </span>
                </div>{" "}
                <p className="hs-mega__figure">
                  1<span className="hs-mega__unit">hr</span>
                </p>{" "}
                <div className="hs-mega__body">
                  <h3 className="hs-h3">to your first person</h3>
                  <p className="hs-body-lg">Brief us on a call. The first profile is with you within the hour.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        {/* 6. Why this is different from an agency */}
        <section className="hs-section" id="why">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Why not an agency
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                An agency starts looking when you sign. We started months ago.
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Most searches are a cold start. Ours begin with people we have already scouted, spoken to and kept in touch with.
              </p>
            </div>{" "}
            <div className="hs-compare" data-reveal="rise" suppressHydrationWarning>
              <article className="hs-card">
                <div className="hs-compare__head">
                  <span className="hs-label hs-muted">The usual way</span>
                  <h3 className="hs-h5">A traditional agency</h3>
                </div>{" "}
                <ul className="hs-compare__rows">
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-close" />
                    </svg>
                    <span>Starts sourcing after the contract is signed</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-close" />
                    </svg>
                    <span>Sends a stack of CVs and leaves the sorting to you</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-close" />
                    </svg>
                    <span>One recruiter, with the reach of one recruiter</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-close" />
                    </svg>
                    <span>The seat stays empty while the search starts from zero</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-close" />
                    </svg>
                    <span>Fees that change with the role and its seniority</span>
                  </li>
                </ul>
              </article>{" "}
              <article className="hs-card hs-card--inverse">
                <div className="hs-compare__head">
                  <span className="hs-label hs-muted">Our way</span>
                  <h3 className="hs-h5">Hero Scouter</h3>
                </div>{" "}
                <ul className="hs-compare__rows">
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>Scouts all year, so your search starts with people we already know</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>Every candidate is assessed, spoken to and confirmed interested in your role</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>A network of specialist sourcers behind one point of contact</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>A shorter search, so the empty seat costs you less</span>
                  </li>
                  <li>
                    <svg className="hs-icon" aria-hidden="true">
                      <use href="#i-check" />
                    </svg>
                    <span>One flat 20% fee for every role</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* 7. Hire for: the kinds of role we scout, as a constellation. Each star links to those roles on the board; the counts come from data/roles.js */}
        <section className="hs-section" id="hire-for">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Hire for
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Every role we scout, on one map
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Pick the kind of person you need. We are already in conversation with people who do that work.
              </p>
            </div>{" "}
            <div className="hs-constellation" data-reveal="rise" suppressHydrationWarning>
              <Photo src={PHOTOS.haze} alt="" sizes="100vw" />{" "}
              <svg className="hs-constellation__lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <line x1="6" y1="62" x2="9" y2="24" />
                <line x1="9" y1="24" x2="33" y2="16" />
                <line x1="9" y1="24" x2="24" y2="52" />
                <line x1="24" y1="52" x2="6" y2="62" />
                <line x1="24" y1="52" x2="17" y2="84" />
                <line x1="24" y1="52" x2="43" y2="66" />
                <line x1="33" y1="16" x2="43" y2="66" />
                <line x1="33" y1="16" x2="57" y2="30" />
                <line x1="43" y1="66" x2="56" y2="84" />
                <line x1="57" y1="30" x2="71" y2="54" />
                <line x1="57" y1="30" x2="86" y2="18" />
                <line x1="71" y1="54" x2="93" y2="70" />
                <line x1="71" y1="54" x2="56" y2="84" />
                <line x1="56" y1="84" x2="75" y2="90" />
                <line x1="93" y1="70" x2="75" y2="90" />
              </svg>{" "}
              <ul className="hs-constellation__stars" aria-label="Kinds of role">
                <li>
                  <Link className="hs-star hs-star--1" href={"/roles?team=Engineering&q=full-stack"} style={css({ "--i": "0" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Full-stack engineers "}
                      <KindCount kinds="Full-Stack" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--2" href={"/roles?team=Engineering&q=backend"} style={css({ "--i": "1" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Back-end engineers "}
                      <KindCount kinds="Backend" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--3" href={"/roles?team=Engineering&q=ai"} style={css({ "--i": "2" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"AI engineers "}
                      <KindCount kinds="AI,Research,Research Engineering" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--4" href={"/roles?team=Engineering&q=forward+deployed"} style={css({ "--i": "3" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Forward deployed engineers "}
                      <KindCount kinds="FDE/Solutions" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--5" href={"/roles?team=Engineering&q=machine+learning"} style={css({ "--i": "4" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Machine learning engineers "}
                      <KindCount kinds="Machine Learning" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--6" href={"/roles?team=Engineering&q=frontend"} style={css({ "--i": "5" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Front-end engineers "}
                      <KindCount kinds="Frontend" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--7" href={"/roles?team=Go-to-market&q=account+executive"} style={css({ "--i": "6" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Account executives "}
                      <KindCount kinds="Account Executive" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--8" href={"/roles?team=Go-to-market&q=sales"} style={css({ "--i": "7" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Founding sales "}
                      <KindCount kinds="Sales" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="hs-star hs-star--9 hs-star--left"
                    href={"/roles?team=Go-to-market&q=marketing"}
                    style={css({ "--i": "8" })}
                  >
                    <span className="hs-star__dot" />
                    <span>
                      {"Marketing and growth "}
                      <KindCount kinds="Marketing" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    className="hs-star hs-star--10 hs-star--left"
                    href={"/roles?team=Go-to-market&q=customer+success"}
                    style={css({ "--i": "9" })}
                  >
                    <span className="hs-star__dot" />
                    <span>
                      {"Customer success "}
                      <KindCount kinds="Customer Success" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--11" href="/roles?team=Operations" style={css({ "--i": "10" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Operations "}
                      <KindCount kinds="Operations,Legal" />
                    </span>
                  </Link>
                </li>
                <li>
                  <Link className="hs-star hs-star--12" href="/roles?team=Product+%26+design" style={css({ "--i": "11" })}>
                    <span className="hs-star__dot" />
                    <span>
                      {"Product and design "}
                      <KindCount kinds="Design,Product Management" />
                    </span>
                  </Link>
                </li>
              </ul>
            </div>{" "}
            <div className="hs-cluster hs-cluster--center" data-reveal="up" suppressHydrationWarning>
              <span className="hs-body-sm hs-muted">Or by team and sector:</span>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--sm" href="/hire/engineering">
                Engineering
              </Link>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--sm" href="/hire/go-to-market">
                Go-to-market
              </Link>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--sm" href="/hire/ai">
                AI
              </Link>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--sm" href="/hire/fintech">
                Fintech
              </Link>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--sm" href="/hire/healthcare">
                Healthcare
              </Link>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--sm" href="/hire/consumer-tech">
                Consumer tech
              </Link>
            </div>
          </div>
        </section>
        {/* 9. Client stories. Template Home V1, Testimonials: photo cards in a row that scrolls sideways.
   PLACEHOLDERS: the quotes, names and portraits below are stand-ins. Replace all three with real clients, with their permission, before launch */}
        <section className="hs-section" id="stories">
          <div className="hs-container">
            <div className="hs-head-row">
              <div className="hs-section-head">
                <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                  Client stories
                </span>{" "}
                <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                  Don’t take our word for it
                </h2>{" "}
                <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                  Founders and hiring leads on working with Hero Scouter.
                </p>
              </div>{" "}
              <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
                <button
                  className="hs-icon-btn hs-icon-btn--lg"
                  type="button"
                  data-scroll="prev"
                  aria-controls="story-row"
                  aria-label="Previous story"
                >
                  <Icon name="arrow-left" />
                </button>{" "}
                <button
                  className="hs-icon-btn hs-icon-btn--lg"
                  type="button"
                  data-scroll="next"
                  aria-controls="story-row"
                  aria-label="Next story"
                >
                  <Icon name="arrow" />
                </button>
              </div>
            </div>{" "}
            <ul className="hs-scroller" id="story-row" tabIndex={0} aria-label="Client stories" data-reveal="rise" suppressHydrationWarning>
              <li>
                <figure className="hs-photo-card hs-on-inverse">
                  <img src="/images/testimonials-img-1.avif" alt="" loading="lazy" />{" "}
                  <blockquote className="hs-photo-card__body">
                    <Icon name="quote" size="lg" />
                    <p className="hs-body">“Client quote goes here: the quality of the people on the shortlist.”</p>
                  </blockquote>{" "}
                  <figcaption>Name, title, company</figcaption>
                </figure>
              </li>
              <li>
                <figure className="hs-photo-card hs-on-inverse">
                  <img src="/images/testimonials-img-2.avif" alt="" loading="lazy" />{" "}
                  <blockquote className="hs-photo-card__body">
                    <Icon name="quote" size="lg" />
                    <p className="hs-body">“Client quote goes here: how quickly the first candidates arrived.”</p>
                  </blockquote>{" "}
                  <figcaption>Name, title, company</figcaption>
                </figure>
              </li>
              <li>
                <figure className="hs-photo-card hs-on-inverse">
                  <img src="/images/testimonials-img-3.avif" alt="" loading="lazy" />{" "}
                  <blockquote className="hs-photo-card__body">
                    <Icon name="quote" size="lg" />
                    <p className="hs-body">“Client quote goes here: what the team was like to work with.”</p>
                  </blockquote>{" "}
                  <figcaption>Name, title, company</figcaption>
                </figure>
              </li>
              <li>
                <figure className="hs-photo-card hs-on-inverse">
                  <img src="/images/testimonials-img-4.avif" alt="" loading="lazy" />{" "}
                  <blockquote className="hs-photo-card__body">
                    <Icon name="quote" size="lg" />
                    <p className="hs-body">“Client quote goes here: a hire who is still doing great work.”</p>
                  </blockquote>{" "}
                  <figcaption>Name, title, company</figcaption>
                </figure>
              </li>
            </ul>
          </div>
        </section>
        {/* 10. More customer love: a wall of shorter quotes.
   PLACEHOLDERS: every quote and name below is a stand-in that says so. Replace with real clients, with their permission, before launch */}
        <section className="hs-section" id="love">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                More customer love
              </h2>
            </div>{" "}
            <ul className="hs-wall" id="love-wall" data-more-list="" data-stagger="">
              <li data-reveal="rise" style={css({ "--i": "0" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>
                    “Client quote goes here. A longer one fits this spot: what the role was, how quickly the first profiles arrived, and
                    what the hire has done since joining.”
                  </blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "1" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>“Client quote goes here: two lines on the quality of the shortlist.”</blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "2" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>“Client quote goes here: a single line works well.”</blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "3" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>“Client quote goes here: what working with one point of contact was like, week to week.”</blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "4" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>
                    “Client quote goes here. A founder on a first engineering hire: the brief, the people they met, and how long it took
                    from call to signed offer.”
                  </blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "5" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>“Client quote goes here: short and warm.”</blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "6" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>“Client quote goes here: how this compared with the agencies they had used before.”</blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "7" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>“Client quote goes here: a hiring lead on a go-to-market search.”</blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
              <li data-reveal="rise" style={css({ "--i": "8" })} suppressHydrationWarning>
                <figure className="hs-card hs-quote hs-quote--sm">
                  <blockquote>
                    “Client quote goes here. A longer one: the role had been unfilled for months, what changed after the first call, and why
                    they came back for the next hire.”
                  </blockquote>
                  <figcaption>
                    <span className="hs-avatar" aria-hidden="true">
                      <Icon name="users" />
                    </span>
                    <span className="hs-quote__who">
                      <strong>Client name</strong>
                      <span className="hs-muted">Title, company</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            </ul>{" "}
            {/* Review of 2026-12-10: the wall shows a first batch (six, three on a phone) and loads the rest a batch at a time */}
            <div className="hs-more">
              <button className="hs-btn hs-btn--secondary hs-btn--lg" type="button" data-more="love-wall" aria-controls="love-wall">
                View more
                <Icon name="chevron" size="sm" />
              </button>
            </div>
          </div>
        </section>
        {/* 11. Questions */}
        <section className="hs-section" id="faq">
          <div className="hs-container hs-container--prose">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Questions
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                What hiring teams ask us first
              </h2>
            </div>{" "}
            <div className="hs-accordion" data-stagger="">
              <details
                className="hs-accordion__item"
                name="faq"
                open
                data-reveal="side"
                style={css({ "--i": "0" })}
                suppressHydrationWarning
              >
                <summary>
                  Which roles do you hire for?
                  <span className="hs-accordion__icon">
                    <svg className="hs-icon hs-icon--sm" aria-hidden="true">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="hs-accordion__panel">
                  <p>
                    Engineering is the largest group: full-stack, back-end, AI and machine learning, and forward deployed engineers. We also
                    hire go-to-market roles such as account executives, sales, marketing and customer success, along with operations,
                    product and design. Most of our clients are seed and Series A startups.
                  </p>
                </div>
              </details>{" "}
              <Faq q="Do you cover our location?">{m.place_line}</Faq>{" "}
              <details className="hs-accordion__item" name="faq" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <summary>
                  What does AI-native mean in practice?
                  <span className="hs-accordion__icon">
                    <svg className="hs-icon hs-icon--sm" aria-hidden="true">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="hs-accordion__panel">
                  <p>
                    AI does the reading: it goes through far more profiles than a person could and keeps track of strong people over time.
                    Recruiters make the judgement calls. Every candidate we send has been assessed, spoken to and confirmed interested in
                    your specific role.
                  </p>
                </div>
              </details>{" "}
              <details className="hs-accordion__item" name="faq" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <summary>
                  Who will I work with?
                  <span className="hs-accordion__icon">
                    <svg className="hs-icon hs-icon--sm" aria-hidden="true">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="hs-accordion__panel">
                  <p>
                    One point of contact. Behind that person is a network of specialist sourcers, so you get the output of a full team
                    without managing one.
                  </p>
                </div>
              </details>{" "}
              <details className="hs-accordion__item" name="faq" data-reveal="side" style={css({ "--i": "3" })} suppressHydrationWarning>
                <summary>
                  What does it cost?
                  <span className="hs-accordion__icon">
                    <svg className="hs-icon hs-icon--sm" aria-hidden="true">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="hs-accordion__panel">
                  <p>A flat 20% fee for every role. We confirm it with you in writing on the first call, before any work starts.</p>
                </div>
              </details>{" "}
              <details className="hs-accordion__item" name="faq" data-reveal="side" style={css({ "--i": "4" })} suppressHydrationWarning>
                <summary>
                  How do we start?
                  <span className="hs-accordion__icon">
                    <svg className="hs-icon hs-icon--sm" aria-hidden="true">
                      <use href="#i-plus" />
                    </svg>
                  </span>
                </summary>
                <div className="hs-accordion__panel">
                  <p>
                    Book a call and tell us the role, the team culture, the compensation and what a great hire looks like to you. The search
                    starts from that brief.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="Book a call"
          title="Tell us the role. Meet who is already on our radar."
          text="One call with a recruiter. You leave with a plan for the search."
        />
      </main>
      <Footer />
    </>
  );
}
