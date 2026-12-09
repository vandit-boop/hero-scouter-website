/** A template remounts on every navigation (a layout would persist), so each page view gets fresh markup and a fresh
 *  run of the page behaviours, which are torn down (timers, observers, listeners) when the visitor leaves. */
export default function Template({ children }: { children: React.ReactNode }) {
  return children;
}
