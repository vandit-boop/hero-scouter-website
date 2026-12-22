import type { CSSProperties } from "react";
import { Icon } from "@/components/icons";

/* The masked portrait: a tinted disc with a blurred figure. `n` steps the hue, so a candidate always has the same
   colour. Used by the server-rendered cards and by the dock. */

export function Face({ n, size, locked }: { n: number; size?: "sm" | "lg"; locked?: boolean }) {
  return (
    <span className={"sl-face" + (size ? ` sl-face--${size}` : "")} style={{ "--h": n } as CSSProperties} aria-hidden="true">
      <Icon name="user" size={size === "sm" ? "sm" : size === "lg" ? "lg" : undefined} />
      {locked && (
        <span className="sl-face__lock">
          <Icon name="lock" size="sm" />
        </span>
      )}
    </span>
  );
}
