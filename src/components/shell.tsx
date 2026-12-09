import Link from "next/link";
import { Icon } from "./icons";
import { PageBehaviors } from "./page-behaviors";
import { Photo, PHOTOS } from "./photo";
import { HIRE_SECTORS, HIRE_TEAMS, SITE, type PageMeta } from "@/lib/site";

/* The page shell: navbar, mobile menu, book-a-call dialog and footer. They live here so the pages cannot drift apart. */

const aud = (p: PageMeta) => p.audience ?? "company";
const isLight = (p: PageMeta) => p.tone === "light" || p.tone === "plain";

/** The page's one primary action, as an arrow button. */
export function Cta({ page, label, inverse }: { page: PageMeta; label?: string; inverse?: boolean }) {
  const cls = "hs-btn-arrow" + (inverse ? " hs-btn-arrow--inverse" : "");
  const disc = (
    <span className="hs-btn-arrow__disc">
      <Icon name="arrow" size="sm" />
    </span>
  );
  // "Book a call" carries the owner's video icon in its disc; every other action keeps the arrow.
  const call = (
    <span className="hs-btn-arrow__disc">
      <img src="/images/hs-icon-call.webp" alt="" width={24} height={24} decoding="async" />
    </span>
  );
  const a = aud(page);
  if (a === "talent") {
    const href = page.path === "/candidates" ? "#profile" : "/candidates#profile";
    return href.startsWith("#") ? (
      <a className={cls} href={href}>
        <span>{label || "Submit your profile"}</span>
        {disc}
      </a>
    ) : (
      <Link className={cls} href={href}>
        <span>{label || "Submit your profile"}</span>
        {disc}
      </Link>
    );
  }
  if (a === "recruiter")
    return (
      <a className={cls} href="#apply">
        <span>{label || "Apply to join"}</span>
        {disc}
      </a>
    );
  if (page.path === "/book-a-call")
    return (
      <a className={cls} href="#brief">
        <span>{label || "Book a call"}</span>
        {call}
      </a>
    );
  return (
    <button className={cls} type="button" data-open="book">
      <span>{label || "Book a call"}</span>
      {call}
    </button>
  );
}

function MenuLinks({ current }: { current?: string }) {
  return (
    <>
      {HIRE_SECTORS.map((h) => (
        <Link key={h.slug} className="hs-menu__item" href={`/hire/${h.slug}`} aria-current={current === h.slug ? "page" : undefined}>
          {h.label}
        </Link>
      ))}
      <div className="hs-menu__sep" />
      {HIRE_TEAMS.map((h) => (
        <Link key={h.slug} className="hs-menu__item" href={`/hire/${h.slug}`} aria-current={current === h.slug ? "page" : undefined}>
          {h.label}
        </Link>
      ))}
    </>
  );
}

export function Navbar({ page }: { page: PageMeta }) {
  const a = aud(page);
  const cur = page.nav ?? "";
  const light = isLight(page);
  const here = (key: string) => (cur === key ? "page" : undefined);
  const items =
    a === "company"
      ? [
          { key: "how-it-works", label: "How it works", href: "/how-it-works" },
          { key: "hire", label: "Hire for", href: "" },
          { key: "pricing", label: "Pricing", href: "/pricing" },
          { key: "about", label: "About", href: "/about" },
        ]
      : [
          a === "recruiter"
            ? { key: "recruiters", label: "For recruiters", href: "/recruiters" }
            : { key: "candidates", label: "For candidates", href: "/candidates" },
          { key: "roles", label: "On our radar", href: "/roles" },
          { key: "blog", label: "Blog", href: "/blog" },
        ];
  const other = a === "company" ? { label: "For candidates", href: "/candidates" } : { label: "For companies", href: "/" };
  return (
    <nav className="hs-navbar hs-navbar--long" aria-label="Main">
      <Link className="hs-navbar__brand" href="/">
        <img src={`/brand/heroscouter-logo-horizontal-${light ? "ink" : "reverse"}.svg`} alt="Hero Scouter home" width={178} height={28} />
      </Link>
      <ul className="hs-navbar__links">
        {items.map((it) =>
          it.key === "hire" ? (
            <li className="hs-anchor" key="hire">
              <button className="hs-link" type="button" data-toggle aria-haspopup="true" aria-expanded="false">
                Hire for
                <Icon name="chevron" size="sm" />
              </button>
              <div className="hs-menu" hidden>
                <MenuLinks current={cur.replace(/^hire-/, "")} />
              </div>
            </li>
          ) : (
            <li key={it.key}>
              <Link className="hs-link" href={it.href} aria-current={here(it.key)}>
                {it.label}
              </Link>
            </li>
          ),
        )}
      </ul>
      <div className="hs-navbar__actions">
        <Link className="hs-link" href={other.href}>
          {other.label}
        </Link>
        <Cta page={page} inverse={light} />
        <button
          className={"hs-icon-btn hs-navbar__toggle" + (light ? " hs-icon-btn--primary" : "")}
          type="button"
          aria-label="Menu"
          aria-haspopup="dialog"
          data-open="menu"
        >
          <Icon name="menu" />
        </button>
      </div>
    </nav>
  );
}

