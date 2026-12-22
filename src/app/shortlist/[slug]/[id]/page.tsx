import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { css } from "@/components/blocks";
import { Icon } from "@/components/icons";
import { Photo, PHOTOS } from "@/components/photo";
import { BadgeChip, Face, Mask, ProfileCard, Ring, TopBar } from "@/components/shortlist/parts";
import { PickButton } from "@/components/shortlist/pick-button";
import { CAMPAIGNS, LOCKED, campaignBySlug, inCityShort, profileById, profileHref, visibleCount } from "@/lib/shortlists";
import { pageMetadata } from "@/lib/seo";

/*
 * One masked resume. The founder tapped "View masked profile", so they are interested in this person.
 * The page has to turn interest into confidence, then into a call:
 *   1. who this is (as much as we can say)        2. the confidence score, drawn in front of them
 *   3. our recruiter's note                        4. the resume itself, employers and school masked
 *   5. the practical facts (start date, pay, visa) 6. what the call unlocks        7. the next profile
 * The dock at the bottom carries this candidate and "Meet #id" the whole way down.
 */

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string; id: string }> };

export function generateStaticParams() {
  return CAMPAIGNS.flatMap((c) => c.profiles.map((p) => ({ slug: c.slug, id: p.id.toLowerCase() })));
}

