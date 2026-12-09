/* Hero Scouter · behaviour for the server-rendered pages. Ported from the static site's site.js, library.js,
   motion.js, board.js and calc.js. Every page's markup is complete without this file; it only enhances.

   Two kinds of setup:
   - installGlobal(): once per tab. Delegated listeners on document (dialogs, menus, lead forms, chips), so they keep
     working across client-side navigations without being re-bound.
   - initPage(): once per page view (called from app/template.tsx). Returns a cleanup for timers and observers.

   Nothing here changes markup before React has hydrated: this runs from effects, after hydration. */

const CONFIG = {
  calendarUrl: process.env.NEXT_PUBLIC_CALENDAR_URL || "https://calendly.com/purveshnaik007a/meeting-with-purvesh",
  leadEndpoint: "/api/lead",
  /* Each change of the hero role takes about 1.5–1.8 s (review of 2026-12-09: visitors give the hero 2–3 s):
     hold, backspace the old role quickly, then type the new one. No colour (review of 2026-12-10). */
  type: { perChar: 32, perCharDelete: 18, hold: 1100, startAfter: 600 },
};

type Cleanup = () => void;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

declare global {
  interface Window {
    __hs?: { scan: () => void; motion: boolean };
    __hsGlobal?: boolean;
  }
}

/* ───────────────────────── once per tab ───────────────────────── */

const BOOK_SEEN = "hs-book-seen";
const bookSeen = () => {
  try {
    return sessionStorage.getItem(BOOK_SEEN) === "1";
  } catch {
    return false;
  }
};
const markBookSeen = () => {
  try {
    sessionStorage.setItem(BOOK_SEEN, "1");
  } catch {
    /* private mode */
  }
};

function openDialog(id: string) {
  const d = document.getElementById(id);
  if (!(d instanceof HTMLDialogElement)) return;
  $$<HTMLDialogElement>("dialog[open]").forEach((o) => o !== d && o.close());
  if (!d.open) d.showModal();
}

/** Dropdown menus: [data-toggle] opens its next sibling. */
function closeMenus(except?: Element | null) {
  $$("[data-toggle][aria-expanded='true']").forEach((b) => {
    if (b === except) return;
    b.setAttribute("aria-expanded", "false");
    (b.nextElementSibling as HTMLElement).hidden = true;
  });
}

