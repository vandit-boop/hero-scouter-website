import type { Testimonial } from "@/data/testimonials";
import { Icon } from "./icons";
import { css } from "./blocks";

/** "Jane van der Berg" → "JB". */
export const initials = (name: string) => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? "";
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
};

/** Six colour pairs, given out in order down the list so cards next to each other never match. */
const TONES = 6;

export function Initials({ name, index }: { name: string; index: number }) {
  return (
    <span className={`hs-avatar hs-avatar--tone-${index % TONES}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}

const who = (t: Testimonial) => [t.title, t.company].filter(Boolean).join(", ");

/** Template Home V1, Testimonials: photo cards in a row that scrolls sideways. Left off the page until there are stories. */
export function Stories({ items }: { items: Testimonial[] }) {
  const shown = items.filter((t) => t.photo && t.quote && t.name);
  if (!shown.length) return null;
  return (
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
          {shown.length > 1 && (
            <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
              <button className="hs-icon-btn hs-icon-btn--lg" type="button" data-scroll="prev" aria-controls="story-row" aria-label="Previous story">
                <Icon name="arrow-left" />
              </button>{" "}
              <button className="hs-icon-btn hs-icon-btn--lg" type="button" data-scroll="next" aria-controls="story-row" aria-label="Next story">
                <Icon name="arrow" />
              </button>
            </div>
          )}
        </div>{" "}
        <ul className="hs-scroller" id="story-row" tabIndex={0} aria-label="Client stories" data-reveal="rise" suppressHydrationWarning>
          {shown.map((t) => (
            <li key={t.name}>
              <figure className="hs-photo-card hs-on-inverse">
                <img src={t.photo} alt="" loading="lazy" />{" "}
                <blockquote className="hs-photo-card__body">
                  <Icon name="quote" size="lg" />
                  <p className="hs-body">“{t.quote}”</p>
                </blockquote>{" "}
                <figcaption>
                  {t.name}, {who(t)}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** More customer love: a wall of shorter quotes with colour-coded initials. Left off the page until there are quotes. */
export function QuoteWall({ items }: { items: Testimonial[] }) {
  const shown = items.filter((t) => t.quote && t.name);
  if (!shown.length) return null;
  return (
    <section className="hs-section" id="love">
      <div className="hs-container">
        <div className="hs-section-head hs-section-head--center">
          <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
            More customer love
          </h2>
        </div>{" "}
        <ul className="hs-wall" id="love-wall" data-more-list="" data-stagger="">
          {shown.map((t, i) => (
            <li key={t.name + i} data-reveal="rise" style={css({ "--i": String(i) })} suppressHydrationWarning>
              <figure className="hs-card hs-quote hs-quote--sm">
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <Initials name={t.name} index={i} />
                  <span className="hs-quote__who">
                    <strong>{t.name}</strong>
                    <span className="hs-muted">{who(t)}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>{" "}
        {/* Review of 2026-12-10: the wall shows a first batch (six, three on a phone) and loads the rest a batch at a time.
            The button hides itself when everything is already showing. */}
        <div className="hs-more">
          <button className="hs-btn hs-btn--secondary hs-btn--lg" type="button" data-more="love-wall" aria-controls="love-wall">
            View more
            <Icon name="chevron" size="sm" />
          </button>
        </div>
      </div>
    </section>
  );
}
