import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Faq, SplitHeading, css } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { Photo, PHOTOS } from "@/components/photo";
import { ArrowCta, ClosingBand, HeroArt, ProfileCard, Ring, Steps, TopBar } from "@/components/shortlist/parts";
import { CAMPAIGNS, campaignBySlug, inCity, isFast, isHero, listHref, shortDate } from "@/lib/shortlists";
import { pageMetadata } from "@/lib/seo";

/*
 * The page a founder lands on from a community post ("Founders hiring FDEs in SF, thank me later").
 * Who lands here: a founder on a phone, curious, with no reason to trust us yet.
 * What the first screen must do: say what this is in one line and show a real profile before they scroll far.
 * So: a short header, then the profiles straight away. The explaining (score, steps, questions) comes after.
 */

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CAMPAIGNS.map((c) => ({ slug: c.slug }));
}

function load(slug: string) {
  const c = campaignBySlug(slug);
  if (!c) notFound();
  return c;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = load((await params).slug);
  return pageMetadata({
    path: listHref(c),
    title: `${c.total} ${c.rolePlural}${inCity(c)}, already on our radar | Hero Scouter`,
    description: `Masked profiles of ${c.rolePlural}${inCity(c)}. We have read and scored every resume. Shortlist who you like and book a call.`,
    noindex: c.sample,
  });
}

const SIGNALS: [string, string][] = [
  ["Role fit", "Is this the job they have actually been doing?"],
  ["Depth", "How hard and how real the work on the resume is."],
  ["Track record", "Results with numbers, growing scope, promotions."],
  ["Startup readiness", "Have they owned things end to end at a small company?"],
];

