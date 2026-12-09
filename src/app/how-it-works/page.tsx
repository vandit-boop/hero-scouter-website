import Link from "next/link";
import { Closing, Cta, Dot, Faq, Footer, Icon, Navbar, PHOTOS, PageChrome, Photo, SplitHeading, css } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/how-it-works",
  title: "How Hero Scouter works | From always-on scouting to an accepted offer",
  description:
    "The whole process: we scout all year, you brief us once, AI reads the market while recruiters speak to people, and you meet a short list. One flat 20% fee.",
  audience: "company",
  nav: "how-it-works",
  tone: "sky",
  photo: "field",
  popup: 25,
};

export const metadata = pageMetadata(PAGE);

export default function UhowUitUworksPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Hero: the claim of this page is about time, so the artwork is a search that is already running */}
      <header className="hs-hero hs-hero--photo hs-on-inverse" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority /> <Navbar page={PAGE} />{" "}
        <div className="hs-hero__split">
          <div className="hs-hero__copy">
            <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
              How it works
            </span>{" "}
            <SplitHeading as="h1" text={"A search that starts before you call"} className="hs-h1" />{" "}
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              Most searches begin at zero on the day a contract is signed. Ours begin with people we have already scouted and spoken to.
              This is the whole process, from the work we do all year to an accepted offer.
            </p>{" "}
            <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
              <Cta page={PAGE} label="Book a call" />{" "}
              <a className="hs-btn hs-btn--secondary hs-btn--lg" href="#process">
                See the six steps
              </a>
            </div>{" "}
            <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
              <span className="hs-pulse" aria-hidden="true" />
              <span>
                <strong>
                  {m.roles_n}
                  {" searches"}
                </strong>
                {" running today at "}
                {m.companies_n}
                {" startups"}
              </span>
            </p>
          </div>{" "}
          <div className="hs-hero__art">
            <div
              className="hs-illus"
              role="img"
              aria-label="Illustration: a search status card. Scouting, brief and search are done; shortlist is next."
              data-reveal="illus" suppressHydrationWarning>
              <div className="hs-illus__stack">
                <div className="hs-mini hs-mini--inverse hs-mini--back-left">
                  <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                    <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                      Started
                    </span>
                    <span style={css({ "--i": "1" })}>before</span>
                    <span className="hs-mini__dim" style={css({ "--i": "2" })}>
                      you called
                    </span>
                  </div>
                </div>{" "}
                <div className="hs-mini">
                  <div className="hs-mini__block" style={css({ "--i": "0" })}>
                    <span className="hs-mini__label">Your search</span>
                    <span className="hs-mini__amount">
                      <span>Founding engineer</span>
                    </span>
                    <span className="hs-mini__caption">Seed · San Francisco · In person</span>
                  </div>{" "}
                  <div className="hs-mini__rows" style={css({ "--i": "1" })}>
                    <div className="hs-mini__row" style={css({ "--i": "0" })}>
                      <Dot icon="check" />
                      <div>
                        <span className="hs-mini__label">Scouted all year</span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini__row" style={css({ "--i": "1" })}>
                      <Dot icon="check" />
                      <div>
                        <span className="hs-mini__label">Brief taken</span>
                      </div>
                    </div>{" "}
                    <div className="hs-mini__row" style={css({ "--i": "2" })}>
                      <Dot icon="check" />
                      <div>
                        <span className="hs-mini__label">Search running</span>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="hs-mini__ledger is-active" style={css({ "--i": "2" })}>
                    <span>Next: your shortlist</span>
                    <span>04</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. The process: a rail that fills as the page is read */}
        <section className="hs-section" id="process">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                The process
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Six steps. You are needed in three.
              </h2>
            </div>{" "}
            <ol className="hs-rail">
              <li className="hs-rail__fill" aria-hidden="true" />
              <li className="hs-rail__item">
                <span className="hs-rail__node" aria-hidden="true" />{" "}
                <div className="hs-rail__body" data-reveal="up" suppressHydrationWarning>
                  <span className="hs-rail__when">Before you call</span> <h3 className="hs-h4">We scout all year</h3>{" "}
                  <p className="hs-body hs-muted">
                    We do not wait for a brief to start looking. We keep track of strong engineers, go-to-market people and operators at
                    startups, and we stay in touch with them between searches.
                  </p>{" "}
                  <ul className="hs-check-list">
                    <li>
                      <Icon name="check" size="sm" />
                      Your search starts with people we already know
                    </li>
                    <li>
                      <Icon name="check" size="sm" />
                      Done by us, with no client attached yet
                    </li>
                  </ul>
                </div>{" "}
                <div className="hs-rail__art">
                  <div
                    className="hs-illus hs-illus--sky hs-illus--static"
                    role="img"
                    aria-label="Illustration: a radar with three people on it, each with a note about what we know"
                    data-reveal="illus" suppressHydrationWarning>
                    <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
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
                          Staff engineer<span className="hs-mini__delta">Known 8 months</span>
                        </div>
                      </div>{" "}
                      <div className="hs-orbit__arm" style={css({ "--n": "35" })}>
                        <div className="hs-orbit__pill" style={css({ "--i": "1" })}>
                          <img loading="lazy" decoding="async" src="/images/profile-2.avif" alt="" />
                          Founding AE<span className="hs-mini__delta">Free from Q1</span>
                        </div>
                      </div>{" "}
                      <div className="hs-orbit__arm hs-orbit__arm--inner" style={css({ "--n": "-133" })}>
                        <div className="hs-orbit__pill" style={css({ "--i": "2" })}>
                          <img loading="lazy" decoding="async" src="/images/profile.avif" alt="" />
                          ML engineer<span className="hs-mini__delta">Spoken to</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="hs-rail__item">
                <span className="hs-rail__node" aria-hidden="true" />{" "}
                <div className="hs-rail__body" data-reveal="up" suppressHydrationWarning>
                  <span className="hs-rail__when">First call · you</span> <h3 className="hs-h4">You brief us once</h3>{" "}
                  <p className="hs-body hs-muted">
                    Tell us the role, the team culture, the compensation and what a great hire looks like to you. We agree the fee on this
                    call, before any work starts. The more specific you are, the faster we move.
                  </p>{" "}
                  <ul className="hs-check-list">
                    <li>
                      <Icon name="check" size="sm" />
                      One point of contact takes the brief and keeps it
                    </li>
                    <li>
                      <Icon name="check" size="sm" />
                      Nothing to pay at this stage
                    </li>
                  </ul>
                </div>{" "}
                <div className="hs-rail__art">
                  <div
                    className="hs-illus hs-illus--sky"
                    role="img"
                    aria-label="Illustration: a role brief with four items ticked off"
                    data-reveal="illus" suppressHydrationWarning>
                    <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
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
                          <span className="hs-mini__caption">Taken on the first call</span>
                        </div>{" "}
                        <div className="hs-mini__rows" style={css({ "--i": "1" })}>
                          <div className="hs-mini__row" style={css({ "--i": "0" })}>
                            <Dot icon="check" />
                            <div>
                              <span className="hs-mini__label">Role and level</span>
                            </div>
                          </div>{" "}
                          <div className="hs-mini__row" style={css({ "--i": "1" })}>
                            <Dot icon="check" />
                            <div>
                              <span className="hs-mini__label">Team and culture</span>
                            </div>
                          </div>{" "}
                          <div className="hs-mini__row" style={css({ "--i": "2" })}>
                            <Dot icon="check" />
                            <div>
                              <span className="hs-mini__label">Compensation</span>
                            </div>
                          </div>{" "}
                          <div className="hs-mini__row" style={css({ "--i": "3" })}>
                            <Dot icon="check" />
                            <div>
                              <span className="hs-mini__label">What great looks like</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="hs-rail__item">
                <span className="hs-rail__node" aria-hidden="true" />{" "}
                <div className="hs-rail__body" data-reveal="up" suppressHydrationWarning>
                  <span className="hs-rail__when">The search · us</span> <h3 className="hs-h4">AI reads. Recruiters call.</h3>{" "}
                  <p className="hs-body hs-muted">
                    AI goes through far more profiles than a person could and matches them to your brief. Our network of specialist sourcers
                    then does what software cannot: they speak to each person and find out whether the move makes sense for them.
                  </p>{" "}
                  <ul className="hs-check-list">
                    <li>
                      <Icon name="check" size="sm" />A network of specialist sourcers on your search
                    </li>
                    <li>
                      <Icon name="check" size="sm" />
                      Every person is spoken to before you see them
                    </li>
                  </ul>
                </div>{" "}
                <div className="hs-rail__art">
                  <div
                    className="hs-illus hs-illus--sky"
                    role="img"
                    aria-label="Illustration: a search across profiles, narrowing to people who were assessed, spoken to and are interested"
                    data-reveal="illus" suppressHydrationWarning>
                    <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                    <div className="hs-illus__stack">
                      <div className="hs-mini hs-mini--inverse hs-mini--back-right">
                        <div className="hs-mini__bar" style={css({ "--i": "0" })}>
                          <span className="hs-mini__faces">
                            <img loading="lazy" decoding="async" src="/images/profile.avif" alt="" />
                            <img loading="lazy" decoding="async" src="/images/profile-1.avif" alt="" />
                            <img loading="lazy" decoding="async" src="/images/profile-2.avif" alt="" />
                          </span>
                          <span className="hs-mini__caption">Sourcers on it</span>
                        </div>
                        <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "1" })}>
                          <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                            People call
                          </span>
                          <span style={css({ "--i": "1" })}>people.</span>
                        </div>
                      </div>{" "}
                      <div className="hs-mini">
                        <div className="hs-mini__search" style={css({ "--i": "0" })}>
                          <svg aria-hidden="true">
                            <use href="#i-search" />
                          </svg>
                          payments · back-end · seed
                        </div>{" "}
                        <div className="hs-mini__block" style={css({ "--i": "1" })}>
                          <span className="hs-mini__label">Matched to your brief</span>
                          <div className="hs-mini__meter">
                            <span style={css({ "--n": "72" })} />
                          </div>
                        </div>{" "}
                        <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                          <span>Assessed</span>
                          <span>Done</span>
                        </div>{" "}
                        <div className="hs-mini__ledger" style={css({ "--i": "3" })}>
                          <span>Spoken to</span>
                          <span>Done</span>
                        </div>{" "}
                        <div className="hs-mini__ledger is-active" style={css({ "--i": "4" })}>
                          <span>Confirmed interested</span>
                          <span>Yes</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="hs-rail__item">
                <span className="hs-rail__node" aria-hidden="true" />{" "}
                <div className="hs-rail__body" data-reveal="up" suppressHydrationWarning>
                  <span className="hs-rail__when">Shortlist · you</span> <h3 className="hs-h4">You meet a shortlist</h3>{" "}
                  <p className="hs-body hs-muted">
                    A few people worth your time, each with the reasoning behind them. You decide who to interview. If someone is not right,
                    say so and the search adjusts.
                  </p>{" "}
                  <ul className="hs-check-list">
                    <li>
                      <Icon name="check" size="sm" />A few people, each with a written reason
                    </li>
                    <li>
                      <Icon name="check" size="sm" />
                      Every one already interested in your role
                    </li>
                  </ul>
                </div>{" "}
                <div className="hs-rail__art">
                  <div
                    className="hs-illus hs-illus--sky"
                    role="img"
                    aria-label="Illustration: a shortlisted candidate card with the reasons they fit and buttons to pass or interview"
                    data-reveal="illus" suppressHydrationWarning>
                    <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                    <div className="hs-illus__stack">
                      <div className="hs-mini hs-mini--inverse hs-mini--back-right">
                        <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                          <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                            Each one
                          </span>
                          <span style={css({ "--i": "1" })}>with a reason.</span>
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
                            <Dot icon="check" />
                            <div>
                              <span className="hs-mini__label">Has built what you need</span>
                            </div>
                          </div>{" "}
                          <div className="hs-mini__row" style={css({ "--i": "1" })}>
                            <Dot icon="check" />
                            <div>
                              <span className="hs-mini__label">Spoken to and interested</span>
                            </div>
                          </div>{" "}
                          <div className="hs-mini__row" style={css({ "--i": "2" })}>
                            <Dot icon="check" />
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
                  </div>
                </div>
              </li>
              <li className="hs-rail__item">
                <span className="hs-rail__node" aria-hidden="true" />{" "}
                <div className="hs-rail__body" data-reveal="up" suppressHydrationWarning>
                  <span className="hs-rail__when">Interviews · you</span> <h3 className="hs-h4">You interview and decide</h3>{" "}
                  <p className="hs-body hs-muted">
                    Interview at your pace and with your own process. Your point of contact stays with you through to the offer, so you
                    never chase a candidate or a recruiter for an answer.
                  </p>{" "}
                  <ul className="hs-check-list">
                    <li>
                      <Icon name="check" size="sm" />
                      Your process, your pace
                    </li>
                    <li>
                      <Icon name="check" size="sm" />
                      One point of contact from brief to offer
                    </li>
                  </ul>
                </div>{" "}
                <div className="hs-rail__art">
                  <div
                    className="hs-illus hs-illus--sky"
                    role="img"
                    aria-label="Illustration: an interview loop with three rounds done and an offer accepted"
                    data-reveal="illus" suppressHydrationWarning>
                    <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                    <div className="hs-illus__stack">
                      <div className="hs-mini hs-mini--inverse hs-mini--back-left">
                        <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": "0" })}>
                          <span className="hs-mini__dim" style={css({ "--i": "0" })}>
                            Your
                          </span>
                          <span style={css({ "--i": "1" })}>pace.</span>
                        </div>
                      </div>{" "}
                      <div className="hs-mini">
                        <div className="hs-mini__block" style={css({ "--i": "0" })}>
                          <span className="hs-mini__label">Interview loop</span>
                          <span className="hs-mini__caption">Back-end engineer</span>
                        </div>{" "}
                        <div className="hs-mini__ledger" style={css({ "--i": "1" })}>
                          <span>Intro call</span>
                          <span>Done</span>
                        </div>{" "}
                        <div className="hs-mini__ledger" style={css({ "--i": "2" })}>
                          <span>Technical round</span>
                          <span>Done</span>
                        </div>{" "}
                        <div className="hs-mini__ledger" style={css({ "--i": "3" })}>
                          <span>Founder round</span>
                          <span>Done</span>
                        </div>{" "}
                        <div className="hs-mini__ledger is-active" style={css({ "--i": "4" })}>
                          <span>Offer</span>
                          <span>Accepted</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              </ol>
          </div>
        </section>
        {/* 3. What reaches you: one shortlist entry, annotated */}
        <section className="hs-section" id="shortlist">
          <div className="hs-container">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                What reaches you
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                What a shortlist entry contains
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Each person has been assessed against your brief, spoken to by a recruiter and confirmed interested before you see a name.
              </p>
            </div>{" "}
            <div className="hs-anatomy" data-reveal="rise" suppressHydrationWarning>
              <ul className="hs-anatomy__notes">
                <li>
                  <strong>Who they are</strong>
                  <span className="hs-body-sm hs-muted">The role they do today and the experience that matters for yours.</span>
                </li>
                <li>
                  <strong>Why they fit</strong>
                  <span className="hs-body-sm hs-muted">The reasoning, tied to your brief, so you are not reading a CV cold.</span>
                </li>
              </ul>{" "}
              <div
                className="hs-illus hs-illus--sky"
                role="img"
                aria-label="Illustration: one shortlist entry with a person, why they fit, and a decision"
                data-reveal="illus" suppressHydrationWarning>
                <Photo src={PHOTOS.sky} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <div className="hs-illus__stack">
                  <div className="hs-mini">
                    <div className="hs-mini__block hs-mini__block--inverse" style={css({ "--i": "0" })}>
                      <div className="hs-mini__head hs-mini__head--start">
                        <img loading="lazy" decoding="async" src="/images/profile-2.avif" alt="" />
                        <div>
                          <span className="hs-mini__title">Founding AE</span>
                          <span className="hs-mini__caption">6 years · developer tools · New York</span>
                        </div>
                      </div>
                    </div>{" "}
                    <div className="hs-mini__block" style={css({ "--i": "1" })}>
                      <span className="hs-mini__label">Why they fit</span>
                    </div>{" "}
                    <div className="hs-mini__rows" style={css({ "--i": "2" })}>
                      <div className="hs-mini__row" style={css({ "--i": "0" })}>
                        <Dot icon="check" />
                        <div>
                          <span className="hs-mini__label">Sold to your buyer before</span>
                        </div>
                      </div>{" "}
                      <div className="hs-mini__row" style={css({ "--i": "1" })}>
                        <Dot icon="check" />
                        <div>
                          <span className="hs-mini__label">Wants a founding seat</span>
                        </div>
                      </div>{" "}
                      <div className="hs-mini__row" style={css({ "--i": "2" })}>
                        <Dot icon="check" />
                        <div>
                          <span className="hs-mini__label">Inside your range</span>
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
              <ul className="hs-anatomy__notes">
                <li>
                  <strong>Where they stand</strong>
                  <span className="hs-body-sm hs-muted">Spoken to, interested, and inside the compensation you set.</span>
                </li>
                <li>
                  <strong>Your call</strong>
                  <span className="hs-body-sm hs-muted">Pass or interview. A pass with a reason sharpens the rest of the search.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* 4. What the search costs a startup that runs it alone. Template: About / stats bento, 6 / 3 / 3 */}
        <section className="hs-section" id="alone">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                The search you skip
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                What one technical hire takes when a startup runs it alone
              </h2>{" "}
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Figures from Ashby's 2026 study of more than 1,200 venture-backed startups.
              </p>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              <figure
                className="hs-photo-card hs-photo-card--landscape hs-on-inverse hs-col-6"
                data-reveal="side"
                style={css({ "--i": "0" })} suppressHydrationWarning>
                <Photo src={PHOTOS.meadow} alt="" sizes="(max-width: 767px) 100vw, 50vw" />{" "}
                <figcaption className="hs-photo-card__body">
                  <span className="hs-tag">With Hero Scouter</span>{" "}
                  <p className="hs-h4">You join at the last step: a shortlist of people already spoken to.</p>
                </figcaption>
              </figure>{" "}
              <article className="hs-card hs-card--accent hs-col-3" data-reveal="side" style={css({ "--i": "1" })} suppressHydrationWarning>
                <div className="hs-stat">
                  <span className="hs-stat__value">298+</span>
                  <span className="hs-body-sm">Applications a startup receives for one technical hire</span>
                </div>{" "}
                <div className="hs-stat">
                  <span className="hs-stat__value">18</span>
                  <span className="hs-body-sm">People it interviews to make that hire</span>
                </div>
              </article>{" "}
              <article className="hs-card hs-card--inverse hs-col-3" data-reveal="side" style={css({ "--i": "2" })} suppressHydrationWarning>
                <span className="hs-icon-box">
                  <Icon name="clock" />
                </span>{" "}
                <div className="hs-card__body">
                  <h3 className="hs-h5">About 21 hours</h3>{" "}
                  <p className="hs-body-sm hs-muted">
                    Interviewer time for one technical hire at a team under 25 people, mostly founders and senior engineers.
                  </p>
                </div>{" "}
                <a
                  className="hs-link hs-link--arrow"
                  href="https://www.ashbyhq.com/talent-trends-report/reports/startup-hiring"
                  rel="noopener"
                >
                  Ashby, State of Startup Hiring, February 2026
                  <Icon name="arrow" size="sm" />
                </a>
              </article>
            </div>
          </div>
        </section>
        {/* 5. Questions about the process */}
        <section className="hs-section" id="faq">
          <div className="hs-container hs-container--prose">
            <div className="hs-section-head hs-section-head--center">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Questions
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                About the process
              </h2>
            </div>{" "}
            <div className="hs-accordion" data-stagger="">
              <Faq q="What do you need from us to start?" open>
                One call. Tell us the role, the team culture, the compensation and what a great hire looks like to you. The search starts
                from that brief.
              </Faq>{" "}
              <Faq q="How long does a search take?">
                It depends on the role, so we do not publish an average. On the first call we tell you who we already know for a role like
                yours, which is the best early sign of pace.
              </Faq>{" "}
              <Faq q="How many people will we see?">
                A shortlist. We do not flood your inbox: every candidate we send has been assessed, spoken to and confirmed interested in
                your specific role.
              </Faq>{" "}
              <Faq q="Who do we deal with?">
                One point of contact from brief to offer. Behind that person is a network of specialist sourcers, so you get the output of a
                full team without managing one.
              </Faq>{" "}
              <Faq q="What if nobody on the shortlist is right?">
                Tell us why and the search adjusts.
              </Faq>{" "}
              <Faq q="What does it cost?">
                {"A flat 20% fee for every role, confirmed in writing on the first call. "}
                <Link className="hs-link hs-link--inline" href="/pricing">
                  See how the fee works
                </Link>
                .
              </Faq>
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
