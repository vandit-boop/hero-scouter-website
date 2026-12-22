"use client";

import { useSyncExternalStore } from "react";

/*
 * The founder's picks, kept in the browser (localStorage) per campaign, so they survive moving between the list and a
 * profile and coming back tomorrow. Nothing is sent anywhere until the form is submitted.
 */

const EMPTY: string[] = [];
const cache = new Map<string, string[]>();
const listeners = new Set<() => void>();
const key = (slug: string) => `hs-shortlist:${slug}`;

function read(slug: string): string[] {
  const hit = cache.get(slug);
  if (hit) return hit;
  let value = EMPTY;
  try {
    const raw = JSON.parse(localStorage.getItem(key(slug)) || "[]");
    if (Array.isArray(raw)) value = raw.filter((x): x is string => typeof x === "string").slice(0, 20);
  } catch {
    /* private mode or bad JSON: start empty */
  }
  cache.set(slug, value);
  return value;
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  // another tab changed the picks
  const onStorage = (e: StorageEvent) => {
    if (!e.key?.startsWith("hs-shortlist:")) return;
    cache.delete(e.key.slice("hs-shortlist:".length));
    fn();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", onStorage);
  };
}

export function togglePick(slug: string, id: string) {
  const now = read(slug);
  const next = now.includes(id) ? now.filter((x) => x !== id) : [...now, id];
  cache.set(slug, next);
  try {
    localStorage.setItem(key(slug), JSON.stringify(next));
  } catch {
    /* kept in memory for this visit */
  }
  listeners.forEach((fn) => fn());
}

export function usePicks(slug: string) {
  return useSyncExternalStore(
    subscribe,
    () => read(slug),
    () => EMPTY,
  );
}

/** Opens the "meet them" form. `ids` are the profiles the button was about; without them the form uses the picks. */
export const MEET_EVENT = "hs:meet";
export function openMeet(ids?: string[]) {
  window.dispatchEvent(new CustomEvent(MEET_EVENT, { detail: { ids } }));
}
