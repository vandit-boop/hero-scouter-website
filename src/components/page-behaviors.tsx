"use client";

import { useEffect } from "react";
import { initPage, installGlobal } from "@/lib/behaviors";

/**
 * Rendered last on every page (inside the footer), so its effect runs only after everything before it has hydrated.
 * The behaviours change the DOM (counters, typed text, logos, the role board), and doing that before React has
 * hydrated a node would make hydration fail and the page re-render. The template remounts this on every navigation.
 */
export function PageBehaviors() {
  useEffect(() => {
    installGlobal();
    return initPage();
  }, []);
  return null;
}
