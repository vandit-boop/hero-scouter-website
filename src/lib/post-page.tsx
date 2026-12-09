import "server-only";
import Link from "next/link";
import { PostCard } from "@/components/data";
import { POSTS, coverUrl, initials, isoDate, postBody, type Post } from "./posts";
import { ROLES } from "./roles";
import { SITE } from "./site";
import { ORG_ID } from "./seo";

export function postContext(post: Post) {
  const { html, heads } = postBody(post);
  const company = post.category !== "Careers";
  const i = POSTS.indexOf(post);
  const others = POSTS.filter((p) => p !== post);
  const related = [...others]
    .sort((a, b) => Number(a.category !== post.category) - Number(b.category !== post.category) || Math.abs(POSTS.indexOf(a) - i) - Math.abs(POSTS.indexOf(b) - i))
    .slice(0, 3);
  return {
    company,
    title: post.title,
    excerpt: post.excerpt,
    cat: post.category,
    time: post.readTime,
    author: post.author,
    initials: initials(post.author),
    date: post.date,
    cover: coverUrl(post),
    html,
    toc: heads.map((h, n) => (
      <li key={n}>
        <a href={`#s-${n + 1}`}>{h}</a>
      </li>
    )),
    aside_card: company ? (
      <div className="hs-card hs-card--inverse">
        <span className="hs-tag">Hiring for this?</span>
        <h2 className="hs-h5">Meet who is already on our radar</h2>
        <p className="hs-body-sm hs-muted">One call with a recruiter. One flat 20% fee for every role.</p>
        <button className="hs-btn hs-btn--block" type="button" data-open="book">
          Book a call
        </button>
      </div>
    ) : (
      <div className="hs-card hs-card--inverse">
        <span className="hs-tag">Looking for a role?</span>
        <h2 className="hs-h5">A recruiter in your corner</h2>
        <p className="hs-body-sm hs-muted">{ROLES.length} searches at funded startups. Send your profile once and hear back within 48 hours.</p>
        <Link className="hs-btn hs-btn--block" href="/candidates#profile">
          Submit your profile
        </Link>
      </div>
    ),
    related: related.map((p, n) => <PostCard key={p.slug} post={p} i={n} />),
    end_tag: company ? "Book a call" : "For candidates",
    end_title: company ? "Tell us the role. We will tell you who is already on our radar." : "Roles that fit, from people who know the hiring manager",
    end_text: company ? "One call with a recruiter. You leave with a plan for the search." : "Send your profile once. A recruiter replies within 48 hours.",
  };
}

export function blogPosting(post: Post) {
  const date = isoDate(post.date);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: coverUrl(post),
    ...(date ? { datePublished: date, dateModified: date } : {}),
    author: { "@type": "Person", name: post.author },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    articleSection: post.category,
  };
}