export function installGlobal() {
  if (window.__hsGlobal) return;
  window.__hsGlobal = true;

  document.addEventListener("click", (e) => {
    const t = e.target as Element;
    // dialogs and drawer: native <dialog>
    const opener = t.closest<HTMLElement>("[data-open]");
    if (opener) openDialog(opener.dataset.open!);
    if (t.closest("[data-book]")) openDialog("book");
    const dialog = t.closest("dialog");
    const link = t.closest<HTMLAnchorElement>("a[href]");
    if (dialog && (t === dialog || t.closest("[data-close]") || (link && link.target !== "_blank"))) (dialog as HTMLDialogElement).close();

    // dropdowns
    const toggle = t.closest<HTMLElement>("[data-toggle]");
    if (toggle) {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      closeMenus(toggle);
      toggle.setAttribute("aria-expanded", String(open));
      const menu = toggle.nextElementSibling as HTMLElement;
      menu.hidden = !open;
      if (open) menu.querySelector<HTMLElement>("button, a, input")?.focus();
    } else if (!t.closest(".hs-menu") || t.closest(".hs-menu__item")) {
      closeMenus();
    }

    // plain toggle chips (not the board's or a filter group's, which manage their own state)
    const chip = t.closest<HTMLElement>(".hs-chip[aria-pressed]");
    if (chip && !chip.dataset.key && chip.dataset.filter === undefined)
      chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const open = $("[data-toggle][aria-expanded='true']");
      closeMenus();
      open?.focus();
      return;
    }
    const menu = (e.target as Element).closest?.(".hs-menu");
    if (!menu) return;
    if (e.key === "Tab") return closeMenus();
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    const items = $$(".hs-menu__item", menu);
    if (!items.length) return;
    e.preventDefault();
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next = { Home: 0, End: items.length - 1, ArrowDown: (i + 1) % items.length, ArrowUp: (i - 1 + items.length) % items.length }[e.key]!;
    items[next].focus();
  });

  // Lead forms (company, candidate, recruiter): validate, send, open the calendar, show the thank-you.
  document.addEventListener("submit", async (e) => {
    const form = e.target as HTMLFormElement;
    if (!form.matches("form[data-lead]")) return;
    e.preventDefault();
    if (!form.reportValidity()) return;
    const scope = form.parentElement!;
    const done = $("[data-lead-done]", scope);
    const intro = $("[data-lead-intro]", scope);
    const button = form.querySelector<HTMLButtonElement>("[type='submit']");
    if (button) button.disabled = true;
    // Open the calendar inside the click, before any await, or the browser blocks the new tab.
    const tab = window.open(CONFIG.calendarUrl, "_blank", "noopener");
    if (form.dataset.lead === "company") markBookSeen(); // a company that has booked is not asked again
    try {
      const payload = Object.fromEntries([...new FormData(form).entries()].filter(([, v]) => typeof v === "string"));
      await fetch(CONFIG.leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: form.dataset.lead, payload }),
        keepalive: true,
      });
    } catch {
      /* the person still reaches the calendar; the details are repeated on the call */
    }
    if (!done) {
      if (button) button.disabled = false;
      return;
    }
    form.hidden = true;
    done.hidden = false;
    intro?.setAttribute("hidden", "");
    if (!tab) {
      const p = done.querySelector("p");
      if (p) p.textContent = "Choose a time on our calendar to finish.";
    }
    (done.querySelector<HTMLElement>("[data-calendar]") || done).focus?.();
  });

  // A fresh form the next time its dialog opens. `close` does not bubble, so listen in the capture phase.
  document.addEventListener(
    "close",
    (e) => {
      const dialog = e.target as HTMLElement;
      const form = dialog.querySelector<HTMLFormElement>("form[data-lead]");
      const done = dialog.querySelector<HTMLElement>("[data-lead-done]");
      if (!form || !done || done.hidden) return;
      form.reset();
      form.hidden = false;
      done.hidden = true;
      const b = form.querySelector<HTMLButtonElement>("[type='submit']");
      if (b) b.disabled = false;
      dialog.querySelector("[data-lead-intro]")?.removeAttribute("hidden");
    },
    true,
  );
}

/* ───────────────────────── once per page ───────────────────────── */

/** Number the repeated parts of each illustration so CSS can stagger them (idempotent; the server already did this). */
function numberIllustrations() {
  $$(".hs-illus").forEach((il) =>
    [".hs-mini__row", ".hs-mini__col", ".hs-mini__words > *", ".hs-orbit__ring, .hs-orbit__center", ".hs-orbit__pill", ".hs-mini > *"].forEach((sel) => {
      const seen = new Map<Element | null, number>();
      $$(sel, il).forEach((el) => {
        const k = el.closest(".hs-mini, .hs-orbit");
        const i = seen.get(k) || 0;
        el.style.setProperty("--i", String(i));
        seen.set(k, i + 1);
      });
    }),
  );
}

/** Company logos: the page prints the initial; swap in the logo once it has loaded. */
function logos() {
  $$("[data-logo]").forEach((slot) => {
    if (slot.querySelector("img")) return;
    const img = new Image(40, 40);
    img.alt = "";
    img.referrerPolicy = "no-referrer";
    img.decoding = "async";
    img.addEventListener("load", () => slot.replaceChildren(img), { once: true });
    img.src = slot.dataset.logo!;
  });
  $$<HTMLImageElement>("img[data-hide-on-error]").forEach((img) => {
    const hide = () => img.remove();
    if (img.complete && img.naturalWidth === 0) hide();
    else img.addEventListener("error", hide, { once: true });
  });
}

