import Link from "next/link";
import { Footer, Icon, Navbar, PHOTOS, PageChrome, Photo, SplitHeading, css } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const PAGE: PageMeta & { path: string } = {
  path: "/404",
  title: "Page not found | Hero Scouter",
  description: "This page is not on our radar. See the searches we are running, how Hero Scouter works, or book a call.",
  audience: "company",
  tone: "sky",
  photo: "sky",
  noindex: "yes",
};

export const metadata = pageMetadata(PAGE);

export default function U404Page() {
  return (
    <>
      {/* The whole page is one hero: a radar with nothing on it */}
      <header className="hs-hero hs-hero--photo hs-hero--full hs-on-inverse" id="top">
        <Photo src={PHOTOS.sky} alt="" sizes="100vw" priority /> <Navbar page={PAGE} />{" "}
        <div className="hs-hero__split">
          <div className="hs-hero__copy">
            <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
              Error 404
            </span>{" "}
            <SplitHeading as="h1" text={"This page is not on our radar"} className="hs-h1" />{" "}
            <p className="hs-body-lg" data-reveal="up" suppressHydrationWarning>
              The link is old, or the role has been filled. These are the pages people are usually looking for.
            </p>{" "}
            <div className="hs-cluster" data-reveal="scale" suppressHydrationWarning>
              <Link className="hs-btn-arrow" href="/">
                <span>Back to the home page</span>
                <span className="hs-btn-arrow__disc">
                  <Icon name="arrow" size="sm" />
                </span>
              </Link>{" "}
              <Link className="hs-btn hs-btn--secondary hs-btn--lg" href="/roles">
                On our radar
              </Link>
            </div>{" "}
            <ul className="hs-check-list" data-reveal="up" suppressHydrationWarning>
              <li>
                <Icon name="arrow" size="sm" />
                <Link className="hs-link" href="/how-it-works">
                  How it works, for companies
                </Link>
              </li>
              <li>
                <Icon name="arrow" size="sm" />
                <Link className="hs-link" href="/pricing">
                  Pricing: one flat 20% fee
                </Link>
              </li>
              <li>
                <Icon name="arrow" size="sm" />
                <Link className="hs-link" href="/candidates">
                  For candidates
                </Link>
              </li>
              <li>
                <Icon name="arrow" size="sm" />
                <Link className="hs-link" href="/blog">
                  The blog
                </Link>
              </li>
            </ul>
          </div>{" "}
          <div className="hs-hero__art">
            <div
              className="hs-illus hs-illus--static"
              role="img"
              aria-label="Illustration: an empty radar with one faint signal"
              data-reveal="illus" suppressHydrationWarning>
              <div className="hs-orbit">
                <span className="hs-orbit__ring" style={css({ "--i": "0" })} />
                <span className="hs-orbit__ring" style={css({ "--i": "1" })} />
                <span className="hs-orbit__ring" style={css({ "--i": "2" })} /> <span className="hs-orbit__sweep" />{" "}
                <div className="hs-orbit__center" style={css({ "--i": "3" })}>
                  <img loading="lazy" decoding="async" src="/brand/heroscouter-symbol-ink.svg" alt="" />
                </div>{" "}
                <span className="hs-orbit__blip" style={css({ "--n": "-40" })} />
              </div>
            </div>
          </div>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        <p className="hs-sr-only">Page not found.</p>
      </main>
      <Footer />
    </>
  );
}
