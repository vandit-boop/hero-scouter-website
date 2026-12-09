import Link from "next/link";
import { Footer, Icon, Navbar, PageChrome, SITE, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const PAGE: PageMeta & { path: string } = {
  path: "/terms",
  title: "Terms of use | Hero Scouter",
  description:
    "The terms for using the Hero Scouter website: what the site is, what the listings and figures mean, and what is agreed separately.",
  audience: "company",
  tone: "plain",
  noindex: "yes",
};

export const metadata = pageMetadata(PAGE);

export default function UtermsPage() {
  return (
    <>
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            Legal
          </span>{" "}
          <SplitHeading as="h1" text={"Terms of use"} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            The terms for using this website. The terms of a search, a placement or a place in the recruiter network are agreed separately,
            in writing.
          </p>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        <section className="hs-section">
          <div className="hs-container">
            <div className="hs-alert hs-alert--warning" role="note">
              <Icon name="shield" />{" "}
              <div className="hs-alert__body">
                <strong>Draft, not yet reviewed by a lawyer</strong>
                <span>
                  The legal entity, the liability wording and the governing law must be confirmed before launch. This page is hidden from
                  search engines until then.
                </span>
              </div>
            </div>{" "}
            <div className="hs-aside">
              <article className="hs-prose" data-toc-source="">
                <h2 id="s-1">What this site is</h2>{" "}
                <p>
                  This is the website of Hero Scouter, a recruiting firm for funded startups. It describes our service, lists roles we are
                  filling for our clients, and lets companies, candidates and recruiters get in touch.
                </p>{" "}
                <h2 id="s-2">Using the site</h2>{" "}
                <p>
                  You may read the site, share links to it and send us the forms. Please do not copy the role listings in bulk, send forms
                  on someone else's behalf without their knowledge, or try to interfere with how the site works.
                </p>{" "}
                <h2 id="s-3">Role listings</h2>{" "}
                <p>
                  Roles are listed on behalf of the companies that are hiring. The details, including pay, location and interview steps, are
                  as those companies have described them to us. They can change, and a role can be filled or withdrawn at any time. Applying
                  through us does not guarantee an interview or an offer.
                </p>{" "}
                <h2 id="s-4">Figures and charts</h2>{" "}
                <p>
                  Charts labelled as our own are drawn from the roles we are filling on the date shown. They describe our searches, not the
                  whole market. Figures from other sources are cited where they appear, with their dates, and are those sources' own.
                </p>{" "}
                <p>The calculator on the pricing page illustrates when a fee falls due. It is not a quote.</p>{" "}
                <h2 id="s-5">What is agreed separately</h2>{" "}
                <ul>
                  <li>
                    <strong>For companies:</strong>
                    {
                      " the fee and the terms of a search are agreed on the first call and confirmed in writing before any work starts. The fee is a flat 20%, as confirmed in writing for each search."
                    }
                  </li>
                  <li>
                    <strong>For candidates:</strong>
                    {" there is no charge to you at any point."}
                  </li>
                  <li>
                    <strong>For recruiters:</strong>
                    {" commission terms are set out when you join the network."}
                  </li>
                </ul>{" "}
                <p>If anything on this site differs from a written agreement with us, the written agreement applies.</p>{" "}
                <h2 id="s-6">Our content</h2>{" "}
                <p>
                  The text, illustrations and articles on this site are ours. Company names and logos belong to their owners and appear
                  because those companies are hiring through us. You are welcome to quote our articles with a link back.
                </p>{" "}
                <h2 id="s-7">Links to other sites</h2>{" "}
                <p>We link to sources and to companies' own websites. We are not responsible for what is on them.</p>{" "}
                <h2 id="s-8">Contact</h2>{" "}
                <p>
                  {"Write to "}
                  <a href={`mailto:${SITE.mail}`}>{SITE.mail}</a>.
                </p>{" "}
                <p>Last updated: 6 December 2026.</p>
              </article>{" "}
              <aside className="hs-aside__sticky">
                <nav className="hs-stack" aria-label="On this page">
                  <span className="hs-label hs-muted">On this page</span>{" "}
                  <ol className="hs-toc" data-toc="">
                    <li>
                      <a href="#s-1">What this site is</a>
                    </li>
                    <li>
                      <a href="#s-2">Using the site</a>
                    </li>
                    <li>
                      <a href="#s-3">Role listings</a>
                    </li>
                    <li>
                      <a href="#s-4">Figures and charts</a>
                    </li>
                    <li>
                      <a href="#s-5">What is agreed separately</a>
                    </li>
                    <li>
                      <a href="#s-6">Our content</a>
                    </li>
                    <li>
                      <a href="#s-7">Links to other sites</a>
                    </li>
                    <li>
                      <a href="#s-8">Contact</a>
                    </li>
                  </ol>
                </nav>{" "}
                <div className="hs-card">
                  <span className="hs-tag">Looking for the fee terms?</span>{" "}
                  <Link className="hs-link hs-link--arrow" href="/pricing">
                    How the fee works
                    <Icon name="arrow" size="sm" />
                  </Link>{" "}
                  <Link className="hs-link hs-link--arrow" href="/privacy">
                    Privacy
                    <Icon name="arrow" size="sm" />
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