/** Counters: linear, at 75% of the viewport, once. */
function counters(): Cleanup {
  if (!window.__hs?.motion) return () => {};
  const ms = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--duration-count")) || 2000;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        const el = en.target as HTMLElement;
        const end = Number(el.dataset.count);
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / ms, 1);
          el.textContent = String(Math.floor(end * p));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { rootMargin: "0px 0px -25% 0px" },
  );
  $$("[data-count]").forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** The typed headline. A phrase is a string, or [full, short]: the short form is used where the full one would wrap. */
function typers(): Cleanup {
  const stops: Cleanup[] = [];
  $$(".hs-typer").forEach((typer) => {
    const out = $(".hs-typer__text", typer);
    let options: (string | [string, string])[] = [];
    try {
      options = JSON.parse(typer.dataset.phrases || "[]");
    } catch {
      options = [];
    }
    if (!out || !options.length || reduceMotion()) return;
    let alive = true;
    const resting = out.textContent || "";
    let phrases = options.map((o) => (Array.isArray(o) ? o[0] : o));

    // Choose the form of each phrase that fits, then reserve the height of the tallest so the lines below never move.
    const reserve = () => {
      const now = out.textContent;
      const line = parseFloat(getComputedStyle(typer).lineHeight) || 1;
      const linesOf = (text: string) => {
        out.textContent = text;
        return Math.max(1, Math.round(out.parentElement!.getBoundingClientRect().height / line));
      };
      let lines = 1;
      phrases = options.map((o) => {
        const [full, short] = Array.isArray(o) ? o : [o];
        const pick = short && linesOf(full) > 1 ? short : full;
        lines = Math.max(lines, linesOf(pick));
        return pick;
      });
      out.textContent = now;
      typer.style.setProperty("--n", String(lines));
    };
    reserve();
    document.fonts?.ready.then(() => alive && reserve());
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(reserve, 150);
    };
    addEventListener("resize", onResize);

    const T = CONFIG.type;
    const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
    const write = async (text: string) => {
      typer.classList.add("is-typing");
      for (let i = 1; alive && i <= text.length; i++) {
        out.textContent = text.slice(0, i);
        await wait(T.perChar);
      }
      typer.classList.remove("is-typing");
    };
    (async () => {
      await wait(T.startAfter);
      // The page is written with the first phrase in place, so the loop starts on the one after it.
      for (let i = (Math.max(0, phrases.indexOf(resting)) + 1) % phrases.length; alive; i = (i + 1) % phrases.length) {
        // Stop the timers while the tab is in the background.
        while (alive && document.hidden) await wait(500);
        await wait(T.hold);
        if (!alive) break;
        typer.classList.add("is-typing");
        while (alive && out.textContent!.length) {
          out.textContent = out.textContent!.slice(0, -1);
          await wait(T.perCharDelete);
        }
        if (!alive) break;
        await write(phrases[i]);
      }
    })();
    stops.push(() => {
      alive = false;
      removeEventListener("resize", onResize);
    });
  });
  return () => stops.forEach((s) => s());
}

/** Book a call: the one timed opening, after data-auto-open seconds with the page in view (8 s on the home page).
 *  It opens by itself once per visit (tab session) and never after the visitor has sent the company form. It waits while
 *  the visitor is typing or another dialog is open. Opening it with a button does not stop the timed opening. */
function bookTimer(): Cleanup {
  const book = document.getElementById("book");
  const delay = Number(book?.dataset.autoOpen) * 1000;
  if (!book || !(delay > 0) || bookSeen()) return () => {};
  let visibleFor = 0;
  const tick = setInterval(() => {
    if (bookSeen()) return clearInterval(tick);
    if (document.hidden) return;
    visibleFor += 500;
    if (visibleFor < delay) return;
    const busy = document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "");
    if (busy) return;
    clearInterval(tick);
    openDialog("book");
    markBookSeen(); // shown by itself once per visit; opening it by hand does not count
  }, 500);
  return () => clearInterval(tick);
}