function Drawer({ page }: { page: PageMeta }) {
  const a = aud(page);
  const company = [
    <Link key="hiw" className="hs-menu__item" href="/how-it-works">How it works</Link>,
    <Link key="pricing" className="hs-menu__item" href="/pricing">Pricing</Link>,
    <Link key="about" className="hs-menu__item" href="/about">About</Link>,
    <div key="sep1" className="hs-menu__sep" />,
    ...[...HIRE_SECTORS, ...HIRE_TEAMS].map((h) => (
      <Link key={h.slug} className="hs-menu__item" href={`/hire/${h.slug}`}>
        {"Hire for " + (h.label === "AI" ? "AI" : h.label.toLowerCase())}
      </Link>
    )),
  ];
  const talent = [
    <Link key="cand" className="hs-menu__item" href="/candidates">For candidates</Link>,
    <Link key="roles" className="hs-menu__item" href="/roles">On our radar</Link>,
    <Link key="rec" className="hs-menu__item" href="/recruiters">For recruiters</Link>,
    <Link key="blog" className="hs-menu__item" href="/blog">Blog</Link>,
  ];
  const sep = <div key="sep2" className="hs-menu__sep" />;
  const order = a === "company" ? [...company, sep, ...talent] : [...talent, sep, ...company];
  let button;
  if (a === "company" && page.path !== "/book-a-call")
    button = (
      <button className="hs-btn hs-btn--lg hs-btn--block" type="button" data-book>
        Book a call
      </button>
    );
  else if (a === "company")
    button = (
      <a className="hs-btn hs-btn--lg hs-btn--block" href="#brief" data-close>
        Book a call
      </a>
    );
  else if (a === "recruiter")
    button = (
      <a className="hs-btn hs-btn--lg hs-btn--block" href="#apply" data-close>
        Apply to join
      </a>
    );
  else
    button =
      page.path === "/candidates" ? (
        <a className="hs-btn hs-btn--lg hs-btn--block" href="#profile" data-close>
          Submit your profile
        </a>
      ) : (
        <Link className="hs-btn hs-btn--lg hs-btn--block" href="/candidates#profile" data-close>
          Submit your profile
        </Link>
      );
  return (
    <dialog className="hs-drawer" id="menu" aria-label="Menu">
      <div className="hs-drawer__inner">
        <div className="hs-dialog__head">
          <img src="/brand/heroscouter-logo-horizontal-ink.svg" alt="Hero Scouter" width={178} height={28} loading="lazy" />
          <button className="hs-icon-btn hs-icon-btn--sm" type="button" data-close aria-label="Close">
            <Icon name="close" size="sm" />
          </button>
        </div>
        <nav className="hs-stack" aria-label="Mobile">
          {order}
        </nav>
        {button}
      </div>
    </dialog>
  );
}

