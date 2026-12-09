import Link from "next/link";
import { JobCard } from "./data";
import { ROLES, companies, tidy, type Role } from "@/lib/roles";

/* Home page pieces drawn from the live roles. Rendered on the server so the first paint already has them. */

/** The three logos in the hero's proof pill. Marks with colour read as real companies at 32px; named here in order,
 *  the busiest companies fill any gap. */
const PROOF = ["Infilla", "Lane", "Hyphenate"];

function CompanyMark({ name, logo, className }: { name: string; logo: string; className: string }) {
  return (
    <span className={className} data-logo={logo || undefined}>
      {tidy(name).charAt(0).toUpperCase()}
    </span>
  );
}

export function ProofLogos() {
  const all = companies();
  const named = PROOF.map((n) => all.find((c) => tidy(c.name) === n)).filter(Boolean) as typeof all;
  const three = [...named, ...all.filter((c) => !named.includes(c))].slice(0, 3);
  return (
    <span className="hs-avatar-stack" aria-hidden="true">
      {three.map((c) => (
        <CompanyMark key={c.name} name={c.name} logo={c.logo} className="hs-avatar" />
      ))}
    </span>
  );
}

/** The logo loop, edge to edge. Written twice so the loop has no seam; the second copy is hidden from assistive tech. */
export function LogoTrack() {
  const shown = companies().slice(0, 18);
  const item = (c: (typeof shown)[number], hidden: boolean) => (
    <span className="hs-marquee__item" key={(hidden ? "b-" : "a-") + c.name} aria-hidden={hidden || undefined}>
      {c.logo ? (
        <img
          src={c.logo}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          width={40}
          height={40}
          data-hide-on-error=""
        />
      ) : null}
      {tidy(c.name)}
    </span>
  );
  return (
    <div className="hs-marquee__track">
      {shown.map((c) => item(c, false))}
      {shown.map((c) => item(c, true))}
    </div>
  );
}

/** Two rows of role cards that drift in opposite directions. One role per company, the teams dealt in turn so neither
 *  row is all engineers. Each row is written twice so the loop has no seam; the second copy is inert. */
export function JobsLoop({ perRow = 10 }: { perRow?: number }) {
  const seen = new Set<string>();
  const unique = [...ROLES].sort((a, b) => (b.ss || 0) - (a.ss || 0)).filter((r) => !seen.has(r.c) && (seen.add(r.c), true));
  const byTeam = new Map<string, Role[]>();
  unique.forEach((r) => byTeam.set(r.g, [...(byTeam.get(r.g) || []), r]));
  const order = [
    "Engineering",
    "Go-to-market",
    "Engineering",
    "Operations",
    "Engineering",
    "Go-to-market",
    "Engineering",
    "Product & design",
  ];
  const want = perRow * 2;
  const dealt: Role[] = [];
  for (let turn = 0; dealt.length < want && turn < unique.length * order.length; turn++) {
    const next = (byTeam.get(order[turn % order.length]) || []).shift();
    if (next) dealt.push(next);
  }
  const rows = [0, 1].map((row) => dealt.filter((_, n) => n % 2 === row));
  return (
    <>
      {rows.map((mine, row) => (
        <div key={row} className={"hs-marquee hs-marquee--bleed hs-marquee--cards" + (row ? " hs-marquee--reverse" : "")}>
          <ul className="hs-marquee__track" aria-label={row ? "More searches we are running" : "Searches we are running"}>
            {mine.map((r) => (
              <JobCard key={r.id} r={r} />
            ))}
            {mine.map((r) => (
              <JobCard key={"x" + r.id} r={r} hidden />
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

/** "· 12 searches" beside a star of the constellation. */
export function KindCount({ kinds }: { kinds: string }) {
  const list = kinds.split(",");
  const n = ROLES.filter((r) => list.includes(r.k)).length;
  return <span className="hs-star__n">{n ? `· ${n} ${n === 1 ? "search" : "searches"}` : null}</span>;
}

/** The V0 candidates hero: role cards drifting along the bottom of the photograph. One role per company, teams dealt in
 *  turn, colours cycling white, lime, white, ink as on the V0 page. Written twice for a seamless loop; the copy is inert. */
const TONES = ["", "hs-rolecard--accent", "", "hs-rolecard--inverse"];
export function RoleStrip({ count = 12 }: { count?: number }) {
  const seen = new Set<string>();
  const unique = [...ROLES].sort((a, b) => (b.ss || 0) - (a.ss || 0)).filter((r) => !seen.has(r.c) && (seen.add(r.c), true));
  const byTeam = new Map<string, Role[]>();
  unique.forEach((r) => byTeam.set(r.g, [...(byTeam.get(r.g) || []), r]));
  const order = ["Engineering", "Go-to-market", "Engineering", "Operations", "Engineering", "Product & design"];
  const dealt: Role[] = [];
  for (let turn = 0; dealt.length < count && turn < unique.length * order.length; turn++) {
    const next = (byTeam.get(order[turn % order.length]) || []).shift();
    if (next) dealt.push(next);
  }
  const card = (r: Role, i: number, hidden: boolean) => {
    const name = tidy(r.c);
    const place = (r.p || r.w).split(" / ")[0];
    return (
      <li key={(hidden ? "b" : "a") + r.id} {...(hidden ? { inert: true, "aria-hidden": true } : {})}>
        <Link className={`hs-rolecard ${TONES[i % TONES.length]}`.trim()} href={`/roles/${r.id}`} tabIndex={hidden ? -1 : undefined}>
          <span className="hs-rolecard__top">
            <span className="hs-avatar hs-avatar--logo" data-logo={r.l || undefined}>
              {name.charAt(0).toUpperCase()}
            </span>
            {r.w ? <span className="hs-badge">{r.w}</span> : null}
          </span>
          <span className="hs-rolecard__body">
            <span className="hs-label hs-rolecard__co">{name}</span>
            <span className="hs-rolecard__title">{r.t}</span>
          </span>
          <span className="hs-rolecard__foot">
            <span className="hs-rolecard__pay">
              {r.s ? (
                <span>
                  {r.s}
                  <small style={{ display: "inline" }}>{r.su}</small>
                </span>
              ) : null}
              <small>{place}</small>
            </span>
            <span className="hs-rolecard__go" aria-hidden="true">
              <svg className="hs-icon hs-icon--sm" aria-hidden="true">
                <use href="#i-arrow" />
              </svg>
            </span>
          </span>
        </Link>
      </li>
    );
  };
  return (
    <div className="hs-marquee hs-hero__strip">
      <ul className="hs-marquee__track" aria-label="Some of the searches we are running">
        {dealt.map((r, i) => card(r, i, false))}
        {dealt.map((r, i) => card(r, i, true))}
      </ul>
    </div>
  );
}
