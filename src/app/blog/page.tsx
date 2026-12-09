import Link from "next/link";
import { Closing, Footer, Icon, Navbar, PageChrome, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { getMarket } from "@/lib/market";

const PAGE: PageMeta & { path: string } = {
  path: "/blog",
  title: "Blog | Notes from the searches we run | Hero Scouter",
  description: "Practical thinking on hiring, recruiting and building teams that last, written by the recruiters at Hero Scouter.",
  audience: "company",
  nav: "blog",
  tone: "plain",
};

export const metadata = pageMetadata(PAGE);

export default function UblogPage() {
  const m = getMarket();
  return (
    <>
      {/* 1. Header. Template: Blog, a header on the white page, then the featured post */}
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            Blog
          </span>{" "}
          <SplitHeading as="h1" text={"Notes from the searches we run"} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            On hiring AI engineers, checking skills and what startups pay. Written by the Hero Scouter team.
          </p>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. Featured post. Template: blog index, image (7) beside the text (5) */}
        <section className="hs-section" id="featured">
          <div className="hs-container">
            <div className="hs-grid">
              <Link className="hs-cover hs-col-7" href={m.lead_url} data-reveal="side" aria-label={m.lead_title} suppressHydrationWarning>
                {m.lead_cover}
              </Link>{" "}
              <div className="hs-col-5 hs-stack" data-reveal="side" suppressHydrationWarning>
                <span className="hs-tag">
                  {"Start here · "}
                  {m.lead_cat}
                  {" · "}
                  {m.lead_time}
                </span>{" "}
                <h2 className="hs-h3">
                  <Link className="hs-link" href={m.lead_url}>
                    {m.lead_title}
                  </Link>
                </h2>{" "}
                <p className="hs-body hs-muted">{m.lead_excerpt}</p>{" "}
                <p className="hs-byline">
                  <span className="hs-avatar hs-avatar--sm">{m.lead_initials}</span>
                  <span>
                    <strong>{m.lead_author}</strong>
                    {" · "}
                    {m.lead_date}
                  </span>
                </p>{" "}
                <div className="hs-cluster">
                  <Link className="hs-btn-arrow hs-btn-arrow--inverse" href={m.lead_url}>
                    <span>Read the piece</span>
                    <span className="hs-btn-arrow__disc">
                      <Icon name="arrow" size="sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* 3. Everything else, newest first, with a category filter */}
        <section className="hs-section" id="all">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                All pieces
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                Newest first
              </h2>{" "}
              <div className="hs-filters__row" role="group" aria-label="Category" data-filter-for="#posts" data-reveal="up" suppressHydrationWarning>
                {m.blog_chips}
              </div>
            </div>{" "}
            <div className="hs-grid" id="posts">
              {m.blog_cards}
            </div>
          </div>
        </section>{" "}
        <Closing
          page={PAGE}
          tag="Book a call"
          title="Hiring for one of these roles?"
          text="Tell us the role. We will tell you who is already on our radar."
        />
      </main>
      <Footer />
    </>
  );
}
