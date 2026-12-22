/* The site's one icon set: 24px line icons drawn for the design system, sent once per page as an SVG sprite
   and referenced with <use>. One request, no icon font, no per-icon component code in the bundle. */

export const ICONS = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 8h16M4 16h16"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  pin: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  users: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 6.2a3.2 3.2 0 0 1 0 5.6M17.5 14.6c1.7.6 2.7 2 3 4.4"/>',
  briefcase: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 13h17"/>',
  dollar: '<path d="M12 3.5v17M16 7.8c-.6-1.4-2-2.1-4-2.1-2.4 0-4 1.1-4 3 0 4.4 8.4 1.9 8.4 6.4 0 2-1.7 3.2-4.4 3.2-2.3 0-3.9-.9-4.5-2.6"/>',
  spark: '<path d="m12 3.5 1.9 5.2 5.1 1.9-5.1 1.9-1.9 5.2-1.9-5.2L5 10.6l5.1-1.9L12 3.5ZM18.5 16.5v4M16.5 18.5h4"/>',
  shield: '<path d="M12 3.5 5 6v5.5c0 4.3 2.8 7.7 7 9 4.2-1.3 7-4.7 7-9V6l-7-2.5Z"/><path d="m9 12 2.2 2.2L15 10.4"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  chart: '<path d="M4.5 19.5h15M7.5 16v-4.5M12 16V7.5M16.5 16v-7"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
  doc: '<path d="M7 3.5h7l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z"/><path d="M14 3.5v4h4M9 12.5h6M9 16h4"/>',
  message: '<path d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v8a1.5 1.5 0 0 1-1.5 1.5h-7L7.5 20v-3.5H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5Z"/>',
  zap: '<path d="M13 3.5 5.5 13.5H12l-1 7 7.5-10H12l1-7Z"/>',
  external: '<path d="M13.5 5.5h5v5M18.5 5.5l-8 8M11 7.5H7A1.5 1.5 0 0 0 5.5 9v8A1.5 1.5 0 0 0 7 18.5h8a1.5 1.5 0 0 0 1.5-1.5v-4"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5 12 4ZM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
  phone: '<path d="M6.5 4h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3A1.5 1.5 0 0 1 18.5 19 14.5 14.5 0 0 1 5 5.5 1.5 1.5 0 0 1 6.5 4Z"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  quote: '<path d="M10 7.5c-2.6.9-4.2 3-4.2 5.6v3.4h4.4v-4.4H7.9c.1-1.4.9-2.4 2.4-3M18.4 7.5c-2.6.9-4.2 3-4.2 5.6v3.4h4.4v-4.4h-2.3c.1-1.4.9-2.4 2.4-3"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.7-3.6 3.4-5.5 7-5.5s6.3 1.9 7 5.5"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size }: { name: IconName; size?: "sm" | "lg" }) {
  return (
    <svg className={"hs-icon" + (size ? ` hs-icon--${size}` : "")} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** Rendered once in the root layout. The markup is a constant written above, never user input. */
export function IconSprite() {
  const body = Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`)
    .join("");
  return <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: body }} />;
}