async function load(params: Props["params"]) {
  const { slug, id } = await params;
  const c = campaignBySlug(slug);
  const p = c && profileById(c, id);
  if (!c || !p) notFound();
  return { c, p, n: c.profiles.indexOf(p) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { c, p } = await load(params);
  return pageMetadata({
    path: profileHref(c, p),
    title: `${p.title}, ${p.years} years, ${p.location} · masked profile #${p.id} | Hero Scouter`,
    description: `${p.verdict} Hero Scouter confidence ${p.confidence}. Scored from their resume; name and employers masked until an intro call.`,
    // a masked profile is for the founders we send it to, not for search results
    noindex: true,
  });
}

export default async function ProfilePage({ params }: Props) {
  const { c, p, n } = await load(params);
  const seen = visibleCount(p);
  const total = seen + LOCKED.length;
  const next = c.profiles[(n + 1) % c.profiles.length];
  const others = c.profiles.filter((x) => x.id !== p.id).slice(0, 3);
  return (
    <>
      {/* 1. Who: the site's photo hero, compact */}
      <header className="hs-hero hs-hero--bright hs-hero--compact hs-on-inverse sl-hero sl-hero--profile" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority />
        <TopBar c={c} back />
        <div className="sl-who">
          <Face n={n} size="lg" locked />
          <div className="sl-who__text">
            <span className="sl-card__id" data-reveal="up" suppressHydrationWarning>
              #{p.id} <Mask w={11} what="Name hidden until we talk" />
            </span>
            <h1 className="hs-h2" data-reveal="up" suppressHydrationWarning>
              {p.title}
            </h1>
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              {p.years} years · {p.location}
            </p>
          </div>
          <div className="sl-badges sl-badges--pop" data-reveal="up" suppressHydrationWarning>
            {p.badges.map((b, i) => (
              <BadgeChip badge={b} i={i} key={b.label} />
            ))}
            <BadgeChip badge={{ kind: "plain", label: "Interviewed by us" }} i={p.badges.length} />
          </div>
        </div>
      </header>
      <main id="main" className="sl-profile">
        {/* 2. The score: ring on a blue artwork, then the four signals one after another, then what it rests on */}
        <section className="sl-score" aria-labelledby="score" data-reveal="rise" suppressHydrationWarning>
          <figure className="sl-score__top hs-on-inverse">
            <Photo src={PHOTOS.glass} sizes="(max-width: 767px) 100vw, 704px" />
            <Ring value={p.confidence} size="lg" />
            <figcaption>
              <span className="hs-tag" id="score">
                Hero Scouter confidence
              </span>
              <p className="hs-h5">{p.verdict}</p>
            </figcaption>
          </figure>
          <div className="sl-score__body">
            <ul className="sl-signals">
              {p.signals.map((s, i) => (
                <li key={s.label} style={css({ "--i": i, "--to": s.score })}>
                  <div className="sl-signal__row">
                    <strong>{s.label}</strong>
                    <span className="sl-count sl-count--plain">
                      <span>{s.score}</span>
                    </span>
                  </div>
                  <span className="sl-signal__bar" aria-hidden="true">
                    <i />
                  </span>
                  <p>{s.note}</p>
                </li>
              ))}
            </ul>
            <ul className="hs-check-list sl-basis" aria-label="What the score is based on">
              {p.basis.map((b, i) => (
                <li key={b} style={css({ "--i": i })}>
                  <Icon name="check" size="sm" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. The recruiter's note */}
        <section className="sl-note" aria-labelledby="note" data-reveal="rise" suppressHydrationWarning>
          <span className="hs-tag" id="note">
            Our read
          </span>
          <blockquote>{p.note}</blockquote>
          <p className="hs-caption hs-muted">From Hero Scouter&apos;s read of #{p.id}&apos;s resume</p>
        </section>

        {/* 4. The resume */}
        <section className="sl-paper" aria-labelledby="resume" data-reveal="rise" suppressHydrationWarning>
          <div className="sl-paper__bar">
            <span className="hs-tag" id="resume">
              Masked resume
            </span>
            <span className="sl-paper__lock">
              <Icon name="lock" size="sm" />
              {LOCKED.length} details hidden
            </span>
          </div>

          <h2 className="sl-paper__h">Experience</h2>
          <ol className="sl-jobs">
            {p.experience.map((j) => (
              <li key={j.role + j.period}>
                <div className="sl-job__head">
                  <h3>{j.role}</h3>
                  <span>{j.period}</span>
                </div>
                <p className="sl-job__co">
                  <Mask w={9} what="Employer hidden until we talk" />
                  <span>{j.company}</span>
                </p>
                <ul>
                  {j.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h2 className="sl-paper__h">Skills</h2>
          <div className="sl-chips">
            {p.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>

          <h2 className="sl-paper__h">Education</h2>
          <ul className="sl-jobs sl-jobs--plain">
            {p.education.map((e) => (
              <li key={e.degree}>
                <div className="sl-job__head">
                  <h3>{e.degree}</h3>
                  <span>{e.year}</span>
                </div>
                <p className="sl-job__co">
                  <Mask w={10} what="School hidden until we talk" />
                  <span>{e.school}</span>
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* 5. The practical facts */}
        <section aria-labelledby="facts" data-reveal="rise" suppressHydrationWarning>
          <h2 className="hs-sr-only" id="facts">
            Good to know
          </h2>
          <dl className="sl-facts">
            {p.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 6. What the call unlocks */}
        <section className="sl-unlock" aria-labelledby="unlock" data-reveal="rise" style={css({ "--to": Math.round((seen / total) * 100) })} suppressHydrationWarning>
          <div className="sl-unlock__meter">
            <div className="sl-signal__row">
              <strong id="unlock">
                You can see {seen} of {total} details
              </strong>
              <Icon name="lock" size="sm" />
            </div>
            <span className="sl-signal__bar" aria-hidden="true">
              <i />
            </span>
          </div>
          <ul className="sl-unlock__list">
            {LOCKED.map((l, i) => (
              <li key={l} style={css({ "--i": i })}>
                <Icon name="lock" size="sm" />
                {l}
              </li>
            ))}
          </ul>
          <div className="sl-unlock__actions">
            <button className="hs-btn hs-btn--inverse hs-btn--lg sl-unlock__go" type="button" data-meet={p.id}>
              Unlock #{p.id} on a call
              <Icon name="arrow" size="sm" />
            </button>
            <PickButton slug={c.slug} id={p.id} wide />
          </div>
        </section>

        {/* 7. Keep going */}
        <section className="sl-more" aria-labelledby="more">
          <div className="sl-more__head">
            <h2 className="hs-h6" id="more">
              More {c.roleShortPlural}
              {inCityShort(c)}
            </h2>
            <Link className="hs-link hs-link--arrow" href={profileHref(c, next)}>
              Next profile
              <Icon name="arrow" size="sm" />
            </Link>
          </div>
          <ul className="sl-more__row">
            {others.map((o) => (
              <ProfileCard c={c} p={o} n={c.profiles.indexOf(o)} key={o.id} compact />
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
