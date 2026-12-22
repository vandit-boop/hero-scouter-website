"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { Icon } from "@/components/icons";
import type { DockProfile } from "@/lib/shortlists";
import { Face } from "./face";
import { openMeet, togglePick, usePicks } from "./store";

/*
 * The bar fixed to the bottom of the screen, the way a shop keeps the product and "Buy now" in reach.
 * Ours keeps the candidate (or the founder's picks) on the left and the one action on the right:
 *   on the list, nothing picked   → the pool, "Meet them"
 *   on the list, some picked      → the picks, "Meet these 2"
 *   on a profile                  → that candidate and their score, a shortlist toggle, "Meet #2041"
 */
export function Dock({ slug, roleShortPlural, cityShort, profiles }: { slug: string; roleShortPlural: string; cityShort: string; profiles: DockProfile[] }) {
  const picks = usePicks(slug);
  const params = useParams<{ id?: string }>();
  /* This layout stays mounted between the list and a profile, so the site's reveal script (which hides [data-reveal]
     until it has seen them) must be told to look at the new page; without this a profile opened from the list stays blank. */
  useEffect(() => {
    window.__hs?.scan();
  }, [params.id]);
  const current = params.id ? profiles.find((p) => p.id.toLowerCase() === params.id!.toLowerCase()) : undefined;
  const picked = profiles.filter((p) => picks.includes(p.id));

  let faces: DockProfile[];
  let title: string;
  let sub: string;
  let action: string;
  let ids: string[] | undefined;

  if (current) {
    const isPicked = picks.includes(current.id);
    faces = [current];
    title = `#${current.id}`;
    sub = `${current.confidence} confidence`;
    const others = picked.filter((p) => p.id !== current.id).length;
    action = isPicked && others ? `Meet all ${others + 1}` : `Meet #${current.id}`;
    ids = isPicked && others ? picked.map((p) => p.id) : [current.id];
  } else if (picked.length) {
    faces = picked.slice(0, 2);
    title = `${picked.length} shortlisted`;
    sub = picked.map((p) => `#${p.id}`).join(", ");
    action = picked.length === 1 ? `Meet #${picked[0].id}` : `Meet all ${picked.length}`;
    ids = picked.map((p) => p.id);
  } else {
    faces = profiles.slice(0, 2);
    title = `${profiles.length} ${roleShortPlural}${cityShort ? ` in ${cityShort}` : ""}`;
    sub = "Tap + to shortlist";
    action = "Meet them";
    ids = undefined;
  }

  return (
    <aside className={"sl-dock" + (current ? " sl-dock--profile" : "")} aria-label="Your shortlist">
      <div className="sl-dock__bar">
        <div className="sl-dock__faces" aria-hidden="true">
          {faces.map((p) => (
            <Face n={profiles.indexOf(p)} size="sm" key={p.id} />
          ))}
        </div>
        {/* key: the text block re-runs its small bump whenever what it says changes */}
        <div className="sl-dock__text" key={title} aria-live="polite">
          <strong>{title}</strong>
          <span>{sub}</span>
        </div>
        {current && (
          <button
            className="sl-dock__pick"
            type="button"
            aria-pressed={picks.includes(current.id)}
            aria-label={picks.includes(current.id) ? `Remove #${current.id} from your shortlist` : `Add #${current.id} to your shortlist`}
            onClick={() => togglePick(slug, current.id)}
          >
            <Icon name="plus" size="sm" />
            <Icon name="check" size="sm" />
          </button>
        )}
        {/* the site's arrow button */}
        <button className="hs-btn-arrow sl-dock__cta" type="button" onClick={() => openMeet(ids)}>
          <span>{action}</span>
          <span className="hs-btn-arrow__disc">
            <Icon name="arrow" size="sm" />
          </span>
        </button>
      </div>
    </aside>
  );
}
