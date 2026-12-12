"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { useDeck } from "../deck/Deck";

// A short opening curtain, once per visit: the name rises, then the curtain splits.
// The animation itself is plain CSS (see .intro in globals.css), so it always finishes, even if the page's
// JavaScript is slow or fails. JavaScript only tells the scenes when to start, and lets a click skip it.
// Skipped for reduced motion and on return visits in the same tab (a head script in layout.tsx adds
// `intro-seen` before first paint, so there is no flash).
export default function Intro() {
  const { setReady } = useDeck();
  const [gone, setGone] = useState(false);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    const seen =
      document.documentElement.classList.contains("intro-seen") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
      sessionStorage.setItem("intro", "1");
    } catch {
      // Storage blocked: the intro just plays again next time.
    }
    const ready = window.setTimeout(setReady, seen ? 0 : 1250);
    const done = window.setTimeout(() => setGone(true), seen ? 0 : 2200);
    return () => {
      window.clearTimeout(ready);
      window.clearTimeout(done);
    };
  }, [setReady]);

  function skipNow() {
    setSkip(true);
    setReady();
    window.setTimeout(() => setGone(true), 1000);
  }

  if (gone) return null;

  return (
    <div className={`intro ${skip ? "intro-skip" : ""}`} aria-hidden="true" onClick={skipNow}>
      <div className="intro-top" />
      <div className="intro-bot" />
      <div className="intro-inner">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--intro-muted)]">Portfolio · 2026</p>
        <p className="intro-name">
          {[...site.name].map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.1 + i * 0.035}s` }}>
              {ch}
            </span>
          ))}
          <span className="text-[var(--intro-accent)]" style={{ animationDelay: `${0.1 + site.name.length * 0.035}s` }}>
            .
          </span>
        </p>
      </div>
    </div>
  );
}