/** The process rail: each step is marked when it first passes the reading line, and stays marked. */
function rails(): Cleanup {
  const list = $$(".hs-rail").map((rail) => ({ rail, fill: $(".hs-rail__fill", rail), items: $$(".hs-rail__item", rail), reached: -1 }));
  if (!list.length) return () => {};
  let queued = false;
  const measure = () => {
    queued = false;
    const mid = innerHeight * 0.6;
    list.forEach((r) => {
      let now = r.reached;
      r.items.forEach((item, i) => {
        if (i > now && item.getBoundingClientRect().top < mid) now = i;
      });
      if (now === r.reached) return;
      r.reached = now;
      const box = r.rail.getBoundingClientRect();
      const node = r.items[now].getBoundingClientRect();
      const last = now === r.items.length - 1;
      r.fill?.style.setProperty("--n", (last ? 100 : ((node.top - box.top) / box.height) * 100).toFixed(1));
      r.items.forEach((item, i) => {
        item.classList.toggle("is-done", i < now);
        item.classList.toggle("is-current", i === now);
      });
    });
  };
  const queue = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(measure);
    }
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  measure();
  return () => {
    removeEventListener("scroll", queue);
    removeEventListener("resize", queue);
  };
}

/** Small filters: chips with data-filter inside [data-filter-for="#list"] hide list items whose data-cat differs. */
function filters(): Cleanup {
  const offs: Cleanup[] = [];
  $$("[data-filter-for]").forEach((group) => {
    const list = $(group.dataset.filterFor!);
    if (!list) return;
    const chips = $$("[data-filter]", group);
    const empty = $(group.dataset.filterEmpty || "#none");
    const onClick = (e: Event) => {
      const chip = (e.target as Element).closest<HTMLElement>("[data-filter]");
      if (!chip) return;
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      const want = chip.dataset.filter;
      let shown = 0;
      $$("[data-cat]", list).forEach((item) => {
        const on = !want || item.dataset.cat === want;
        item.hidden = !on;
        if (on) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    };
    group.addEventListener("click", onClick);
    offs.push(() => group.removeEventListener("click", onClick));
  });
  return () => offs.forEach((o) => o());
}

/** Contents list beside an article: mark the section being read. A state, not an animation. */
function toc(): Cleanup {
  const nav = $("[data-toc]");
  const source = $("[data-toc-source]");
  if (!nav || !source) return () => {};
  const links = new Map($$<HTMLAnchorElement>("a", nav).map((a) => [a.getAttribute("href")!.slice(1), a]));
  const heads = $$("h2[id]", source);
  let queued = false;
  const mark = () => {
    queued = false;
    const line = innerHeight / 3;
    let current = heads[0];
    heads.forEach((h) => {
      if (h.getBoundingClientRect().top <= line) current = h;
    });
    links.forEach((a, id) => (current && id === current.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(mark);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  mark();
  return () => removeEventListener("scroll", onScroll);
}

/** Statement: each word, and each icon chip between the words, is lit once as the block rises through the lower half
 *  of the screen. It only ever grows. Without motion the text is left as written. */
function lit(): Cleanup {
  if (reduceMotion()) return () => {};
  const offs: Cleanup[] = [];
  $$("[data-lit]").forEach((block) => {
    const parts = [...block.children] as HTMLElement[];
    parts.forEach((p) => p.classList.add("hs-lit"));
    let on = 0;
    let queued = false;
    const step = () => {
      queued = false;
      const top = block.getBoundingClientRect().top;
      const done = Math.min(1, Math.max(0, (innerHeight * 0.9 - top) / (innerHeight * 0.45)));
      const upto = Math.round(done * parts.length);
      for (; on < upto; on += 1) parts[on].classList.add("is-on");
      if (on >= parts.length) removeEventListener("scroll", queue);
    };
    const queue = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(step);
      }
    };
    addEventListener("scroll", queue, { passive: true });
    step();
    offs.push(() => removeEventListener("scroll", queue));
  });
  return () => offs.forEach((o) => o());
}

/** Scroller: <button data-scroll="prev|next" aria-controls="row-id"> moves the row by one card. */
function scrollers(): Cleanup {
  const offs: Cleanup[] = [];
  $$<HTMLButtonElement>("[data-scroll]").forEach((button) => {
    const row = document.getElementById(button.getAttribute("aria-controls")!);
    if (!row || !row.firstElementChild) return;
    const dir = button.dataset.scroll === "prev" ? -1 : 1;
    const onClick = () => {
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      const card = row.firstElementChild!.getBoundingClientRect().width;
      row.scrollBy({ left: dir * (card + gap), behavior: reduceMotion() ? "auto" : "smooth" });
    };
    const sync = () => {
      const end = row.scrollWidth - row.clientWidth - 1;
      button.disabled = dir < 0 ? row.scrollLeft <= 0 : row.scrollLeft >= end;
    };
    button.addEventListener("click", onClick);
    row.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    sync();
    offs.push(() => {
      button.removeEventListener("click", onClick);
      row.removeEventListener("scroll", sync);
      removeEventListener("resize", sync);
    });
  });
  return () => offs.forEach((o) => o());
}

/** Tabs: roving tabindex, arrow keys. */
function tabs(): Cleanup {
  const offs: Cleanup[] = [];
  $$(".hs-tabs").forEach((group) => {
    const list = $$("[role='tab']", group);
    const select = (tab: HTMLElement) =>
      list.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls")!);
        if (panel) panel.hidden = !on;
      });
    const onClick = (e: Event) => {
      const t = (e.target as Element).closest<HTMLElement>("[role='tab']");
      if (t && list.includes(t)) select(t);
    };
    const onKey = (e: KeyboardEvent) => {
      const i = list.indexOf(e.target as HTMLElement);
      if (i < 0) return;
      const to = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 } as Record<string, number>)[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const next = list[(to + list.length) % list.length];
      select(next);
      next.focus();
    };
    group.addEventListener("click", onClick);
    group.addEventListener("keydown", onKey);
    select(list.find((t) => t.getAttribute("aria-selected") === "true") || list[0]);
    offs.push(() => {
      group.removeEventListener("click", onClick);
      group.removeEventListener("keydown", onKey);
    });
  });
  return () => offs.forEach((o) => o());
}

