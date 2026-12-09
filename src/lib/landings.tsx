import "server-only";
import { Faq } from "@/components/blocks";
import { OrbitPills, PostCard, RoleRows, chartPay } from "@/components/data";
import { ASOF, EARLY, FAMILY, ROLES, count, money, mostCommon, pay } from "./roles";
import { postBySlug } from "./posts";

/** The six "Hire for" pages: three by sector (industry), two by team, one more sector. Copy is the owner's. */
type Landing = {
  slug: string;
  ind?: string;
  grp?: string;
  label: string;
  board: string;
  h1: string;
  sub: string;
  why_title: string;
  why_lead: string;
  why: [string, string][];
  tags: string[];
  posts: string[];
  faq: [string, string];
  cta: string;
};

export const LANDINGS: Landing[] = [
  {
    slug: "ai", ind: "AI", label: "AI", board: "/roles?industry=AI",
    h1: "Your next AI hire is already on our radar",
    sub: "Hero Scouter is the AI-native recruiting firm for AI startups. We scout engineers, researchers and go-to-market talent all year, so your shortlist starts with people we know.",
    why_title: "One title, five different jobs",
    why_lead: "AI hiring fails most often at the brief, before a single candidate is contacted.",
    why: [
      ["“AI engineer” is not one role", "Research, applied AI, ML platform and forward deployed work share a title and little else. We pin down which one you need on the first call, because the wrong brief attracts strong people for the wrong job."],
      ["The best ones are not applying", "They are usually holding a critical system or account together where they are. We reach them through conversation over months, not through a job post."],
      ["Offers are won on more than salary", "{band} Our recruiters learn what each person would actually move for before you make an offer."],
    ],
    tags: ["Founding engineer", "Research engineer", "Forward deployed", "Applied AI", "ML engineer", "Founding go-to-market"],
    posts: ["how-to-hire-a-forward-deployed-engineer", "applied-ai-engineer-vs-machine-learning-engineer", "ai-engineer-salary-2026"],
    faq: ["Which AI roles do you fill?", "Right now we are filling founding and senior engineering, research, forward deployed, design and go-to-market roles for AI startups, most of them at seed and Series A."],
    cta: "Tell us the AI role. Meet who is already on our radar.",
  },
  {
    slug: "fintech", ind: "Fintech", label: "fintech", board: "/roles?industry=Fintech",
    h1: "Fintech hires who already know the terrain",
    sub: "Fintech roles need people who ship fast where mistakes cost money. We scout them all year and bring you a shortlist built for your role.",
    why_title: "Fast and careful is a rare mix",
    why_lead: "Fintech needs the speed of a startup and the care of a bank, in the same person.",
    why: [
      ["Mistakes cost money", "A bug in a ledger or a payment flow is not a bad release, it is a loss. We look for engineers who have shipped quickly where correctness was not optional."],
      ["Domain history shortens the ramp", "People who have worked with payments, ledgers or compliance start faster. We scout for that history and ask about it in conversation, not from keywords."],
      ["Early hires own a whole surface", "{early}% of our live fintech searches are at pre-seed, seed or Series A. At that size one hire owns a product area, so the bar is judgement as much as skill."],
    ],
    tags: ["Founding engineer", "Back-end engineer", "Forward deployed", "AI/ML engineer", "Account executive", "Strategy and operations"],
    posts: ["how-to-verify-candidate-skills", "fake-job-candidates", "why-the-best-us-uk-tech-teams-stopped-using-resume-filters"],
    faq: ["Which fintech roles do you fill?", "Founding and back-end engineers, forward deployed and AI/ML engineers, account executives, partnerships, demand generation and operations. Most current searches are at pre-seed to Series A."],
    cta: "Tell us the fintech role. Meet who is already on our radar.",
  },
  {
    slug: "healthcare", ind: "Healthcare", label: "healthcare", board: "/roles?industry=Healthcare",
    h1: "Healthcare hires who understand the stakes",
    sub: "Healthcare startups need builders and operators who take clinical work seriously. We scout them all year and bring you a shortlist built for your role.",
    why_title: "Trust is part of the job description",
    why_lead: "In healthcare the person you hire will touch clinical work, patient data or both.",
    why: [
      ["Care about the work is not on a CV", "We find out in conversation whether a person takes safety and privacy seriously, and why they want to work in healthcare at all."],
      ["Two worlds in one person", "Forward deployed and clinical deployment roles need someone who can build and can also sit with clinicians and operators. The overlap is small."],
      ["Early teams need range", "{early}% of our live healthcare searches are at pre-seed, seed or Series A, where one hire covers what a larger company splits across three."],
    ],
    tags: ["Technical staff", "Full-stack engineer", "Forward deployed", "Clinical deployment", "Account executive", "Patient operations"],
    posts: ["how-to-verify-candidate-skills", "why-the-best-us-uk-tech-teams-stopped-using-resume-filters", "fake-job-candidates"],
    faq: ["Which healthcare roles do you fill?", "Engineers, forward deployed and clinical deployment roles, sales and account executives, and operations leaders for healthcare startups from pre-seed to Series A."],
    cta: "Tell us the healthcare role. Meet who is already on our radar.",
  },
  {
    slug: "consumer-tech", ind: "Consumer tech", label: "consumer tech", board: "/roles?industry=Consumer+tech",
    h1: "Consumer tech talent, scouted before you ask",
    sub: "Consumer products are won by small, sharp teams. We scout engineers, researchers and operators all year, so your next hire is someone we already know.",
    why_title: "Small teams ship the whole product",
    why_lead: "A consumer product is judged in seconds by people who owe you nothing.",
    why: [
      ["Taste does not show on a CV", "We ask people what they shipped, what they cut and why. The answers tell you more than a list of employers."],
      ["Every hire is a large share of the team", "On a small team one person changes the pace of everyone. We screen for how someone works, not only for what they know."],
      ["Good people have options", "{band} We tell you where your offer sits against the searches we are running before you make it."],
    ],
    tags: ["Technical staff", "Research scientist", "Software engineer", "Applied AI", "Account executive", "Customer success"],
    posts: ["how-to-verify-candidate-skills", "how-to-interview-an-ai-engineer", "why-the-best-us-uk-tech-teams-stopped-using-resume-filters"],
    faq: ["Which consumer tech roles do you fill?", "Software and research engineers, account executives and account managers, customer success and growth roles, from seed to Series B."],
    cta: "Tell us the role. Meet who is already on our radar.",
  },
  {
    slug: "engineering", grp: "Engineering", label: "engineering", board: "/roles?team=Engineering",
    h1: "Engineers we already know, shortlisted for your stack",
    sub: "The best engineers are rarely applying. We scout founding, full-stack, back-end and AI engineers all year and bring you the few who fit your role.",
    why_title: "The best engineers are rarely applying",
    why_lead: "A job post reaches the people who are looking. Most of the people you want are not.",
    why: [
      ["Most strong engineers are listening, not looking", "In Stack Overflow's 2023 survey of developers, 79% were at least considering new opportunities if not actively looking. They respond to a conversation, not to a listing."],
      ["Titles hide the work", "Full-stack at a seed startup and full-stack at a public company are different jobs. We ask what someone actually built and owned."],
      ["Founding hires set the codebase", "Your first engineers choose the architecture and the habits everyone after them inherits. We screen for judgement, not only for speed."],
    ],
    tags: ["Founding engineer", "Full-stack", "Back-end", "Front-end", "Forward deployed", "Applied AI", "ML engineer", "Head of engineering"],
    posts: ["how-to-interview-an-ai-engineer", "why-the-best-us-uk-tech-teams-stopped-using-resume-filters", "how-to-verify-candidate-skills"],
    faq: ["Which engineering roles do you fill?", "Founding, full-stack, back-end, front-end, infrastructure and forward deployed engineers, plus applied AI, machine learning and research roles, mostly for seed and Series A startups."],
    cta: "Tell us the engineering role. Meet who is already on our radar.",
  },
  {
    slug: "go-to-market", grp: "Go-to-market", label: "go-to-market", board: "/roles?team=Go-to-market",
    h1: "Go-to-market hires who can win a new market",
    sub: "Your first sales, marketing and success hires set the pace for everyone after them. We scout them all year and bring you a shortlist built for your stage.",
    why_title: "A great record elsewhere proves less than it seems",
    why_lead: "Early go-to-market hires fail for reasons a CV cannot show.",
    why: [
      ["A big-company record is not a founding record", "Selling a known product with a team behind you is a different job from winning a market alone. We ask which one a person has really done."],
      ["Numbers are easy to dress up", "Quota attainment without context says little. Recruiters ask about the deals themselves: who the buyer was, what broke and what they did next."],
      ["The first hire sets the motion", "Your first account executive or marketer decides how the company sells for years. We screen for people who build the playbook, not only run one."],
    ],
    tags: ["Founding AE", "Enterprise AE", "Sales development", "Growth lead", "Demand generation", "Customer success", "Partnerships"],
    posts: ["how-to-verify-candidate-skills", "fake-job-candidates", "why-the-best-us-uk-tech-teams-stopped-using-resume-filters"],
    faq: ["Which go-to-market roles do you fill?", "Founding and enterprise account executives, sales development, partnerships, growth and demand generation, and customer success, from seed to Series C."],
    cta: "Tell us the go-to-market role. Meet who is already on our radar.",
  },
];

