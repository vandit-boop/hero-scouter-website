import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";
import { css } from "./blocks";
import { FAMILY, STAGES, bestPerCompany, count, money, mostCommon, pay, region, rolePay, tidy, type Role } from "@/lib/roles";
import { coverUrl, type Post } from "@/lib/posts";
import { postHref, roleHref } from "@/lib/site";

/* Pieces drawn from the role and post data at build time. They are plain HTML in the page: no script, indexable. */

/** A company's initial; the script swaps in the logo once it has loaded (and keeps the initial if it fails). */
export function Logo({ role, className = "hs-avatar hs-avatar--logo" }: { role: Role; className?: string }) {
  const name = tidy(role.c);
  return (
    <span className={className} data-logo={role.l || undefined}>
      {name.charAt(0).toUpperCase()}
    </span>
  );
}

/** One row of a role list: logo, title, company · place · stage, pay. */
export function RoleItem({ r, data }: { r: Role; data?: Record<string, string | number | undefined> }) {
  const name = tidy(r.c);
  const meta = [name, r.p || r.w, r.st].filter(Boolean);
  return (
    <li {...data}>
      <Link className="hs-role" href={roleHref(r.id)}>
        <Logo role={r} />
        <span className="hs-role__main">
          <span className="hs-role__title">{r.t}</span>
          <span className="hs-role__meta">
            {meta.map((x, i) => (
              <span key={i}>{x}</span>
            ))}
          </span>
        </span>
        <span className="hs-role__pay">{rolePay(r)}</span>
        <Icon name="arrow" size="sm" />
      </Link>
    </li>
  );
}

/** A card for one role in the drifting rows (home). One role per company; pay is left to the board. */
export function JobCard({ r, hidden }: { r: Role; hidden?: boolean }) {
  const places = (r.p || "").split(" / ").filter(Boolean);
  const place = places.length > 1 ? `${places[0]} +${places.length - 1}` : places[0] || r.w;
  return (
    <li {...(hidden ? { inert: true, "aria-hidden": true } : {})}>
      <Link className="hs-job" href={roleHref(r.id)} tabIndex={hidden ? -1 : undefined}>
        <span className="hs-job__head">
          <Logo role={r} />
          <Icon name="arrow" />
        </span>
        <span className="hs-job__body">
          <span className="hs-job__title">{r.t}</span>
          <span className="hs-job__co">{tidy(r.c)}</span>
        </span>
        <span className="hs-cluster">
          {[r.st, place].filter(Boolean).map((t, i) => (
            <span className="hs-badge" key={i}>
              {t}
            </span>
          ))}
        </span>
      </Link>
    </li>
  );
}

export function RoleRows({ roles, limit = 6 }: { roles: Role[]; limit?: number }) {
  return (
    <>
      {bestPerCompany(roles, limit).map((r) => {
        const name = tidy(r.c);
        return (
          <tr key={r.id}>
            <td className="is-wrap">
              <Link href={roleHref(r.id)}>{r.t}</Link>
            </td>
            <td>
              <span className="hs-table__user">
                <Logo role={r} className="hs-avatar hs-avatar--sm hs-avatar--logo" />
                {name}
              </span>
            </td>
            <td>{r.st}</td>
            <td>{r.p || r.w}</td>
            <td className="is-num">{rolePay(r)}</td>
          </tr>
        );
      })}
    </>
  );
}

export function PostCard({ post, col = "hs-col-4", i, cat }: { post: Post; col?: string; i?: number; cat?: boolean }) {
  return (
    <Link className={`hs-card ${col}`} href={postHref(post.slug)} data-reveal="side" data-cat={cat ? post.category : undefined} style={i != null ? css({ "--i": i }) : undefined} suppressHydrationWarning>
      <div className="hs-card__media hs-card__media--wide">
        <Image src={coverUrl(post)} alt="" width={1200} height={675} sizes="(max-width: 767px) 100vw, 33vw" />
      </div>
      <div className="hs-card__body">
        <span className="hs-label hs-muted">
          {post.category} · {post.readTime}
        </span>
        <h3 className="hs-h6">{post.title}</h3>
        <p className="hs-body-sm hs-muted">{post.excerpt}</p>
      </div>
      <div className="hs-card__footer">
        <span className="hs-byline">
          {post.author} · {post.date}
        </span>
        <Icon name="arrow" size="sm" />
      </div>
    </Link>
  );
}

const pct = (x: number) => x.toFixed(1);

type Range = { label: string; lo: number; hi: number; on: boolean };