/** Dropzone: highlight while a file is dragged over; hand dropped files to the input. */
function dropzones(): Cleanup {
  const offs: Cleanup[] = [];
  $$(".hs-dropzone").forEach((zone) => {
    const input = zone.querySelector<HTMLInputElement>("input[type='file']");
    if (!input) return;
    const over = (on: boolean) => (e: Event) => {
      e.preventDefault();
      zone.classList.toggle("is-over", on);
    };
    const enter = over(true);
    const leave = over(false);
    const drop = (e: DragEvent) => {
      leave(e);
      if (!input.disabled && e.dataTransfer) {
        input.files = e.dataTransfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };
    const change = () => {
      const n = input.files?.length || 0;
      const strong = zone.querySelector("strong");
      if (n && strong) strong.textContent = n === 1 ? input.files![0].name : `${n} files selected`;
    };
    zone.addEventListener("dragover", enter);
    zone.addEventListener("dragleave", leave);
    zone.addEventListener("drop", drop);
    input.addEventListener("change", change);
    offs.push(() => {
      zone.removeEventListener("dragover", enter);
      zone.removeEventListener("dragleave", leave);
      zone.removeEventListener("drop", drop);
      input.removeEventListener("change", change);
    });
  });
  return () => offs.forEach((o) => o());
}

/** A role named in the address (?role=HS-020) is carried into the form, so the team knows which search it is about. */
function roleField() {
  const wanted = new URLSearchParams(location.search).get("role");
  if (!wanted || !/^HS-\d+$/.test(wanted)) return;
  let labels: Record<string, string> = {};
  try {
    labels = JSON.parse(document.getElementById("hs-role-labels")?.textContent || "{}");
  } catch {
    /* keep the id */
  }
  $$<HTMLInputElement>("[data-role-field]").forEach((field) => {
    if (!field.value) field.value = labels[wanted] || wanted;
  });
}

/** Open roles: filters, search, sort and the "in this view" summary. The address keeps the filters. */
function board(): Cleanup {
  const root = $("[data-board]");
  if (!root) return () => {};
  const list = $("[data-board-list]", root)!;
  const items = [...list.children] as HTMLElement[];
  const KEYS = ["team", "industry", "stage", "work"] as const;
  const PAGE = 20;
  const state: Record<string, string> = { team: "", industry: "", stage: "", work: "", sort: "", q: "" };
  const params = new URLSearchParams(location.search);
  [...KEYS, "sort", "q"].forEach((k) => {
    if (params.get(k)) state[k] = params.get(k)!;
  });
  let limit = PAGE;
  const search = $<HTMLFormElement>("[data-board-search]");
  const input = search?.querySelector("input");
  if (input) input.value = state.q;
  const out = (key: string) => root.querySelector<HTMLElement>(`[data-board-out="${key}"]`)!;
  const more = $<HTMLButtonElement>("[data-board-more]", root)!;
  const empty = $("[data-board-empty]", root)!;
  const money = (k: number) => (k >= 1000 ? "$" + (k / 1000).toFixed(1).replace(".0", "") + "m" : "$" + k + "k");

  const render = () => {
    $$("[data-key]", root).forEach((chip) => chip.setAttribute("aria-pressed", String((state[chip.dataset.key!] || "") === chip.dataset.value)));
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    const match = items.filter((li) => KEYS.every((k) => !state[k] || li.dataset[k] === state[k]) && words.every((w) => li.dataset.q!.includes(w)));
    const order = state.sort === "pay" ? [...match].sort((a, b) => Number(b.dataset.pay) - Number(a.dataset.pay)) : match;
    items.forEach((li) => (li.hidden = true));
    order.forEach((li, i) => {
      list.append(li);
      li.hidden = i >= limit;
    });
    const rest = match.length - limit;
    more.hidden = rest <= 0;
    if (rest > 0) more.textContent = `Show ${Math.min(PAGE, rest)} more`;
    empty.hidden = match.length > 0;
    list.hidden = match.length === 0;
    const companies = new Set(match.map((li) => li.querySelector(".hs-role__meta span")?.textContent));
    const lows = match.filter((li) => li.dataset.lo).map((li) => Number(li.dataset.lo));
    const highs = match.filter((li) => li.dataset.hi).map((li) => Number(li.dataset.hi));
    const flex = match.filter((li) => li.dataset.work !== "In-person").length;
    out("roles").textContent = String(match.length);
    out("companies").textContent = String(companies.size);
    out("pay").textContent = lows.length ? `${money(Math.min(...lows))} to ${money(Math.max(...highs))}` : "Not published";
    out("flex").textContent = `${flex} of ${match.length}`;
    const next = new URLSearchParams();
    Object.entries(state).forEach(([k, v]) => v && next.set(k, v));
    const query = next.toString();
    history.replaceState(history.state, "", location.pathname + (query ? "?" + query : "") + location.hash);
  };

  const onClick = (e: Event) => {
    const t = e.target as Element;
    const chip = t.closest<HTMLElement>("[data-key]");
    if (chip) {
      state[chip.dataset.key!] = chip.dataset.value!;
      limit = PAGE;
      return render();
    }
    if (t.closest("[data-board-more]")) {
      limit += PAGE;
      return render();
    }
    if (t.closest("[data-board-clear]")) {
      Object.keys(state).forEach((k) => (state[k] = ""));
      if (input) input.value = "";
      limit = PAGE;
      render();
    }
  };
  const onSubmit = (e: Event) => {
    e.preventDefault();
    root.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth", block: "start" });
  };
  const onInput = () => {
    state.q = input!.value.trim();
    limit = PAGE;
    render();
  };
  root.addEventListener("click", onClick);
  search?.addEventListener("submit", onSubmit);
  input?.addEventListener("input", onInput);
  render();
  return () => {
    root.removeEventListener("click", onClick);
    search?.removeEventListener("submit", onSubmit);
    input?.removeEventListener("input", onInput);
  };
}

/** Pricing: what an empty seat costs while a role is unfilled, with an agency and with us. The page ships with the
 *  default answer written in the HTML (src/app/pricing/page.tsx, same sums); this keeps it in step with the sliders.
 *  Both columns use the same 20% fee; our search is half the agency's length (the 2× faster figure). */
function calc(): Cleanup {
  const root = $("[data-calc]");
  if (!root) return () => {};
  const input = (key: string) => root.querySelector<HTMLInputElement>(`[data-calc-in="${key}"]`)!;
  const out = (key: string) => root.querySelector<HTMLElement>(`[data-calc-out="${key}"]`)!;
  const FEE = 20;
  const SPEEDUP = 2;
  const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
  const wk = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(1)) + " wk";
  const update = () => {
    const salary = Number(input("salary").value) * 1000;
    const multiple = Number(input("multiple").value);
    const weeks = Number(input("weeks").value);
    const weekly = (salary * multiple) / 52;
    const fee = (salary * FEE) / 100;
    const ourWeeks = weeks / SPEEDUP;
    const agency = weeks * weekly + fee;
    const ours = ourWeeks * weekly + fee;
    out("salary").textContent = usd(salary);
    out("multiple").textContent = `${multiple}× its salary`;
    out("weeks").textContent = `${weeks} weeks`;
    out("weekly").textContent = usd(weekly);
    out("agency-weeks").textContent = wk(weeks);
    out("our-weeks").textContent = wk(ourWeeks);
    const max = Number(input("weeks").max) || 26; // bars share one scale: the longest search the slider allows
    root.querySelector<HTMLElement>('[data-calc-bar="agency"]')?.style.setProperty("--n", ((weeks / max) * 100).toFixed(1));
    root.querySelector<HTMLElement>('[data-calc-bar="ours"]')?.style.setProperty("--n", ((ourWeeks / max) * 100).toFixed(1));
    out("agency").textContent = usd(agency);
    out("agency-note").textContent = `${usd(fee)} fee, plus ${weeks} weeks of an empty seat.`;
    out("ours").textContent = usd(ours);
    out("ours-note").textContent = `The same ${usd(fee)} fee, and ${usd(agency - ours)} less lost to the empty seat.`;
  };
  root.addEventListener("input", update);
  update();
  return () => root.removeEventListener("input", update);
}