export const landingBySlug = (slug: string) => LANDINGS.find((l) => l.slug === slug);

export function hireContext(L: Landing) {
  const mine = ROLES.filter((r) => (L.ind ? r.ind === L.ind : r.g === L.grp));
  const { node, top, priced } = chartPay(mine);
  const lows = mine.map(pay).filter((b): b is [number, number] => !!b).map((b) => b[0]);
  const early = Math.round((mine.filter((r) => EARLY.has(r.st)).length / mine.length) * 100);
  const band = `Base pay on our live ${L.label} searches runs from ${money(Math.min(...lows))} to ${money(top)}.`;
  const fam = mostCommon(count(mine.map((r) => r.k)), 3);
  return {
    label: L.label,
    h1: L.h1,
    sub: L.sub,
    n: mine.length,
    companies: new Set(mine.map((r) => r.c)).size,
    asof: ASOF,
    top_pay: money(top),
    early,
    chart_pay: node,
    pay_note: `From the ${priced} of ${mine.length} live ${L.label} roles that publish a yearly US dollar salary. The lime band has the highest ceiling. Source: Hero Scouter live searches, ${ASOF}.`,
    pills: (
      <OrbitPills
        pills={fam.map(([k, n]) => (
          <>
            {FAMILY[k] ?? k}
            <span className="hs-mini__delta">{n} {n === 1 ? "search" : "searches"}</span>
          </>
        ))}
      />
    ),
    why_title: L.why_title,
    why_lead: L.why_lead,
    why_points: L.why.map(([t, x]) => (
      <li key={t}>
        <div>
          <strong className="hs-h6">{t}</strong>
          <p className="hs-body hs-muted">{x.replace("{band}", band).replace("{early}", String(early))}</p>
        </div>
      </li>
    )),
    roles_title: `${mine.length} ${L.label} searches we are running`,
    tags: L.tags.map((t) => (
      <span className="hs-badge" key={t}>
        {t}
      </span>
    )),
    rows: <RoleRows roles={mine} />,
    board: L.board,
    posts: L.posts.map((s, i) => <PostCard key={s} post={postBySlug(s)!} i={i} />),
    faq_first: (
      <Faq q={L.faq[0]} open>
        {L.faq[1]}
      </Faq>
    ),
    cta_title: L.cta,
    description: `${L.sub} ${mine.length} live ${L.label} searches right now. One flat 20% fee for every role.`,
  };
}
