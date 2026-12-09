import Link from "next/link";
import { Footer, Icon, Navbar, PageChrome, SITE, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const PAGE: PageMeta & { path: string } = {
  path: "/privacy",
  title: "Privacy | Hero Scouter",
  description: "What Hero Scouter collects when you use this site, why, who sees it and how to have it removed.",
  audience: "company",
  tone: "plain",
  noindex: "yes",
};

export const metadata = pageMetadata(PAGE);

export default function UprivacyPage() {
  return (
    <>
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            Legal
          </span>{" "}
          <SplitHeading as="h1" text={"Privacy"} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            What we collect when you use this site, why we collect it, who sees it and how to have it removed. Written to be read.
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
                  This page describes what the site does today. The legal entity, its address, the retention periods and the governing law
                  must be confirmed before launch. It is hidden from search engines until then.
                </span>
              </div>
            </div>{" "}
            <div className="hs-aside">
              <article className="hs-prose" data-toc-source="">
                <h2 id="s-1">The short version</h2>{" "}
                <p>
                  We collect what you type into our forms, and nothing else that identifies you. We use it to run a search, to present a
                  candidate or to bring a recruiter into the network. We do not sell it and we do not use it for advertising.
                </p>{" "}
                <h2 id="s-2">What we collect, and from whom</h2> <h3>If you are hiring</h3>{" "}
                <p>
                  The booking form asks for your name, your company, your work email and the roles you are hiring for. On the call we take a
                  fuller brief: the role, the team, the compensation and what a great hire looks like to you.
                </p>{" "}
                <h3>If you are a candidate</h3>{" "}
                <p>
                  The profile form asks for your name, email, LinkedIn profile, what you do today, what you are looking for and the
                  compensation you expect. If you came from a role page, the form also carries the name of that role. In conversation a
                  recruiter may ask for more, such as a CV.
                </p>{" "}
                <h3>If you are a recruiter</h3>{" "}
                <p>
                  The application form asks for your name, email, LinkedIn profile, years of experience, the roles you source best and the
                  time you can give.
                </p>{" "}
                <h2 id="s-3">What the site itself stores</h2>{" "}
                <p>
                  This site sets no advertising or analytics cookies. It keeps one note in your browser for the length of your visit,
                  recording that you have already seen the booking window, so it does not appear twice. That note never leaves your device and
                  is deleted when you close the tab.
                </p>{" "}
                <p>
                  Company logos and article images are loaded from other servers. When your browser fetches one, that server sees your IP
                  address, as any web server does.
                </p>{" "}
                <h2 id="s-4">Why we use it</h2>{" "}
                <ul>
                  <li>To reply to you and arrange a call.</li>
                  <li>To run a search for a company that has briefed us.</li>
                  <li>To present a candidate to a hiring team, after a recruiter has spoken to that candidate.</li>
                  <li>To allocate roles to recruiters in the network and pay commission.</li>
                </ul>{" "}
                <h2 id="s-5">Who sees it</h2>{" "}
                <p>
                  Our own team and the recruiters in our network who work on the search. A hiring company sees a candidate's details only
                  when that candidate is being presented for its role.
                </p>{" "}
                <p>
                  Two services handle data for us: our own application server, which stores what the forms send, and Calendly, which runs
                  the calendar you reach after you send a form. Calendly has its own privacy notice.
                </p>{" "}
                <h2 id="s-6">How long we keep it</h2>{" "}
                <p>
                  For as long as a search, an application or a working relationship is active, and afterwards only as long as we need it for
                  the purposes above or to meet a legal duty. Ask us and we will tell you what we hold.
                </p>{" "}
                <h2 id="s-7">Your choices</h2>{" "}
                <p>
                  {"You can ask to see what we hold about you, to have it corrected or to have it deleted. Write to "}
                  <a href={`mailto:${SITE.mail}`}>{SITE.mail}</a>
                  {" from the address you used with us and we will act on it."}
                </p>{" "}
                <h2 id="s-8">Changes to this page</h2>{" "}
                <p>If we change how we handle personal information, we will change this page and the date below.</p>{" "}
                <p>Last updated: 6 December 2026.</p>
              </article>{" "}
              <aside className="hs-aside__sticky">
                <nav className="hs-stack" aria-label="On this page">
                  <span className="hs-label hs-muted">On this page</span>{" "}
                  <ol className="hs-toc" data-toc="">
                    <li>
                      <a href="#s-1">The short version</a>
                    </li>
                    <li>
                      <a href="#s-2">What we collect</a>
                    </li>
                    <li>
                      <a href="#s-3">What the site stores</a>
                    </li>
                    <li>
                      <a href="#s-4">Why we use it</a>
                    </li>
                    <li>
                      <a href="#s-5">Who sees it</a>
                    </li>
                    <li>
                      <a href="#s-6">How long we keep it</a>
                    </li>
                    <li>
                      <a href="#s-7">Your choices</a>
                    </li>
                    <li>
                      <a href="#s-8">Changes</a>
                    </li>
                  </ol>
                </nav>{" "}
                <div className="hs-card">
                  <span className="hs-tag">A question about your data?</span>{" "}
                  <a className="hs-link hs-link--inline" href={`mailto:${SITE.mail}`}>
                    {SITE.mail}
                  </a>{" "}
                  <Link className="hs-link hs-link--arrow" href="/terms">
                    Terms of use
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
