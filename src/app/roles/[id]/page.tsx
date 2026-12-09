import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Closing, Footer, Icon, Navbar, PageChrome, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { breadcrumbs, jsonLd, pageMetadata } from "@/lib/seo";
import { ROLES, roleById, tidy } from "@/lib/roles";
import { jobPosting, roleContext } from "@/lib/role-page";

/** Only the pages written at build time exist; anything else is a 404. */
export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return ROLES.map((r) => ({ id: r.id }));
}

function pageFor(id: string) {
  const r = roleById(id);
  if (!r) notFound();
  const m = roleContext(r);
  const PAGE: PageMeta & { path: string } = {
    path: `/roles/${r.id}`,
    audience: "talent",
    nav: "roles",
    tone: "plain",
    title: `${r.t} at ${tidy(r.c)} | Hero Scouter`,
    description: m.description,
  };
  return { r, m, PAGE };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { PAGE } = pageFor((await params).id);
  return pageMetadata(PAGE);
}

export default async function RolePage({ params }: Props) {
  const { r, m, PAGE } = pageFor((await params).id);
  return (
    <>
      {/* 1. Header. Template: blog post, a centred header on the white page: breadcrumb, company, role, the facts people look for first */}
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <nav className="hs-breadcrumb" aria-label="Breadcrumb" data-reveal="up" suppressHydrationWarning>
            <ol>
              <li>
                <Link className="hs-link" href="/roles">
                  On our radar
                </Link>
              </li>
              <li>
                <Link className="hs-link" href={m.board_team}>
                  {m.team_label}
                </Link>
              </li>
              <li aria-current="page">{m.id}</li>
            </ol>
          </nav>{" "}
          <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
            <span className="hs-avatar hs-avatar--logo" {...m.logo_attr}>
              {m.initial}
            </span>
            <span>{m.company}</span>
          </p>{" "}
          <SplitHeading as="h1" text={`${m.title}`} className="hs-h1" />{" "}
          <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
            {m.badges}
          </div>{" "}
          <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
            <Link className="hs-btn-arrow hs-btn-arrow--inverse" href={m.apply}>
              <span>Apply for this role</span>
              <span className="hs-btn-arrow__disc">
                <Icon name="arrow" size="sm" />
              </span>
            </Link>{" "}
            <a className="hs-btn hs-btn--ghost hs-btn--lg" href="#about">
              Read the brief
            </a>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. The brief beside the facts. Long text in the prose measure; the apply card stays in view */}
        <section className="hs-section" id="about">
          <div className="hs-container">
            <div className="hs-aside">
              <article className="hs-prose">
                <h2>About the role</h2> {m.about} {m.req_block} {m.ben_block} {m.loop} {m.pay_chart}
              </article>{" "}
              <aside className="hs-aside__sticky">
                <div className="hs-card hs-card--inverse">
                  <span className="hs-tag">Apply through Hero Scouter</span>{" "}
                  <p className="hs-body-sm hs-muted">
                    Your profile reaches the hiring team with context from a recruiter. We reply within 48 hours.
                  </p>{" "}
                  <dl className="hs-kv">{m.kv}</dl>{" "}
                  <Link className="hs-btn hs-btn--lg hs-btn--block" href={m.apply}>
                    Apply for this role
                  </Link>{" "}
                  {m.web_link}
                </div>
              </aside>
            </div>
          </div>
        </section>
        {/* 3. Neighbouring searches */}
        <section className="hs-section" id="similar">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Also on our radar
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Similar roles
              </h2>
            </div>{" "}
            <ul className="hs-roles" data-reveal="rise" suppressHydrationWarning>
              {m.similar}
            </ul>{" "}
            <div className="hs-cluster" data-reveal="up" suppressHydrationWarning>
              <Link className="hs-btn hs-btn--inverse hs-btn--lg" href={m.board_team}>
                {"All "}
                {m.team}
                {" roles"}
              </Link>
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="Not quite this one?"
          title="Send your profile once. We match it to every search we run."
          text="It takes three minutes, and a recruiter replies within 48 hours."
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(jobPosting(r)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([["On our radar", "/roles"], [r.g, m.board_team], [r.t, PAGE.path]])) }}
      />
    </>
  );
}
