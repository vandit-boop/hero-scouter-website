import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Dot, css } from "@/components/blocks";
import { Photo, PHOTOS } from "@/components/photo";
import { type Badge, type Campaign, type Profile, inCityShort, isFast, isHero, listHref, profileHref } from "@/lib/shortlists";
import { Face } from "./face";
import { PickButton } from "./pick-button";

/*
 * Server-rendered pieces of the founder shortlist pages. Styles: src/styles/shortlist.css (sl- classes).
 * Wherever the design system already has the part (photo hero, navbar, arrow button, badges, cards, the mini
 * illustration cards, the closing photo band) it is used as is; sl- classes only add what the system does not have.
 */

export { Face };

/**
 * A hidden detail. There is no text underneath: the real value is never in the page, so it cannot be read from the
 * source. `w` is only the width of the bar, in characters.
 */
export function Mask({ w = 8, what = "Hidden until we talk" }: { w?: number; what?: string }) {
  return <span className="sl-mask" role="img" aria-label={what} style={css({ "--w": w })} />;
}

/** The confidence ring: the arc draws and the number counts up when it scrolls into view (CSS only). */
export function Ring({ value, size }: { value: number; size?: "lg" }) {
  return (
    <span className={"sl-ring" + (size ? ` sl-ring--${size}` : "")} role="img" aria-label={`Hero Scouter confidence: ${value} out of 100`} style={css({ "--to": value })}>
      <svg viewBox="0 0 120 120">
        <circle className="sl-ring__track" cx="60" cy="60" r="52" pathLength={100} />
        <circle className="sl-ring__fill" cx="60" cy="60" r="52" pathLength={100} />
      </svg>
      <span className="sl-count">
        <span>{value}</span>
      </span>
    </span>
  );
}

/* Badges are the design system's own: accent (lime) for Scouter Hero, success, info and plain. */
const BADGE: Record<Badge["kind"], { cls: string; icon: IconName | null }> = {
  hero: { cls: " hs-badge--accent", icon: "spark" },
  verified: { cls: " hs-badge--success", icon: "shield" },
  fast: { cls: " hs-badge--info", icon: "zap" },
  plain: { cls: "", icon: null },
};

export function BadgeChip({ badge, i = 0 }: { badge: Badge; i?: number }) {
  const { cls, icon } = BADGE[badge.kind];
  return (
    <span className={`hs-badge sl-badge sl-badge--${badge.kind}${cls}`} style={css({ "--i": i })}>
      {icon && <Icon name={icon} size="sm" />}
      {badge.label}
    </span>
  );
}

/** The site's arrow button, opening the form (data-meet) or going to a link. */
export function ArrowCta({ label, href, meet, icon = "arrow" }: { label: string; href?: string; meet?: string; icon?: IconName }) {
  const inner = (
    <>
      <span>{label}</span>
      <span className="hs-btn-arrow__disc">
        <Icon name={icon} size="sm" />
      </span>
    </>
  );
  return href ? (
    <a className="hs-btn-arrow" href={href}>
      {inner}
    </a>
  ) : (
    <button className="hs-btn-arrow" type="button" data-meet={meet ?? ""}>
      {inner}
    </button>
  );
}

/** The navbar inside the photo hero: the logo, and on a profile the way back to the list. */
export function TopBar({ c, back }: { c: Campaign; back?: boolean }) {
  return (
    <nav className="hs-navbar sl-nav" aria-label="Main">
      <Link className="hs-navbar__brand" href={listHref(c)}>
        <img src="/brand/heroscouter-logo-horizontal-reverse.svg" alt="Hero Scouter" width={178} height={28} />
      </Link>
      {back ? (
        <Link className="hs-btn hs-btn--secondary sl-nav__back" href={listHref(c)}>
          <Icon name="arrow-left" size="sm" />
          All {c.roleShortPlural}
          {inCityShort(c)}
        </Link>
      ) : (
        <button className="hs-btn hs-btn--secondary sl-nav__back" type="button" data-meet="">
          Book a call
        </button>
      )}
    </nav>
  );
}

/**
 * The hero illustration: the design system's tilted pair of mini cards (the same one the closing band uses), filled
 * with the strongest profile on this list. It floats on the sky photograph, never on grey.
 */
