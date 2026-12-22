"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icons";
import { MEET_EVENT, usePicks } from "./store";

/*
 * The step between "I like this profile" and the calendar: a two-step form in a bottom sheet (a centred dialog on
 * wide screens). Built to be finished with a thumb:
 *   - two fields per step, the easy ones first; the choices on step two are one tap each
 *   - the right keyboard and autofill for every field (name, email, organisation)
 *   - errors appear under the field when you leave it, in words, and the first one takes focus on Continue
 *   - the button always says what happens next
 * The lead goes to /api/lead (kind "founder"), which checks it and forwards it to the Google Sheet.
 */

type Values = { fullName: string; workEmail: string; companyName: string; timeline: string; headcount: string; website: string };
type Field = "fullName" | "workEmail" | "companyName";

const START: Values = { fullName: "", workEmail: "", companyName: "", timeline: "", headcount: "", website: "" };
const TIMELINE = ["Right now", "In the next 3 months", "Just exploring"];
const HEADCOUNT = ["1", "2 to 3", "4 or more"];
const PERSONAL = /@(gmail|yahoo|hotmail|outlook|icloud|proton|protonmail|aol)\./i;

const CHECK: Record<Field, (v: string) => string> = {
  fullName: (v) => (v.trim().length >= 2 ? "" : "Enter your name."),
  workEmail: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Enter an email like name@company.com."),
  companyName: (v) => (v.trim() ? "" : "Enter your company's name."),
};
const STEP_FIELDS: Field[][] = [["fullName", "workEmail"], ["companyName"]];

