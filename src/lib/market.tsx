import "server-only";
import Link from "next/link";
import Image from "next/image";
import { cache } from "react";
import { Icon } from "@/components/icons";
import { Bars, PostCard, RoleItem, StackBar, chartCount, chartPay, chartPlace, chartStage } from "@/components/data";
import { ASOF, EARLY, FAMILY, ROLES, bestPerCompany, count, money, mostCommon, pay, region, type Role } from "./roles";
import { POSTS, coverUrl, initials, postBySlug } from "./posts";
import { postHref } from "./site";

/** One sentence on where our live searches are, for the location question. */
function placeLine(roles: Role[]) {
  const c = mostCommon(count(roles.map(region)));
  const named = c.filter(([k]) => k !== "Remote" && k !== "Elsewhere").slice(0, 2);
  const remote = new Map(c).get("Remote") ?? 0;
  const parts = named.map(([k, n]) => `${n} in ${k.startsWith("San") ? "the " : ""}${k}`).join(" and ");
  return (
    `Most of our live searches are in two places: ${parts}, of ${roles.length} in total. ${remote} are remote. ` +
    "Tell us where the role sits on the first call and we will say whether we already know people there."
  );
}

function Chips({ k, label, counter, order }: { k: string; label: string; counter: Map<string, number>; order?: string[] }) {
  const names = order ?? mostCommon(counter).map(([n]) => n);
  return (
    <div className="hs-filters__row" role="group" aria-label={label}>
      <span className="hs-label">{label}</span>
      <button className="hs-chip" type="button" aria-pressed="true" data-key={k} data-value="">
        All
      </button>
      {names
        .filter((n) => counter.get(n))
        .map((n) => (
          <button key={n} className="hs-chip" type="button" aria-pressed="false" data-key={k} data-value={n}>
            {n} · {counter.get(n)}
          </button>
        ))}
    </div>
  );
}

/** A reading path: three posts, then where to go next. */
function Path({ slugs, href, label, text }: { slugs: string[]; href: string; label: string; text: string }) {
  return (
    <ol className="hs-flow">
      {slugs.map((s) => {
        const p = postBySlug(s)!;
        return (
          <li className="hs-flow__node" key={s}>
            <span className="hs-label hs-muted">{p.readTime}</span>
            <Link className="hs-link" href={postHref(p.slug)}>
              <strong>{p.title}</strong>
            </Link>
          </li>
        );
      })}
      <li className="hs-flow__node hs-flow__node--accent">
        <span className="hs-label">Then</span>
        <Link className="hs-link hs-link--arrow" href={href}>
          <strong>{label}</strong>
          <Icon name="arrow" size="sm" />
        </Link>
        <p className="hs-body-sm hs-muted">{text}</p>
      </li>
    </ol>
  );
}

