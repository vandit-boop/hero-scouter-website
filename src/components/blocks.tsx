import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";
import { Icon, type IconName } from "./icons";
import { Photo, PHOTOS } from "./photo";
import { Cta } from "./shell";
import type { PageMeta } from "@/lib/site";

/** Inline styles that carry CSS custom properties (--i, --n) for the design system. */
export const css = (o: Record<string, string | number>) => o as CSSProperties;

/** One question in an accordion. Native <details>: works without script, and name="faq" keeps one open at a time. */
export function Faq({ q, open, children }: { q: ReactNode; open?: boolean; children: ReactNode }) {
  return (
    <details className="hs-accordion__item" name="faq" open={open} data-reveal="side" suppressHydrationWarning>
      <summary>
        {q}
        <span className="hs-accordion__icon">
          <Icon name="plus" size="sm" />
        </span>
      </summary>
      <div className="hs-accordion__panel">
        <p>{children}</p>
      </div>
    </details>
  );
}

/** The check dot used in the mini UI illustrations. */
export function Dot({ icon = "check" }: { icon?: IconName }) {
  return (
    <span className="hs-mini__dot">
      <svg aria-hidden="true">
        <use href={`#i-${icon}`} />
      </svg>
    </span>
  );
}

/** Ninety ticks, one per day, for the day-90 illustrations. */
export function Days() {
  return (
    <>
      {Array.from({ length: 90 }, (_, i) => (
        <i key={i} />
      ))}
    </>
  );
}

/**
 * A heading revealed word by word on load. The words are written on the server (so nothing changes in the DOM before
 * React hydrates); the motion script only adds `is-in`. Screen readers get the sentence once, from aria-label.
 */
export function SplitHeading({ as: Tag = "h1", text, className, ...rest }: { as?: ElementType; text: string; className?: string } & Record<string, unknown>) {
  const words = String(text).trim().split(/\s+/);
  return (
    <Tag className={className} data-split="" suppressHydrationWarning aria-label={words.join(" ")} style={css({ "--n": Math.max(words.length - 1, 1) })} {...rest}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="hs-word" aria-hidden="true" style={css({ "--i": i })}>
            {w}
          </span>{" "}
        </Fragment>
      ))}
    </Tag>
  );
}

type Art = {
  label: string;
  words: [string, string, string];
  kicker: string;
  amount: string;
  caption: string;
  rows: string[];
  ledger: [string, string];
};
const CLOSING_ART: Record<string, Art> = {
  company: {
    label: "a shortlist card: spoken to, interested, inside your range; one flat 20% fee",
    words: ["Already", "on our", "radar"], kicker: "Your shortlist", amount: "Back-end engineer", caption: "Seed · San Francisco · In person",
    rows: ["Spoken to", "Confirmed interested", "Inside your range"], ledger: ["Fee", "Flat 20%"],
  },
  talent: {
    label: "your profile, read by a recruiter and matched to the searches we are running, at no cost to you",
    words: ["Seen by", "the right", "people"], kicker: "Your profile", amount: "Read by a recruiter", caption: "Before it goes anywhere",
    rows: ["Matched to our searches", "Introduced with context", "A reply either way"], ledger: ["Cost to you", "$0"],
  },
  recruiter: {
    label: "a role allocated to you: the client relationship and the mandate are ours, sourcing is yours",
    words: ["You source.", "We do", "the rest."], kicker: "Allocated to you", amount: "Founding engineer", caption: "Seed · matched to your desk",
    rows: ["Client found", "Mandate signed", "Process run"], ledger: ["Your part", "Source"],
  },
};

/** The one closing call-to-action band. Template: a framed photo band, copy on the left, a tilted card pair on the right. */
export function Closing({ page, tag, title, text }: { page: PageMeta; tag: ReactNode; title: ReactNode; text: ReactNode }) {
  const art = CLOSING_ART[page.audience ?? "company"];
  return (
    <section className="hs-section hs-section--md">
      <div className="hs-container">
        <div className="hs-cta hs-cta--split hs-on-inverse" data-reveal="scale" suppressHydrationWarning>
          <Photo src={PHOTOS.field} sizes="(max-width: 1440px) 100vw, 1440px" />
          <div className="hs-cta__copy">
            <span className="hs-tag">{tag}</span>
            <h2 className="hs-h2">{title}</h2>
            <p className="hs-body-lg">{text}</p>
            <Cta page={page} />
          </div>
          <div className="hs-cta__art">
            <div className="hs-illus" role="img" aria-label={`Illustration: ${art.label}`} data-reveal="illus" suppressHydrationWarning>
              <div className="hs-illus__stack">
                <div className="hs-mini hs-mini--inverse hs-mini--back-left">
                  <div className="hs-mini__words hs-mini__words--sm" style={css({ "--i": 0 })}>
                    {art.words.map((w, i) => (
                      <span key={i} className={i !== 1 ? "hs-mini__dim" : undefined} style={css({ "--i": i })}>
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hs-mini">
                  <div className="hs-mini__block" style={css({ "--i": 0 })}>
                    <span className="hs-mini__label">{art.kicker}</span>
                    <span className="hs-mini__amount">
                      <span>{art.amount}</span>
                    </span>
                    <span className="hs-mini__caption">{art.caption}</span>
                  </div>
                  <div className="hs-mini__rows" style={css({ "--i": 1 })}>
                    {art.rows.map((r, i) => (
                      <div className="hs-mini__row" key={r} style={css({ "--i": i })}>
                        <Dot />
                        <div>
                          <span className="hs-mini__label">{r}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="hs-mini__ledger is-active" style={css({ "--i": 2 })}>
                    <span>{art.ledger[0]}</span>
                    <span>{art.ledger[1]}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