/** Range chart rows on one scale, with the axis. The first (or marked) row is lime. */
export function RangeList({ rows }: { rows: Range[] }) {
  const top = Math.max(...rows.map((r) => r.hi));
  const scale = Math.max(100, Math.ceil(top / 100) * 100);
  return (
    <ul className="hs-range">
      {rows.map((r, i) => (
        <li key={i} className={r.on ? "is-active" : undefined}>
          <span>{r.label}</span>
          <span className="hs-range__track" style={css({ "--i": pct((r.lo / scale) * 100) })}>
            <span className="hs-range__band" style={css({ "--n": pct(((r.hi - r.lo) / scale) * 100) })} />
          </span>
          <span className="hs-bars__value">{r.lo === r.hi ? money(r.lo) : `${money(r.lo)} – ${money(r.hi)}`}</span>
        </li>
      ))}
      <li aria-hidden="true">
        <span className="hs-range__axis">
          <span>$0</span>
          <span>{money(scale / 2)}</span>
          <span>{money(scale)}</span>
        </span>
      </li>
    </ul>
  );
}

/** Pay bands per role family: lowest low to highest high. */
export function chartPay(roles: Role[], limit = 6) {
  const fam = new Map<string, [number, number][]>();
  for (const r of roles) {
    const band = pay(r);
    if (band) fam.set(r.k, [...(fam.get(r.k) || []), band]);
  }
  let rows = [...fam.entries()]
    .map(([k, v]) => ({ k, lo: Math.min(...v.map((b) => b[0])), hi: Math.max(...v.map((b) => b[1])), n: v.length }))
    .sort((a, b) => b.n - a.n || b.hi - a.hi)
    .slice(0, limit);
  rows = rows.sort((a, b) => b.hi - a.hi);
  if (!rows.length) return { node: null, top: 0, priced: 0, fams: 0 };
  const top = Math.max(...rows.map((r) => r.hi));
  const node = <RangeList rows={rows.map((r, i) => ({ label: FAMILY[r.k] ?? r.k, lo: r.lo, hi: r.hi, on: i === 0 }))} />;
  return { node, top, priced: rows.reduce((s, r) => s + r.n, 0), fams: rows.length };
}

export function StackBar({ parts, label }: { parts: [string, number][]; label: string }) {
  return (
    <>
      <div className="hs-stackbar" role="img" aria-label={`${label}: ${parts.map(([s, n]) => `${s} ${n}`).join(", ")}`}>
        {parts.map(([s, n]) => (
          <span key={s} style={css({ "--n": n })} />
        ))}
      </div>
      <ul className="hs-legend">
        {parts.map(([s, n]) => (
          <li key={s}>
            {s} <strong>{n}</strong>
          </li>
        ))}
      </ul>
    </>
  );
}

export function chartStage(roles: Role[]) {
  const c = count(roles.map((r) => (STAGES.includes(r.st) ? r.st : "Later or other")));
  const parts = [...STAGES, "Later or other"].filter((s) => c.get(s)).map((s) => [s, c.get(s)!] as [string, number]);
  return <StackBar parts={parts} label="Roles by company stage" />;
}

/** Bar list from counts; the largest row is lime. */
export function Bars({ rows, names }: { rows: [string, number][]; names?: Record<string, string> }) {
  const top = rows[0]?.[1] || 1;
  return (
    <ul className="hs-bars">
      {rows.map(([k, n], i) => (
        <li key={k} className={i === 0 ? "is-active" : undefined}>
          <span>{names?.[k] ?? k}</span>
          <span className="hs-bars__track">
            <span className="hs-bars__fill" style={css({ "--n": Math.round((n / top) * 100) })} />
          </span>
          <span className="hs-bars__value">{n}</span>
        </li>
      ))}
    </ul>
  );
}

export const chartPlace = (roles: Role[]) => <Bars rows={mostCommon(count(roles.map(region)))} />;
export const chartCount = (items: string[], limit = 6, names?: Record<string, string>) => <Bars rows={mostCommon(count(items), limit)} names={names} />;

/** Pills around the radar: the three role families with most open searches. */
export const ANGLES: [string, number][] = [
  ["hs-orbit__arm hs-orbit__arm--outer", 100],
  ["hs-orbit__arm", 35],
  ["hs-orbit__arm hs-orbit__arm--inner", -133],
];
export function OrbitPills({ pills }: { pills: React.ReactNode[] }) {
  return (
    <>
      {ANGLES.slice(0, pills.length).map(([cls, ang], i) => (
        <div key={i} className={cls} style={css({ "--n": ang })}>
          <div className="hs-orbit__pill" style={css({ "--i": i })}>
            {pills[i]}
          </div>
        </div>
      ))}
    </>
  );
}
