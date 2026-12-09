import "server-only";
import { Fragment } from "react";
import { Icon } from "@/components/icons";
import { RangeList, RoleItem } from "@/components/data";
import { ASOF, DETAILS, FAMILY, ROLES, SNAPSHOT_DATE, pay, rolePay, tidy, type Block, type Role } from "./roles";
import { SITE } from "./site";
import { ORG_ID } from "./seo";

/** Headings in a client's role description that only repeat the title ("Open role: …") are left out; the page title says it. */
const visible = (blocks: Block[]) => blocks.filter((b) => !(b.h && /^open (role|position)\b/i.test(b.h)));

function AboutBlocks({ blocks }: { blocks: Block[] }) {
  blocks = visible(blocks);
  return (
    <>
      {blocks.map((b, i) => (
        <Fragment key={i}>
          {b.p ? <p>{b.p}</p> : b.h ? <h3>{b.h}</h3> : b.ul ? (
            <ul>
              {b.ul.map((x, j) => (
                <li key={j}>{x}</li>
              ))}
            </ul>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

export function roleContext(r: Role) {
  const d = DETAILS[r.id] ?? {};
  const name = tidy(r.c);
  const band = pay(r);
  const fam = ROLES.filter((x) => x.k === r.k && x.id !== r.id);
  const team = ROLES.filter((x) => x.g === r.g);

  // pay in context: this role against its family and its team, on one scale
  let payChart = null;
  if (band) {
    const rows = [{ label: "This role", lo: band[0], hi: band[1], on: true }];
    const fb = fam.map(pay).filter((b): b is [number, number] => !!b);
    const tb = team.map(pay).filter((b): b is [number, number] => !!b);
    if (fb.length >= 2)
      rows.push({ label: `Other ${(FAMILY[r.k] ?? r.k).toLowerCase()} roles (${fb.length})`, lo: Math.min(...fb.map((b) => b[0])), hi: Math.max(...fb.map((b) => b[1])), on: false });
    if (tb.length >= 3)
      rows.push({ label: `All ${r.g.toLowerCase()} roles (${tb.length})`, lo: Math.min(...tb.map((b) => b[0])), hi: Math.max(...tb.map((b) => b[1])), on: false });
    if (rows.length > 1)
      payChart = (
        <figure className="hs-chart" data-reveal="rise" suppressHydrationWarning>
          <div className="hs-chart__head">
            <h3 className="hs-h6">This pay band in context</h3>
            <p className="hs-body-sm hs-muted">Base salary, US dollars a year, against our other live searches</p>
          </div>
          <RangeList rows={rows} />
          <p className="hs-chart__note">Source: Hero Scouter live searches, {ASOF}.</p>
        </figure>
      );
  }
  const steps = d.steps ?? [];
  const loop = steps.length ? (
    <figure className="hs-chart" data-reveal="rise" suppressHydrationWarning>
      <div className="hs-chart__head">
        <h3 className="hs-h6">The interview loop</h3>
        <p className="hs-body-sm hs-muted">{steps.length} steps, as the company has described them to us</p>
      </div>
      <ol className="hs-numbered">
        {steps.map((x, i) => (
          <li key={i}>
            <div>
              <strong>{x}</strong>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  ) : null;
  const facts: [string, string | undefined][] = [
    ["Pay", rolePay(r)], ["Equity", d.eq], ["Location", r.p], ["Work", r.w], ["Company stage", r.st],
    ["Team size", d.size], ["Experience", r.y], ["Type", d.type], ["Industry", r.il || r.ind],
  ];
  const similar = (
    fam.length
      ? [...fam].sort((a, b) => Number(a.ind !== r.ind) - Number(b.ind !== r.ind) || (b.ss || 0) - (a.ss || 0))
      : team.filter((x) => x.id !== r.id)
  ).slice(0, 3);
  const web = d.web || "";
  const boardTeam = "/roles?team=" + r.g.replace(/ /g, "+").replace(/&/g, "%26");
  return {
    id: r.id,
    title: r.t,
    company: name,
    initial: name.charAt(0).toUpperCase(),
    logo_attr: r.l ? { "data-logo": r.l } : {},
    badges: [rolePay(r), r.p || r.w, r.p ? r.w : "", r.st].filter(Boolean).map((x, i) => (
      <span className="hs-badge" key={i}>
        {x}
      </span>
    )),
    apply: `/candidates?role=${encodeURIComponent(r.id)}#profile`,
    about: <AboutBlocks blocks={d.about ?? []} />,
    req_block: d.req?.length ? (
      <>
        <h2>What you need</h2>
        <ul>
          {d.req.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </>
    ) : null,
    ben_block: d.ben?.length ? (
      <>
        <h2>What you get</h2>
        <ul>
          {d.ben.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </>
    ) : null,
    pay_chart: payChart,
    loop,
    kv: facts
      .filter(([, v]) => v)
      .map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      )),
    web_link: /^https?:\/\//.test(web) ? (
      <a className="hs-link hs-link--arrow" href={web} rel="noopener noreferrer" target="_blank">
        {name} website
        <Icon name="external" size="sm" />
      </a>
    ) : null,
    similar: similar.map((x) => <RoleItem key={x.id} r={x} />),
    team_label: r.g,
    team: r.g.toLowerCase(),
    board_team: boardTeam,
    description: (() => {
      const first = (d.about ?? []).find((b) => b.p)?.p ?? "";
      const desc = first.length > 150 ? first.slice(0, 150).replace(/\s+\S*$/, "") + "…" : first;
      return desc || `${r.t} at ${name}. Apply through Hero Scouter.`;
    })(),
  };
}

/** schema.org JobPosting, so the role can appear in Google's job search. Facts only from the role data. */
export function jobPosting(r: Role) {
  const d = DETAILS[r.id] ?? {};
  const band = r.su === "/year" && r.s?.startsWith("$") ? pay(r) : null;
  const text = visible(d.about ?? [])
    .map((b) => (b.p ? `<p>${esc(b.p)}</p>` : b.h ? `<h3>${esc(b.h)}</h3>` : b.ul ? `<ul>${b.ul.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""))
    .join("");
  const req = d.req?.length ? `<h3>What you need</h3><ul>${d.req.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const ben = d.ben?.length ? `<h3>What you get</h3><ul>${d.ben.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const places = (r.p || "").split(" / ").filter(Boolean);
  const remote = r.w === "Remote";
  const posting: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: r.t,
    description: text + req + ben || `${r.t} at ${tidy(r.c)}.`,
    identifier: { "@type": "PropertyValue", name: SITE.name, value: r.id },
    datePosted: SNAPSHOT_DATE,
    employmentType: /contract/i.test(d.type || "") ? "CONTRACTOR" : /part/i.test(d.type || "") ? "PART_TIME" : "FULL_TIME",
    hiringOrganization: {
      "@type": "Organization",
      name: tidy(r.c),
      ...(/^https?:\/\//.test(d.web || "") ? { sameAs: d.web } : {}),
      ...(r.l ? { logo: r.l } : {}),
    },
    url: `${SITE.url}/roles/${r.id}`,
    directApply: false,
    provider: { "@id": ORG_ID },
  };
  if (places.length && !remote)
    posting.jobLocation = places.map((p) => {
      const [locality, region] = p.split(",").map((s) => s.trim());
      return { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: locality, ...(region ? { addressRegion: region } : {}) } };
    });
  if (remote) {
    posting.jobLocationType = "TELECOMMUTE";
    posting.applicantLocationRequirements = { "@type": "Country", name: places[0] || "United States" };
  }
  if (band)
    posting.baseSalary = {
      "@type": "MonetaryAmount",
      currency: "USD",
      value: { "@type": "QuantitativeValue", minValue: band[0] * 1000, maxValue: band[1] * 1000, unitText: "YEAR" },
    };
  if (r.y) posting.experienceRequirements = r.y;
  return posting;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