export default async function ShortlistPage({ params }: Props) {
  const c = load((await params).slug);
  const n = c.profiles.length;
  const heroes = c.profiles.filter(isHero).length;
  const fast = c.profiles.filter(isFast).length;
  const top = c.profiles[0];
  return (
    <>
      {/* 1. Hero: the site's photo hero. What this is, the two actions, and one profile floating on the sky. */}
      <header className="hs-hero hs-hero--bright hs-hero--compact hs-on-inverse sl-hero" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority />
        <TopBar c={c} />
        <div className="hs-hero__split">
          <div className="hs-hero__copy">
            <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
              {c.rolePlural}
              {c.city && ` · ${c.city}`}
            </span>
            <SplitHeading as="h1" text={`${c.total} ${c.roleShortPlural}${inCity(c)}, already on our radar`} className="hs-h1" />
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              Every one of them sent us their resume, and we have read and scored each one.
              {n < c.total && ` These are the ${n} strongest.`} Names and employers stay masked until we talk.
            </p>
            <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
              <ArrowCta label={`See the ${n} profiles`} href="#profiles" />
            </div>
            <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
              <span className="hs-pulse" aria-hidden="true" />
              <span>
                <strong>Updated {shortDate(c.updated)}</strong> · 54 companies are hiring through Hero Scouter
              </span>
            </p>
          </div>
          <div className="hs-hero__art sl-hero__art">
            <HeroArt c={c} p={top} />
          </div>
        </div>
      </header>
      <main id="main">
        {/* 2. The profiles. The filter is the design system's segmented control over radio buttons, and the filtering is
               CSS (:has), so it works before any script loads. */}
        <section className="hs-section sl-profiles" id="profiles" aria-label={`${c.rolePlural}${inCity(c)}`}>
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                On our radar now
              </span>
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Pick who you want to meet
              </h2>
              <fieldset className="hs-segmented sl-filter" data-reveal="up" suppressHydrationWarning>
                <legend className="hs-sr-only">Show</legend>
                <label className="hs-segment">
                  <input className="hs-sr-only" type="radio" name="show" value="all" defaultChecked />
                  <span>All {n}</span>
                </label>
                {heroes > 0 && (
                  <label className="hs-segment">
                    <input className="hs-sr-only" type="radio" name="show" value="hero" />
                    <span>Heroes {heroes}</span>
                  </label>
                )}
                {fast > 0 && (
                  <label className="hs-segment">
                    <input className="hs-sr-only" type="radio" name="show" value="fast" />
                    <span>Startup-tested {fast}</span>
                  </label>
                )}
              </fieldset>
              <p className="sl-filter__note" aria-live="polite">
                <span data-for="all">
                  Showing all {n}, strongest first
                </span>
                <span data-for="hero">
                  Showing the {heroes} Scouter {heroes === 1 ? "Hero" : "Heroes"}: the top of our list
                </span>
                <span data-for="fast">
                  Showing {fast} of {n}: ex-founders and people with early-stage experience
                </span>
              </p>
            </div>
            <ul className="sl-list">
              {c.profiles.map((p, i) => (
                <ProfileCard c={c} p={p} n={i} key={p.id} />
              ))}
            </ul>
          </div>
        </section>

        {/* 3. What the number means */}
        <section className="hs-section" id="score">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Hero Scouter confidence
              </span>
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                One number for how sure we are
              </h2>
              <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
                Every profile carries a score out of 100 and the four reasons behind it, from our read of their resume.
              </p>
            </div>
            <div className="sl-score sl-score--explain" data-reveal="rise" suppressHydrationWarning>
              <figure className="sl-score__top hs-on-inverse">
                <Photo src={PHOTOS.glass} sizes="(max-width: 767px) 100vw, 480px" />
                <Ring value={top.confidence} size="lg" />
                <figcaption>
                  <span className="hs-tag">Example · #{top.id}</span>
                  <p className="hs-h5">{top.verdict}</p>
                </figcaption>
              </figure>
              <div className="sl-score__body">
                <ul className="sl-signals">
                  {SIGNALS.map(([label, body], i) => (
                    <li key={label} style={css({ "--i": i, "--to": top.signals[i]?.score ?? 90 })}>
                      <div className="sl-signal__row">
                        <strong>{label}</strong>
                        <span className="sl-count sl-count--plain">
                          <span>{top.signals[i]?.score ?? 90}</span>
                        </span>
                      </div>
                      <span className="sl-signal__bar" aria-hidden="true">
                        <i />
                      </span>
                      <p>{body}</p>
                    </li>
                  ))}
                </ul>
                <p className="sl-score__foot">
                  <span className="hs-badge hs-badge--accent">
                    <Icon name="spark" size="sm" />
                    Scouter Hero
                  </span>
                  <span>The top of our list: the people we would call first for this search.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. From this page to an interview. Template: three service cards */}
        <section className="hs-section" id="how">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                How it works
              </span>
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                From this page to an interview in three steps
              </h2>
            </div>
            <Steps c={c} />
          </div>
        </section>

        {/* 5. The questions a founder asks before giving an email */}
        <section className="hs-section" id="faq">
          <div className="hs-container hs-container--prose">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Questions
              </span>
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Before you ask
              </h2>
            </div>
            <div className="hs-accordion">
              <Faq q="Why are the profiles masked?" open>
                Most of these people have a job, and their employer does not know they are looking. We show you everything that helps you
                decide (experience, results, skills) and hold back what identifies them until you are on a call with us.
              </Faq>
              <Faq q="What does it cost?">
                Looking is free and so is the call. If you hire someone we introduce, the fee is a flat 20%, the same for every role, confirmed
                in writing on the first call.
              </Faq>
              <Faq q="Are they really available?">
                Every one of them sent us their resume because they are looking. The scores come from that resume; we have not interviewed
                them yet. Before we introduce anyone, we speak to them and confirm they want to talk to your company in particular.
              </Faq>
              <Faq q={`What if none of these ${c.roleShortPlural} fit?`}>
                Tell us on the call what is missing. This list is a slice of who we know; we will search against your brief and come back with
                people who match it.
              </Faq>
            </div>
          </div>
        </section>

        {/* 6. The ask, once more: the site's closing photo band */}
        <ClosingBand c={c} p={top} />
      </main>
    </>
  );
}