const UTM_KEY = "hs-utm";
/** The campaign tags from the link the founder first arrived on, kept for this tab so they survive moving between pages. */
function utm() {
  try {
    const q = new URLSearchParams(location.search);
    const fresh = { utmSource: q.get("utm_source") || "", utmMedium: q.get("utm_medium") || "", utmCampaign: q.get("utm_campaign") || "" };
    if (fresh.utmSource || fresh.utmMedium || fresh.utmCampaign) sessionStorage.setItem(UTM_KEY, JSON.stringify(fresh));
    return JSON.parse(sessionStorage.getItem(UTM_KEY) || "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

export function MeetDialog({ slug, roleShortPlural, city, calendarUrl, mail }: { slug: string; roleShortPlural: string; city: string; calendarUrl: string; mail: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const picks = usePicks(slug);
  const [asked, setAsked] = useState<string[] | undefined>();
  const [step, setStep] = useState(0); // 0, 1, then 2 = sent
  const [v, setV] = useState<Values>(START);
  const [err, setErr] = useState<Partial<Record<Field, string>>>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const uid = useId();
  const ids = asked ?? picks;

  useEffect(() => {
    utm(); // remember the campaign tags as soon as the page is open
    const open = (e: Event) => {
      setAsked((e as CustomEvent<{ ids?: string[] }>).detail?.ids);
      setFailed(false);
      const d = ref.current;
      if (d && !d.open) d.showModal();
    };
    // Server-rendered buttons open the form with data-meet (optionally data-meet="2041" for one profile).
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.<HTMLElement>("[data-meet]");
      if (!el) return;
      e.preventDefault();
      const id = el.dataset.meet;
      window.dispatchEvent(new CustomEvent(MEET_EVENT, { detail: { ids: id ? [id] : undefined } }));
    };
    window.addEventListener(MEET_EVENT, open);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener(MEET_EVENT, open);
      document.removeEventListener("click", click);
    };
  }, []);

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setV((s) => ({ ...s, [k]: value }));
    if (k in err) setErr((s) => ({ ...s, [k]: "" })); // an error clears as soon as they start fixing it
  };
  const blur = (k: Field) => () => {
    if (v[k]) setErr((s) => ({ ...s, [k]: CHECK[k](v[k]) }));
  };

  /** Checks the step's fields; focuses the first that fails. */
  function valid(which: number) {
    const found: Partial<Record<Field, string>> = {};
    for (const k of STEP_FIELDS[which]) found[k] = CHECK[k](v[k]);
    setErr((s) => ({ ...s, ...found }));
    const first = STEP_FIELDS[which].find((k) => found[k]);
    if (first) ref.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
    return !first;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 0) {
      if (!valid(0)) return;
      setStep(1);
      // focus moves with the step, so the keyboard stays up on a phone
      requestAnimationFrame(() => ref.current?.querySelector<HTMLInputElement>('[name="companyName"]')?.focus());
      return;
    }
    if (!valid(1) || busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "founder",
          payload: { ...v, campaign: slug, candidates: ids.map((i) => `#${i}`).join(", "), page: location.pathname, ...utm() },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStep(2);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  const tags = ids.map((i) => `#${i}`);
  const who = !tags.length ? `the ${roleShortPlural}${city ? ` in ${city}` : ""}` : tags.length < 3 ? tags.join(" and ") : `${tags.slice(0, -1).join(", ")} and ${tags.at(-1)}`;
  const first = v.fullName.trim().split(/\s+/)[0];
  const field = (k: Field) => ({
    id: `${uid}-${k}`,
    name: k,
    value: v[k],
    onChange: set(k),
    onBlur: blur(k),
    "aria-invalid": err[k] ? true : undefined,
    "aria-describedby": err[k] ? `${uid}-${k}-err` : undefined,
  });
  const error = (k: Field) =>
    err[k] ? (
      <p className="hs-field-error" id={`${uid}-${k}-err`}>
        {err[k]}
      </p>
    ) : null;

  return (
    <dialog
      className="sl-sheet"
      ref={ref}
      aria-labelledby={`${uid}-title`}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close(); // a tap on the backdrop
      }}
    >
      <div className="sl-sheet__inner">
        <div className="sl-sheet__grab" aria-hidden="true" />
        <div className="sl-sheet__head">
          <div className="sl-sheet__title">
            <h2 className="hs-h6" id={`${uid}-title`}>
              {step === 2 ? `Thanks${first ? ", " + first : ""}. One step left.` : ids.length > 1 ? "Meet your shortlist" : ids.length ? `Meet #${ids[0]}` : `Meet the ${roleShortPlural}`}
            </h2>
            {step < 2 && (
              <p className="hs-body-sm hs-muted">
                Tell us who you are, then pick a time. We bring the unmasked {ids.length === 1 ? "profile" : "profiles"} to the call.
              </p>
            )}
          </div>
          <button className="hs-icon-btn hs-icon-btn--sm" type="button" aria-label="Close" onClick={() => ref.current?.close()}>
            <Icon name="close" size="sm" />
          </button>
        </div>

        {step < 2 ? (
          <form className="sl-form" onSubmit={submit} noValidate>
            <div className="sl-form__progress" role="img" aria-label={`Step ${step + 1} of 2`}>
              <span className="is-on" />
              <span className={step === 1 ? "is-on" : ""} />
              <em>Step {step + 1} of 2</em>
            </div>

            {ids.length > 0 && (
              <p className="sl-form__who">
                <Icon name="lock" size="sm" />
                <span>
                  Unmasking <strong>{who}</strong>
                </span>
              </p>
            )}

            {/* honeypot: people never see it */}
            <div className="hs-hp" aria-hidden="true">
              <label>
                Leave this field empty
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
              </label>
            </div>

            {step === 0 ? (
              <div className="sl-form__step" key="s0">
                <div className="hs-field">
                  <label className="hs-field-label" htmlFor={`${uid}-fullName`}>
                    Your name
                  </label>
                  <input className="hs-input" {...field("fullName")} autoComplete="name" autoCapitalize="words" enterKeyHint="next" maxLength={120} required />
                  {error("fullName")}
                </div>
                <div className="hs-field">
                  <label className="hs-field-label" htmlFor={`${uid}-workEmail`}>
                    Work email
                  </label>
                  <input
                    className="hs-input"
                    {...field("workEmail")}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    maxLength={200}
                    placeholder="you@company.com"
                    required
                  />
                  {error("workEmail") ||
                    (PERSONAL.test(v.workEmail) ? (
                      <p className="hs-field-help">A company address gets a faster reply, but this one works too.</p>
                    ) : null)}
                </div>
              </div>
            ) : (
              <div className="sl-form__step" key="s1">
                <div className="hs-field">
                  <label className="hs-field-label" htmlFor={`${uid}-companyName`}>
                    Company
                  </label>
                  <input className="hs-input" {...field("companyName")} autoComplete="organization" enterKeyHint="done" maxLength={160} required />
                  {error("companyName")}
                </div>
                <fieldset className="sl-choice">
                  <legend className="hs-field-label">
                    When do you need them? <span className="hs-muted">Optional</span>
                  </legend>
                  <div className="sl-choice__row">
                    {TIMELINE.map((t) => (
                      <label key={t}>
                        <input type="radio" name="timeline" value={t} checked={v.timeline === t} onChange={set("timeline")} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="sl-choice">
                  <legend className="hs-field-label">
                    How many {roleShortPlural}? <span className="hs-muted">Optional</span>
                  </legend>
                  <div className="sl-choice__row">
                    {HEADCOUNT.map((t) => (
                      <label key={t}>
                        <input type="radio" name="headcount" value={t} checked={v.headcount === t} onChange={set("headcount")} />
                        <span>{t}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {failed && (
              <p className="sl-form__fail" role="alert">
                That did not send. Check your connection and try again, or write to <a href={`mailto:${mail}`}>{mail}</a>.
              </p>
            )}

            <div className="sl-form__actions">
              {step === 1 && (
                <button className="hs-btn hs-btn--secondary hs-btn--lg" type="button" onClick={() => setStep(0)}>
                  Back
                </button>
              )}
              <button className="hs-btn hs-btn--inverse hs-btn--lg sl-form__go" type="submit" disabled={busy}>
                {step === 0 ? "Continue" : busy ? "Sending…" : "Pick a time"}
                {!busy && <Icon name="arrow" size="sm" />}
              </button>
            </div>
            <p className="hs-caption hs-muted sl-form__note">
              {step === 0 ? "Takes about 30 seconds. No spam, no newsletter." : "Next: our calendar. A recruiter reads this before the call."}
            </p>
          </form>
        ) : (
          <div className="sl-done">
            <span className="sl-done__tick">
              <Icon name="check" />
            </span>
            <p className="hs-body">
              Pick a time for the intro call. We will have {ids.length ? who : `the ${roleShortPlural}`} unmasked and ready to walk through.
            </p>
            <a className="hs-btn hs-btn--lg hs-btn--block" href={calendarUrl} target="_blank" rel="noopener noreferrer">
              <Icon name="calendar" size="sm" />
              Pick a time
            </a>
            <p className="hs-caption hs-muted">The calendar opens in a new tab. A copy of your shortlist is with our recruiter already.</p>
          </div>
        )}
      </div>
    </dialog>
  );
}
