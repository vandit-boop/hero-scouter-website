import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Closing, Footer, Navbar, PageChrome, SplitHeading } from "@/components/ui";
import type { PageMeta } from "@/lib/site";
import { breadcrumbs, jsonLd, pageMetadata } from "@/lib/seo";
import { POSTS, isoDate, postBySlug } from "@/lib/posts";
import { blogPosting, postContext } from "@/lib/post-page";

/** Only the pages written at build time exist; anything else is a 404. */
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

function pageFor(slug: string) {
  const post = postBySlug(slug);
  if (!post) notFound();
  const m = postContext(post);
  const PAGE: PageMeta & { path: string } = {
    path: `/blog/${post.slug}`,
    audience: m.company ? "company" : "talent",
    nav: "blog",
    tone: "plain",
    title: `${post.title} | Hero Scouter`,
    description: post.excerpt,
  };
  return { post, m, PAGE };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post, PAGE } = pageFor((await params).slug);
  const date = isoDate(post.date);
  return pageMetadata(PAGE, {
    openGraph: {
      type: "article",
      siteName: "Hero Scouter",
      url: PAGE.path,
      title: PAGE.title,
      description: PAGE.description,
      images: [{ url: postContext(post).cover, alt: "" }],
      authors: [post.author],
      ...(date ? { publishedTime: date } : {}),
    },
  });
}

export default async function PostPage({ params }: Props) {
  const { post, m, PAGE } = pageFor((await params).slug);
  return (
    <>
      {/* 1. Post header. Template: breadcrumb, tag, h1, author and date */}
      <header className="hs-hero hs-hero--plain" id="top">
        <Navbar page={PAGE} />{" "}
        <div className="hs-hero__center">
          <nav className="hs-breadcrumb" aria-label="Breadcrumb" data-reveal="up" suppressHydrationWarning>
            <ol>
              <li>
                <Link className="hs-link" href="/blog">
                  Blog
                </Link>
              </li>
              <li aria-current="page">{m.cat}</li>
            </ol>
          </nav>{" "}
          <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
            {m.cat}
            {" · "}
            {m.time}
          </span>{" "}
          <SplitHeading as="h1" text={`${m.title}`} className="hs-h1" />{" "}
          <p className="hs-body-lg hs-muted" data-reveal="up" suppressHydrationWarning>
            {m.excerpt}
          </p>{" "}
          <p className="hs-byline" data-reveal="up" suppressHydrationWarning>
            <span className="hs-avatar hs-avatar--sm">{m.initials}</span>
            <span>
              <strong>{m.author}</strong>
              {" · "}
              {m.date}
            </span>
          </p>
        </div>
      </header>
      <PageChrome page={PAGE} />
      <main id="main">
        {/* 2. Cover, then the article beside its contents list */}
        <section className="hs-section">
          <div className="hs-container">
            <figure className="hs-cover" data-reveal="scale" suppressHydrationWarning>
              <Image src={m.cover} alt="" width={1200} height={675} sizes="(max-width: 1280px) 100vw, 1280px" preload fetchPriority="high" loading="eager" />
            </figure>{" "}
            <div className="hs-aside">
              <article className="hs-prose hs-prose--lg" data-toc-source="" dangerouslySetInnerHTML={{ __html: m.html }} />{" "}
              <aside className="hs-aside__sticky">
                <nav className="hs-stack" aria-label="In this piece">
                  <span className="hs-label hs-muted">In this piece</span>{" "}
                  <ol className="hs-toc" data-toc="">
                    {m.toc}
                  </ol>
                </nav>{" "}
                {m.aside_card}
              </aside>
            </div>
          </div>
        </section>
        {/* 3. Related posts */}
        <section className="hs-section" id="more">
          <div className="hs-container">
            <div className="hs-section-head">
              <span className="hs-tag" data-reveal="up" suppressHydrationWarning>
                Keep reading
              </span>{" "}
              <h2 className="hs-h2" data-reveal="up" suppressHydrationWarning>
                More from our notes
              </h2>
            </div>{" "}
            <div className="hs-grid" data-stagger="">
              {m.related}
            </div>
          </div>
        </section>{" "}
        <Closing page={PAGE} tag={<>{m.end_tag}</>} title={<>{m.end_title}</>} text={<>{m.end_text}</>} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogPosting(post)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbs([["Blog", "/blog"], [post.title, PAGE.path]])) }} />
    </>
  );
}
