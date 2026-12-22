"use client";

import { Icon } from "@/components/icons";
import { togglePick, usePicks } from "./store";

/** Adds a profile to the founder's picks (the dock at the bottom counts them). */
export function PickButton({ slug, id, wide }: { slug: string; id: string; wide?: boolean }) {
  const picked = usePicks(slug).includes(id);
  return (
    <button
      className={"sl-pick" + (wide ? " sl-pick--wide" : "")}
      type="button"
      aria-pressed={picked}
      aria-label={wide ? undefined : picked ? `Remove #${id} from your shortlist` : `Add #${id} to your shortlist`}
      onClick={() => togglePick(slug, id)}
    >
      <span className="sl-pick__icon" aria-hidden="true">
        <Icon name="plus" size="sm" />
        <Icon name="check" size="sm" />
      </span>
      <span className="sl-pick__label">{picked ? "Shortlisted" : "Shortlist"}</span>
    </button>
  );
}