export function HeroArt({ c, p }: { c: Campaign; p: Profile }) {
  const rows = ["Resume read in full", ...p.badges.map((b) => b.label)].slice(0, 3);
  return (
    <div
      className="hs-illus hs-illus--static"
      role="img"
      aria-label={`Illustration: masked profile #${p.id}, ${p.title}, Hero Scouter confidence ${p.confidence}`}
      data-reveal="illus"
      suppressHydrationWarning
    >
      <div className="hs-illus__stack">
        <div className="hs-mini hs-mini--inverse hs-mini--back-left">
          <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": 0 })}>
            {["Already", "on our", "radar"].map((w, i) => (
              <span key={w} className={i !== 1 ? "hs-mini__dim" : undefined} style={css({ "--i": i })}>
                {w}
              </span>
            ))}
          </div>
        </div>
        <div className="hs-mini">
          <div className="hs-mini__block" style={css({ "--i": 0 })}>
            <span className="hs-mini__label">Masked profile #{p.id}</span>
            <span className="hs-mini__amount">
              <span>{c.roleShort}</span>
            </span>
            <span className="hs-mini__caption">
              {p.years} yrs · {p.location}
            </span>
          </div>
          <div className="hs-mini__rows" style={css({ "--i": 1 })}>
            {rows.map((r, i) => (
              <div className="hs-mini__row" key={r} style={css({ "--i": i })}>
                <Dot />
                <div>
                  <span className="hs-mini__label">{r}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="hs-mini__ledger is-active" style={css({ "--i": 2 })}>
            <span>Confidence</span>
            <span>{p.confidence}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** One masked profile in the list: a grey card on the white page, white pills inside, as the site's role cards are. */
export function ProfileCard({ c, p, n, compact }: { c: Campaign; p: Profile; n: number; compact?: boolean }) {
  const now = p.experience[0];
  const before = p.experience[1];
  const href = profileHref(c, p);
  return (
    <li
      className={"sl-card" + (compact ? " sl-card--compact" : "")}
      data-hero={isHero(p) ? "" : undefined}
      data-fast={isFast(p) ? "" : undefined}
      data-reveal="rise"
      style={css({ "--i": Math.min(n, 3) })}
      suppressHydrationWarning
    >
      <div className="sl-card__head">
        <Face n={n} locked />
        <div className="sl-card__who">
          <span className="sl-card__id">
            #{p.id} <Mask w={9} what="Name hidden until we talk" />
          </span>
          <h3 className="sl-card__title">
            <Link href={href}>{p.title}</Link>
          </h3>
          <span className="sl-card__meta">
            {p.years} yrs · {p.location}
          </span>
        </div>
        <Ring value={p.confidence} />
      </div>

      {p.badges.length > 0 && (
        <div className="sl-badges">
          {p.badges.map((b, i) => (
            <BadgeChip badge={b} i={i} key={b.label} />
          ))}
        </div>
      )}

      {!compact && (
        <>
          <dl className="sl-card__path">
            <div>
              <dt>Now</dt>
              <dd>
                <Mask w={7} what="Employer hidden until we talk" /> {now.company}
              </dd>
            </div>
            {before && (
              <div>
                <dt>Before</dt>
                <dd>
                  <Mask w={6} what="Employer hidden until we talk" /> {before.company}
                </dd>
              </div>
            )}
          </dl>
          <ul className="hs-check-list hs-check-list--neutral sl-card__points">
            {p.highlights.map((h) => (
              <li key={h}>
                <Icon name="check" size="sm" />
                {h}
              </li>
            ))}
          </ul>
          <div className="sl-chips">
            {p.skills.slice(0, 4).map((s) => (
              <span key={s}>{s}</span>
            ))}
            {p.skills.length > 4 && <span className="sl-chips__more">+{p.skills.length - 4}</span>}
          </div>
        </>
      )}

      <div className="sl-card__actions">
        <Link className="hs-btn hs-btn--lg sl-card__view" href={href}>
          View masked profile
          <Icon name="arrow" size="sm" />
        </Link>
        <PickButton slug={c.slug} id={p.id} />
      </div>
    </li>
  );
}

/** The three steps from this page to an interview. Template: service cards. */
export function Steps({ c }: { c: Campaign }) {
  const steps: [IconName, string, string][] = [
    ["plus", "Shortlist who you like", `Read the masked profiles and tap + on the ${c.roleShortPlural} you want to meet.`],
    ["phone", "One short call with us", "We unmask them, walk you through each one and take your brief for the role."],
    ["users", "Interview them", "We set up the introductions. You only meet people who want your role."],
  ];
  return (
    <div className="hs-grid" data-stagger="">
      {steps.map(([icon, title, body], i) => (
        <article className={"hs-card hs-col-4" + (i === 2 ? " hs-card--accent" : "")} key={title} data-reveal="side" style={css({ "--i": i })} suppressHydrationWarning>
          <span className={"hs-icon-box" + (i === 2 ? "" : " hs-icon-box--neutral")}>
            <Icon name={icon} />
          </span>
          <div className="hs-card__body">
            <h3 className="hs-h5">{title}</h3>
            <p className={"hs-body-sm" + (i === 2 ? "" : " hs-muted")}>{body}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

/** The closing band: the site's framed photograph with the ask on it. */
export function ClosingBand({ c, p }: { c: Campaign; p: Profile }) {
  return (
    <section className="hs-section hs-section--md">
      <div className="hs-container">
        <div className="hs-cta hs-cta--split hs-on-inverse" data-reveal="scale" suppressHydrationWarning>
          <Photo src={PHOTOS.field} sizes="(max-width: 1440px) 100vw, 1440px" />
          <div className="hs-cta__copy">
            <span className="hs-tag">Your shortlist</span>
            <h2 className="hs-h2">Seen someone you would hire?</h2>
            <p className="hs-body-lg">Shortlist them and book a call. We bring the names.</p>
            <ArrowCta label="Book a call" />
          </div>
          <div className="hs-cta__art">
            <HeroArt c={c} p={p} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function MiniFooter({ mail }: { mail: string }) {
  return (
    <footer className="sl-foot">
      <img src="/brand/heroscouter-logo-horizontal-ink.svg" alt="Hero Scouter" width={127} height={20} loading="lazy" />
      <p className="hs-caption hs-muted">
        The AI-native recruiting firm for funded companies. <a href={`mailto:${mail}`}>{mail}</a>
      </p>
      <p className="hs-caption hs-muted">
        © 2026 Hero Scouter · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
      </p>
    </footer>
  );
}
