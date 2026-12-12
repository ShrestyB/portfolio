"use client";

import { useAnimate, useInView } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { site } from "@/content/site";

// Big screens with motion allowed get the "deck": one full-screen scene at a time, moved by scroll, keys or
// swipe, with a wipe between scenes. Everyone else gets a normal scrolling page built from the same scenes.
// Keep this query in step with the `deck` variant and the deck block in globals.css.
export const DECK_QUERY = "(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)";

const scenes = site.scenes;
const EASE = [0.76, 0, 0.24, 1] as const;
// Auto-play: how long each scene stays before the next one wipes in.
export const DWELL = 7000;
// After the visitor takes over, how long with no movement before auto-play starts again.
const IDLE = 10000;

function subscribe(onChange: () => void) {
  const m = window.matchMedia(DECK_QUERY);
  m.addEventListener("change", onChange);
  return () => m.removeEventListener("change", onChange);
}

type DeckState = {
  deck: boolean;
  active: number;
  ready: boolean;
  go: (i: number) => void;
  setReady: () => void;
  setOverlay: (open: boolean) => void;
  auto: boolean;
  setAuto: (on: boolean) => void;
};

const DeckContext = createContext<DeckState>({
  deck: false,
  active: 0,
  ready: true,
  go: () => {},
  setReady: () => {},
  setOverlay: () => {},
  auto: false,
  setAuto: () => {},
});

export const useDeck = () => useContext(DeckContext);

// Which scene a component sits in. Set by <Scene>.
export const SceneIndex = createContext(0);

// True once the element should play its entrance: in the deck, every time its scene comes on screen;
// on the scrolling page, the first time it scrolls into view.
export function useShown(ref: RefObject<Element | null>) {
  const { deck, active, ready } = useDeck();
  const index = useContext(SceneIndex);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  return ready && (deck ? active === index : inView);
}