/** [data-stagger]: number the revealed children the server did not number (those rendered by components). */
function stagger() {
  $$("[data-stagger]").forEach((group) =>
    $$(":scope > [data-reveal]", group).forEach((el, i) => {
      if (!el.style.getPropertyValue("--i")) el.style.setProperty("--i", String(i));
    }),
  );
}

/** "View more": [data-more="list-id"] reveals the list's hidden items one batch at a time (the size of the first batch,
 *  which CSS sets per screen), and hides itself when everything is shown. Revealed items animate in like the rest. */
function moreLists(): Cleanup {
  const offs: Cleanup[] = [];
  $$<HTMLButtonElement>("[data-more]").forEach((button) => {
    const list = document.getElementById(button.dataset.more!);
    if (!list) return;
    const wrap = button.closest<HTMLElement>(".hs-more") || button;
    const items = () => [...list.children] as HTMLElement[];
    const hidden = () => items().filter((li) => getComputedStyle(li).display === "none");
    const sync = () => {
      wrap.hidden = hidden().length === 0;
      button.setAttribute("aria-expanded", String(hidden().length === 0));
    };
    const onClick = () => {
      const batch = items().length - hidden().length || 6;
      hidden().slice(0, batch).forEach((li) => li.classList.add("is-shown"));
      window.__hs?.scan();
      sync();
    };
    button.addEventListener("click", onClick);
    addEventListener("resize", sync);
    sync();
    offs.push(() => {
      button.removeEventListener("click", onClick);
      removeEventListener("resize", sync);
    });
  });
  return () => offs.forEach((o) => o());
}

export function initPage(): Cleanup {
  stagger();
  window.__hs?.scan();
  numberIllustrations();
  logos();
  roleField();
  const cleanups = [moreLists(), counters(), typers(), bookTimer(), rails(), filters(), toc(), lit(), scrollers(), tabs(), dropzones(), board(), calc()];
  return () => {
    cleanups.forEach((c) => c());
    $$<HTMLDialogElement>("dialog[open]").forEach((d) => d.close());
  };
}
