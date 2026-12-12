"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { site } from "@/content/site";
import Scene, { SceneTitle } from "../deck/Scene";
import Odometer from "../fx/Odometer";
import Tilt from "../fx/Tilt";
import Reveal from "../Reveal";

type Stat = (typeof site.stats)[number];

// A card that flips over on click: the number on the front, why it mattered on the back.
function StatCard({ s, i }: { s: Stat; i: number }) {
  const [flipped, setFlipped] = useState(false);
  const face = "absolute inset-0 flex flex-col p-5 [backface-visibility:hidden] sm:p-6";
  const front = s.featured ? "brut bg-brand text-on-accent" : "brut bg-card";
  return (
    <Tilt className="h-full">
      <button
        type="button"
        aria-pressed={flipped}
        onClick={() => setFlipped((f) => !f)}
        data-cursor={flipped ? "Flip back" : "Why?"}
        className="block h-[clamp(15rem,40vh,21rem)] w-full text-left [perspective:1200px]"
      >
        <motion.span
          className="relative block h-full w-full [transform-style:preserve-3d]"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 150, damping: 19 }}
        >
          <span className={`${face} ${front}`}>
            <span className={`font-mono text-[11px] font-semibold uppercase tracking-widest ${s.featured ? "opacity-80" : "text-muted"}`}>
              {s.featured ? "Outcome" : "Ownership"}
            </span>
            <span className="mt-auto flex items-baseline text-[clamp(3.25rem,min(6.5vw,11vh),6rem)] font-extrabold tracking-tighter">
              <Odometer value={String(s.value)} delay={i * 0.12} />
              <span className="text-[0.45em] tracking-tight">{s.suffix}</span>
            </span>
            <span className="mt-2 font-semibold leading-snug">{s.label}</span>
            <span className={`mt-4 font-mono text-[11px] font-semibold ${s.featured ? "opacity-80" : "text-accent"}`}>Tap to see why ↻</span>
          </span>
          <span className={`${face} brut ${s.featured ? "bg-card-back-featured" : "bg-card-back"} [transform:rotateY(180deg)]`}>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              {s.value}
              {s.suffix} {s.label}
            </span>
            <span className="mt-3 text-[15px] leading-relaxed">{s.context}</span>
            <span className="mt-auto pt-3 font-mono text-[11px] font-semibold text-muted">Tap to flip back ↻</span>
          </span>
        </motion.span>
      </button>
    </Tilt>
  );
}

export default function Impact() {
  return (
    <Scene index={1}>
      <Reveal>
        <SceneTitle index={1} title="Engineering impact" sub="What changed because of my work. Each card flips over to show why it mattered." />
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {site.stats.map((s, i) => (
          <Reveal key={s.label} delay={0.1 + i * 0.08} y={40}>
            <StatCard s={s} i={i} />
          </Reveal>
        ))}
      </div>
    </Scene>
  );
}