export default function DeckProvider({ children }: { children: React.ReactNode }) {
  const deck = useSyncExternalStore(subscribe, () => window.matchMedia(DECK_QUERY).matches, () => false);
  const [active, setActive] = useState(0);
  const [ready, setReadyState] = useState(false);
  const [bladeTo, setBladeTo] = useState(0);
  // Auto-play runs from the start, steps aside while the visitor is active, and comes back when they go idle.
  const [auto, setAutoState] = useState(true);
  const [scope, animate] = useAnimate();

  const activeRef = useRef(0);
  const busy = useRef(false);
  const overlays = useRef(0);
  const animEnd = useRef(0);

  const setReady = useCallback(() => setReadyState(true), []);

  const setOverlay = useCallback((open: boolean) => {
    overlays.current = Math.max(0, overlays.current + (open ? 1 : -1));
  }, []);

  const show = useCallback((i: number) => {
    activeRef.current = i;
    setActive(i);
    const id = scenes[i].id;
    window.history.replaceState(null, "", i === 0 ? window.location.pathname : `#${id}`);
  }, []);

  const go = useCallback(
    (target: number) => {
      const i = Math.max(0, Math.min(scenes.length - 1, target));
      if (!window.matchMedia(DECK_QUERY).matches) {
        document.getElementById(scenes[i].id)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      if (busy.current || i === activeRef.current) return;
      busy.current = true;
      animEnd.current = performance.now() + 1150;
      const down = i > activeRef.current;
      const from = down ? "100%" : "-100%";
      const to = down ? "-100%" : "100%";
      setBladeTo(i);
      const blade = scope.current as HTMLElement;
      (async () => {
        try {
          blade.style.visibility = "visible";
          await Promise.all([
            animate(".blade-back", { y: [from, "0%"] }, { duration: 0.5, ease: EASE }),
            animate(".blade-front", { y: [from, "0%"] }, { duration: 0.5, ease: EASE, delay: 0.07 }),
          ]);
          show(i);
          await Promise.all([
            animate(".blade-front", { y: ["0%", to] }, { duration: 0.55, ease: EASE, delay: 0.1 }),
            animate(".blade-back", { y: ["0%", to] }, { duration: 0.55, ease: EASE, delay: 0.17 }),
          ]);
        } finally {
          // Hidden between wipes, so a finished wipe can never linger on screen.
          blade.style.visibility = "hidden";
          busy.current = false;
        }
      })();
    },
    [animate, scope, show],
  );

  // Set by the play/pause pill. A pause from the pill holds; a pause from scrolling or clicking lifts itself
  // once the visitor has been idle for IDLE.
  const userPaused = useRef(false);
  const autoRef = useRef(true);
  const setAuto = useCallback((on: boolean) => {
    userPaused.current = !on;
    autoRef.current = on;
    setAutoState(on);
  }, []);

  // Auto-play: after DWELL on a scene, move to the next, and from the last scene back to the first.
  // Waits while a panel is open or the tab is hidden.
  useEffect(() => {
    if (!deck || !ready || !auto) return;
    let timer = 0;
    const tick = () => {
      if (overlays.current > 0 || document.hidden || busy.current) {
        timer = window.setTimeout(tick, 1000);
        return;
      }
      go((activeRef.current + 1) % scenes.length);
    };
    timer = window.setTimeout(tick, DWELL);
    return () => window.clearTimeout(timer);
  }, [deck, ready, auto, active, go]);

  // Scrolling, clicking, swiping or typing hands control to the visitor. Any movement, the mouse included,
  // restarts the idle clock; after IDLE with no movement at all, auto-play picks up from the current scene.
  useEffect(() => {
    if (!deck) return;
    let lastInput = performance.now();
    const stop = (e: Event) => {
      lastInput = performance.now();
      if ((e.target as Element | null)?.closest?.("[data-autoplay]")) return;
      if (autoRef.current) {
        autoRef.current = false;
        setAutoState(false);
      }
    };
    const moved = () => {
      lastInput = performance.now();
    };
    const opts = { passive: true, capture: true } as const;
    const stops = ["wheel", "pointerdown", "keydown", "touchstart"] as const;
    stops.forEach((ev) => window.addEventListener(ev, stop, opts));
    window.addEventListener("pointermove", moved, opts);
    const idle = window.setInterval(() => {
      if (autoRef.current || userPaused.current || overlays.current > 0 || document.hidden) return;
      if (performance.now() - lastInput < IDLE) return;
      autoRef.current = true;
      setAutoState(true);
    }, 1000);
    return () => {
      stops.forEach((ev) => window.removeEventListener(ev, stop, opts));
      window.removeEventListener("pointermove", moved, opts);
      window.clearInterval(idle);
    };
  }, [deck]);

  // Tells the CSS that JavaScript is running, which switches on the deck layout (see globals.css).
  useEffect(() => {
    document.documentElement.classList.add("hydrated");
  }, []);

  // Open on the scene named in the address (e.g. /#projects).
  useEffect(() => {
    if (!deck) return;
    const i = scenes.findIndex((s) => `#${s.id}` === window.location.hash);
    if (i <= 0) return;
    activeRef.current = i;
    const raf = requestAnimationFrame(() => setActive(i));
    return () => cancelAnimationFrame(raf);
  }, [deck]);

  // Scrolling page: keep `active` in step with the scene in view, for the menu and counter.
  useEffect(() => {
    if (deck) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const i = scenes.findIndex((s) => s.id === e.target.id);
          if (i >= 0) {
            activeRef.current = i;
            setActive(i);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    scenes.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [deck]);

  // Deck input: wheel, keys, swipe, and in-page #links.
  useEffect(() => {
    if (!deck) return;
    let acc = 0;
    let lastWheel = 0;
    let touchY: number | null = null;
    const blocked = () => overlays.current > 0;

    const onWheel = (e: WheelEvent) => {
      if (blocked() || e.ctrlKey) return;
      const now = performance.now();
      // Trackpads keep firing after a flick; wait for a short quiet gap so one flick moves one scene.
      if (now < animEnd.current || now - lastWheel < 160) {
        lastWheel = now;
        acc = 0;
        return;
      }
      lastWheel = now;
      acc += e.deltaY;
      if (Math.abs(acc) > 40) {
        go(activeRef.current + (acc > 0 ? 1 : -1));
        acc = 0;
      }
    };

    const onKey = (e: KeyboardEvent) => {
      if (blocked() || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const interactive = t?.closest("button, a, input, textarea, select, [role='tab'], [role='tablist']");
      let next: number | null = null;
      if (e.key === "ArrowDown" || e.key === "PageDown") next = activeRef.current + 1;
      else if (e.key === "ArrowUp" || e.key === "PageUp") next = activeRef.current - 1;
      else if (e.key === " " && !interactive) next = activeRef.current + (e.shiftKey ? -1 : 1);
      else if (e.key === "Home" && !interactive) next = 0;
      else if (e.key === "End" && !interactive) next = scenes.length - 1;
      if (next === null) return;
      e.preventDefault();
      go(next);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchY = blocked() ? null : e.touches[0].clientY;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = touchY - e.changedTouches[0].clientY;
      touchY = null;
      if (Math.abs(dy) > 50) go(activeRef.current + (dy > 0 ? 1 : -1));
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!a) return;
      const i = scenes.findIndex((s) => `#${s.id}` === a.getAttribute("href"));
      if (i < 0) return;
      e.preventDefault();
      go(i);
    };

    // Back/forward buttons and typed #links move between scenes too.
    const onHash = () => {
      const i = scenes.findIndex((s) => `#${s.id}` === window.location.hash);
      go(i < 0 ? 0 : i);
    };

    window.addEventListener("hashchange", onHash);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("click", onClick);
    };
  }, [deck, go]);

  const value = useMemo(
    () => ({ deck, active, ready, go, setReady, setOverlay, auto, setAuto }),
    [deck, active, ready, go, setReady, setOverlay, auto, setAuto],
  );

  return (
    <DeckContext.Provider value={value}>
      {children}
      {/* The wipe between scenes: a camel layer, then an olive layer carrying the next scene's name. */}
      <div ref={scope} aria-hidden="true" className="pointer-events-none invisible fixed inset-0 z-40 overflow-hidden">
        <div className="blade-back absolute inset-0 translate-y-full bg-[var(--blade,var(--text))]" />
        <div className="blade-front absolute inset-0 flex translate-y-full items-center justify-center bg-brand text-on-accent">
          <p className="flex items-baseline gap-5">
            <span className="font-mono text-2xl font-semibold">{String(bladeTo + 1).padStart(2, "0")}</span>
            <span className="text-[clamp(3rem,9vw,8rem)] font-extrabold tracking-tighter">{scenes[bladeTo].label}</span>
          </p>
        </div>
      </div>
    </DeckContext.Provider>
  );
}
