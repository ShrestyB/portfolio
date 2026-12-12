"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import Scene, { SceneTitle } from "../deck/Scene";
import Sheet from "../deck/Sheet";
import Tilt from "../fx/Tilt";
import { ArrowIcon } from "../Icons";
import Reveal from "../Reveal";

// Oldest first, so the track reads left to right as a journey.
const roles = [...site.experience].reverse();
const yearOf = (dates: string) => dates.match(/\d{4}/)?.[0] ?? "";
const ei = "Educational Initiatives";

function RolePanel({ index }: { index: number }) {
  const r = roles[index];
  return (
    <>
    <span className="sr-only" aria-live="polite">
      Role {index + 1} of {roles.length}: {r.title}
    </span>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={index}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -30 }}
        transition={{ duration: 0.3 }}
      >
        <p className="font-mono text-xs font-semibold text-accent">
          {r.dates}
          {r.current ? <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-on-accent">Now</span> : null}
        </p>
        <h3 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{r.title}</h3>
        <p className="mt-2 text-muted">
          {r.company} · {r.location}
        </p>
        {r.company === ei ? <p className="mt-1 font-mono text-xs text-muted">{site.progression[ei]}</p> : null}
        <ul className="mt-8 space-y-4">
          {r.points.map((p, i) => (
            <motion.li
              key={p}
              className="flex gap-4 leading-relaxed"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.07 }}
            >
              <span className="mt-1 font-mono text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span>{p}</span>
            </motion.li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Tools">
          {r.tech.map((t) => (
            <li key={t} className="rounded-full border-2 border-line px-3 py-1 font-mono text-xs">
              {t}
            </li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
    </>
  );
}

export default function Experience() {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState(roles.length - 1);
  const shownYear = yearOf(roles[hover].dates);
  const eiCount = roles.filter((r) => r.company === ei).length;

  // Left and right arrows step through roles while the panel is open.
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : Math.min(roles.length - 1, o + 1)));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : Math.max(0, o - 1)));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <Scene index={2}>
      {/* The year of the role under the mouse, huge and faint behind the track. */}
      <div aria-hidden="true" className="pointer-events-none absolute right-28 top-[9%] hidden overflow-hidden deck:block">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={shownYear}
            className="text-outline block text-[clamp(7rem,16vw,15rem)] font-extrabold leading-none tracking-tighter"
            initial={{ y: "60%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-60%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {shownYear}
          </motion.span>
        </AnimatePresence>
      </div>

      <Reveal>
        <SceneTitle index={2} title="Experience" sub={<>{ei}: {site.progression[ei]}. Open any role to read what I built.</>} />
      </Reveal>

      {/* Employer brackets above the track (desktop). */}
      <Reveal delay={0.1} className="hidden lg:grid lg:grid-cols-4 lg:gap-5">
        <p className="border-t-2 border-line pt-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted">
          {roles[0].company}
        </p>
        <p className="col-span-3 border-t-2 border-accent pt-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
          {ei} · {eiCount} roles
        </p>
      </Reveal>

      <ol className="relative mt-3 grid gap-5 lg:grid-cols-4">
        {roles.map((r, i) => (
          <li key={r.title} onPointerEnter={() => setHover(i)} onFocus={() => setHover(i)}>
            <Reveal delay={0.15 + i * 0.09} x={-30} y={0} className="h-full">
              <Tilt className="h-full" max={5}>
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  data-cursor="Open"
                  aria-haspopup="dialog"
                  className={`group flex h-full min-h-[clamp(14rem,36vh,19rem)] w-full flex-col p-5 text-left transition-colors ${
                    r.current ? "brut bg-brand text-on-accent" : "brut bg-card hover:bg-card-hover"
                  }`}
                >
                  <span className={`font-mono text-[11px] font-semibold ${r.current ? "opacity-85" : "text-accent"}`}>{r.dates}</span>
                  <span className="mt-3 text-lg font-extrabold leading-tight tracking-tight">{r.title}</span>
                  <span className={`mt-1 text-sm ${r.current ? "opacity-85" : "text-muted"}`}>{r.company}</span>
                  <span className={`mt-3 line-clamp-3 text-sm leading-relaxed ${r.current ? "opacity-90" : "text-muted"}`}>{r.points[0]}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold">
                    Read more
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ol>

      <Sheet
        open={open !== null}
        onClose={() => setOpen(null)}
        label={open !== null ? `Role ${open + 1} of ${roles.length}` : "Role"}
        footer={
          open !== null ? (
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setOpen(Math.max(0, open - 1))}
                disabled={open === 0}
                className="btn-secondary rounded-md px-4 py-2 text-sm font-bold disabled:opacity-40"
              >
                ← Earlier role
              </button>
              <span className="flex gap-1.5" aria-hidden="true">
                {roles.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all ${i === open ? "w-6 bg-accent" : "w-1.5 bg-line"}`} />
                ))}
              </span>
              <button
                type="button"
                onClick={() => setOpen(Math.min(roles.length - 1, open + 1))}
                disabled={open === roles.length - 1}
                className="btn-primary rounded-md px-4 py-2 text-sm font-bold disabled:opacity-40"
              >
                Next role →
              </button>
            </div>
          ) : null
        }
      >
        {open !== null ? <RolePanel index={open} /> : null}
      </Sheet>
    </Scene>
  );
}
