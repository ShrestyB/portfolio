"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Reveal from "./Reveal";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {(reduce ? value : n).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

// Outcome metrics get the larger cards; ownership counts sit beneath them. Each card links to the
// Experience section, where the work behind the number is described.
export default function Stats() {
  return (
    <div>
      <h2 className="text-lg font-bold">Engineering impact</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        {site.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06} y={16}>
            <a
              href="#experience"
              className={`group flex h-full flex-col rounded-lg border-2 p-5 transition-colors hover:border-edge ${s.featured ? "border-accent/25 bg-accent-soft/60 sm:p-6" : "border-line bg-surface/60"}`}
            >
              <span className={`font-mono font-bold ${s.featured ? "text-4xl text-accent sm:text-5xl" : "text-2xl text-ink"}`}>
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className={`mt-2 font-semibold leading-snug ${s.featured ? "text-lg" : ""}`}>{s.label}</span>
              <span className="mt-1.5 text-sm leading-relaxed text-muted">{s.context}</span>
              <span className="mt-3 hidden text-xs font-semibold text-muted opacity-0 md:block transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                See it in Experience ↓
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