/** Book a call: opens from every "Book a call" button, and once by itself after `popup` seconds on the page. */
function BookDialog({ page }: { page: PageMeta }) {
  if (aud(page) !== "company" || page.path === "/book-a-call") return null;
  return (
    <dialog className="hs-dialog hs-dialog--split" id="book" aria-labelledby="book-title" data-auto-open={page.popup || undefined}>
      <div className="hs-dialog__split">
        <figure className="hs-photo-card hs-on-inverse">
          <Photo src={PHOTOS.sky} sizes="(max-width: 767px) 1px, 400px" />
          <figcaption className="hs-photo-card__body hs-stack">
            <span className="hs-tag">On the call</span>
            <p className="hs-h5">Tell us the role. We will tell you who is already on our radar.</p>
            <ul className="hs-check-list">
              <li>
                <Icon name="check" size="sm" />
                Every candidate spoken to before you meet them
              </li>
              <li>
                <Icon name="check" size="sm" />
                One flat 20% fee for every role
              </li>
              <li>
                <Icon name="check" size="sm" />
                One point of contact from brief to offer
              </li>
            </ul>
          </figcaption>
        </figure>
        <div className="hs-dialog__inner">
          <div className="hs-dialog__head">
            <div className="hs-stack">
              <h2 className="hs-h4" id="book-title">
                Book a call
              </h2>
              <p className="hs-body-sm hs-muted" data-lead-intro>
                Four fields, then pick a time. A recruiter reads your brief before the call.
              </p>
            </div>
            <button className="hs-icon-btn hs-icon-btn--sm" type="button" data-close aria-label="Close">
              <Icon name="close" size="sm" />
            </button>
          </div>
          <LeadForm kind="company" className="hs-form" id="book-form">
            <div className="hs-form__row">
              <div className="hs-field">
                <label className="hs-field-label" htmlFor="bk-name">Full name</label>
                <input className="hs-input" id="bk-name" name="fullName" autoComplete="name" maxLength={120} required />
              </div>
              <div className="hs-field">
                <label className="hs-field-label" htmlFor="bk-company">Company</label>
                <input className="hs-input" id="bk-company" name="companyName" autoComplete="organization" maxLength={160} required />
              </div>
            </div>
            <div className="hs-field">
              <label className="hs-field-label" htmlFor="bk-email">Work email</label>
              <input className="hs-input" id="bk-email" name="workEmail" type="email" autoComplete="email" maxLength={200} aria-describedby="bk-email-help" required />
              <p className="hs-field-help" id="bk-email-help">Use your company email address.</p>
            </div>
            <div className="hs-field">
              <label className="hs-field-label" htmlFor="bk-roles">Which roles are you hiring for?</label>
              <textarea className="hs-textarea" id="bk-roles" name="roles" maxLength={2000} placeholder="e.g. 2 product managers, 1 full-stack engineer, 1 head of sales" required />
            </div>
            <button className="hs-btn hs-btn--inverse hs-btn--lg hs-btn--block" type="submit">Pick a time</button>
          </LeadForm>
          <div className="hs-stack" data-lead-done hidden>
            <span className="hs-icon-box"><Icon name="check" /></span>
            <h3 className="hs-h5">Thank you. One step left.</h3>
            <p className="hs-body hs-muted">Our calendar is ready in a new tab so you can choose a time for the intro call.</p>
            <a className="hs-btn hs-btn--inverse hs-btn--lg" data-calendar href={SITE.calendarUrl} target="_blank" rel="noopener noreferrer">Go to the calendar</a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/** Rendered straight after each page's header: the mobile menu and, on company pages, the booking dialog. */
export function PageChrome({ page }: { page: PageMeta }) {
  return (
    <>
      <Drawer page={page} />
      <BookDialog page={page} />
    </>
  );
}

/**
 * A lead form. Without script it posts to /api/lead, which saves the lead and sends the person to the calendar.
 * With script (site-behaviors) it is sent in the background, the calendar opens in a new tab and the thank-you replaces it.
 * The hidden "website" field is a honeypot: people never see it, form-filling bots do.
 */
export function LeadForm({ kind, children, className, id }: { kind: "company" | "candidate" | "recruiter"; children: React.ReactNode; className?: string; id?: string }) {
  return (
    <form className={className} id={id} data-lead={kind} action="/api/lead" method="post">
      <input type="hidden" name="kind" value={kind} />
      <div className="hs-hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {children}
    </form>
  );
}

export function Footer() {
  const cols: [string, [string, string][]][] = [
    ["Companies", [["How it works", "/how-it-works"], ["Pricing", "/pricing"], ["Book a call", "/book-a-call"], ["About", "/about"]]],
    ["Hire for", [...HIRE_SECTORS, ...HIRE_TEAMS].map((h) => [h.label, `/hire/${h.slug}`] as [string, string])],
    ["Talent", [["For candidates", "/candidates"], ["On our radar", "/roles"], ["For recruiters", "/recruiters"], ["Blog", "/blog"]]],
    ["Legal", [["Privacy", "/privacy"], ["Terms", "/terms"]]],
  ];
  return (
    <div className="hs-frame">
      <footer className="hs-footer hs-on-inverse" data-reveal="scale" suppressHydrationWarning>
        <div className="hs-footer__top">
          <div className="hs-footer__brand">
            <img src="/brand/heroscouter-logo-horizontal-reverse.svg" alt="Hero Scouter" width={178} height={28} loading="lazy" />
            <p className="hs-body-sm hs-muted">{SITE.tagline}</p>
            <a className="hs-link hs-link--inline" href={`mailto:${SITE.mail}`}>{SITE.mail}</a>
          </div>
          <nav className="hs-footer__cols" aria-label="Footer">
            {cols.map(([title, links]) => (
              <ul className="hs-footer__col" key={title}>
                <li className="hs-label">{title}</li>
                {links.map(([l, h]) => (
                  <li key={h}>
                    <Link className="hs-link" href={h}>{l}</Link>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>
        <div className="hs-footer__bottom">
          <span>© 2026 Hero Scouter. All rights reserved.</span>
        </div>
      </footer>
      <PageBehaviors />
    </div>
  );
}