/** Figures and charts over every live role and post. Computed once per build. */
export const getMarket = cache(() => {
  const roles = ROLES;
  const companiesN = new Set(roles.map((r) => r.c)).size;
  const { node, top, priced } = chartPay(roles, 8);
  const early = Math.round((roles.filter((r) => EARLY.has(r.st)).length / roles.length) * 100);
  const inperson = Math.round((roles.filter((r) => r.w === "In-person").length / roles.length) * 100);
  const byInd = count(roles.map((r) => r.ind));
  const teamParts = mostCommon(count(roles.map((r) => r.g)), 4);

  // the board: every role, companies dealt in turn so one company never fills the first screen
  const byCompany = new Map<string, Role[]>();
  const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
  for (const r of [...roles].sort((a, b) => cmp(a.c.toLowerCase(), b.c.toLowerCase()) || cmp(a.t.toLowerCase(), b.t.toLowerCase())))
    byCompany.set(r.c, [...(byCompany.get(r.c) || []), r]);
  const rounds = Math.max(...[...byCompany.values()].map((v) => v.length));
  const ordered: Role[] = [];
  for (let i = 0; i < rounds; i++) for (const v of byCompany.values()) if (i < v.length) ordered.push(v[i]);
  const stage = count(roles.map((r) => r.st));

  // blog
  const lead = POSTS.find((p) => p.featured) ?? POSTS[0];
  const rest = [...POSTS].reverse().filter((p) => p !== lead);
  const cats = mostCommon(count(rest.map((p) => p.category)));

  // authors
  const byAuthor = new Map<string, typeof POSTS>();
  for (const p of POSTS) byAuthor.set(p.author, [...(byAuthor.get(p.author) || []), p]);
  const authors = [...byAuthor.entries()].sort((a, b) => b[1].length - a[1].length);

  return {
    roles_n: roles.length,
    companies_n: companiesN,
    asof: ASOF,
    top_pay_all: money(top),
    early_all: early,
    inperson_all: inperson,
    chart_pay_all: node,
    pay_note_all: `From the ${priced} live roles in these families that publish a yearly US dollar salary. The lime band has the highest ceiling. Source: Hero Scouter live searches, ${ASOF}.`,
    chart_stage_all: chartStage(roles),
    chart_place_all: chartPlace(roles),
    chart_work_all: chartCount(roles.map((r) => r.w)),
    chart_family_all: chartCount(roles.map((r) => r.k), 8, FAMILY),
    chart_industry_all: <Bars rows={mostCommon(byInd, 5)} />,
    chart_team_all: <StackBar parts={teamParts} label="Roles by team" />,
    industries_n: [...byInd.keys()].filter((k) => k !== "Other").length,
    place_line: placeLine(roles),
    featured_roles: bestPerCompany(roles, 5).map((r) => <RoleItem key={r.id} r={r} />),
    board_items: ordered.map((r) => {
      const band = pay(r);
      return (
        <RoleItem
          key={r.id}
          r={r}
          data={{
            "data-team": r.g, "data-industry": r.ind, "data-stage": r.st, "data-work": r.w, "data-q": r.q,
            "data-pay": Math.trunc(r.ss || 0),
            ...(band ? { "data-lo": band[0].toFixed(0), "data-hi": band[1].toFixed(0) } : {}),
          }}
        />
      );
    }),
    board_filters: (
      <>
        <Chips k="team" label="Team" counter={count(roles.map((r) => r.g))} />
        <Chips k="industry" label="Industry" counter={byInd} />
        <Chips k="stage" label="Stage" counter={stage} order={["Pre-seed", "Seed", "Series A", "Series B", "Series C"].filter((s) => stage.get(s))} />
        <Chips k="work" label="Work" counter={count(roles.map((r) => r.w))} />
      </>
    ),
    posts_n: POSTS.length,
    author_rows: authors.map(([name, mine]) => (
      <div key={name}>
        <dt>{name}</dt>
        <dd>
          <Link className="hs-link hs-link--arrow" href={postHref(mine[mine.length - 1].slug)}>
            {mine.length} article{mine.length !== 1 ? "s" : ""}
            <Icon name="arrow" size="sm" />
          </Link>
        </dd>
      </div>
    )),
    lead_url: postHref(lead.slug),
    lead_cover: <Image src={coverUrl(lead)} alt="" width={1200} height={675} sizes="(max-width: 767px) 100vw, 60vw" preload fetchPriority="high" loading="eager" />,
    lead_cat: lead.category,
    lead_time: lead.readTime,
    lead_title: lead.title,
    lead_excerpt: lead.excerpt,
    lead_author: lead.author,
    lead_date: lead.date,
    lead_initials: initials(lead.author),
    blog_chips: (
      <>
        <button className="hs-chip" type="button" aria-pressed="true" data-filter="">
          All · {rest.length}
        </button>
        {cats.map(([c, n]) => (
          <button key={c} className="hs-chip" type="button" aria-pressed="false" data-filter={c}>
            {c} · {n}
          </button>
        ))}
      </>
    ),
    blog_cards: rest.map((p) => <PostCard key={p.slug} post={p} cat />),
    path_ai: (
      <Path slugs={["applied-ai-engineer-vs-machine-learning-engineer", "ai-engineer-salary-2026", "how-to-interview-an-ai-engineer"]} href="/hire/ai" label="Hire for AI" text="The live AI market, from the searches we are running." />
    ),
    path_screen: (
      <Path slugs={["why-the-best-us-uk-tech-teams-stopped-using-resume-filters", "how-to-verify-candidate-skills", "fake-job-candidates"]} href="/how-it-works" label="How we screen" text="Three checks before you hear a name." />
    ),
  };
});

