"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site, type CaseStudy } from "@/content/site";
import Scene, { SceneTitle } from "../deck/Scene";
import Sheet from "../deck/Sheet";
import Tilt from "../fx/Tilt";
import { ArrowIcon, CheckIcon, GitHubIcon, PlayIcon } from "../Icons";
import Reveal from "../Reveal";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const cases = site.caseStudies;

// Each case study opens as a short walkthrough, one step per screen.
const steps: { key: "problem" | "ownership" | "design" | "tradeoff" | "outcome"; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "ownership", label: "My part" },
  { key: "design", label: "Design" },
  { key: "tradeoff", label: "Trade-off" },
  { key: "outcome", label: "Outcome" },
];

// The change test as a button: "run" it to see which classes had to change.
function ChangeTest({ c }: { c: CaseStudy }) {
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function run() {
    setState("running");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("done"), 1100);
  }

  return (
    <div className="rounded-xl border-2 border-dashed border-edge p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-sm text-muted">change test: {c.changeAction}</p>
        <button
          type="button"
          onClick={run}
          disabled={state === "running"}
          className="btn-primary inline-flex items-center gap-1.5 rounded-md px-4 py-2 font-mono text-sm font-bold disabled:opacity-60"
        >
          <PlayIcon className="h-3.5 w-3.5" />
          {state === "done" ? "Run again" : "Run change test"}
        </button>
      </div>
      <div className="mt-4 min-h-[3.5rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {state === "idle" ? (
            <motion.p key="idle" exit={{ opacity: 0 }} className="font-mono text-sm text-muted">
              Press run to see what the new feature touched.
            </motion.p>
          ) : null}
          {state === "running" ? (
            <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="font-mono text-sm text-muted">Applying change and diffing classes…</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                <motion.div className="h-full bg-accent" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 1.05, ease: "easeInOut" }} />
              </div>
            </motion.div>
          ) : null}
          {state === "done" ? (
            <motion.p
              key="done"
              initial={{ opacity: 0, scale: 0.95, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="flex items-start gap-2 text-lg font-bold"
            >
              <span className="mt-1 rounded-full bg-accent p-0.5 text-on-accent">
                <CheckIcon className="h-4 w-4" />
              </span>
              {c.changeTest}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Walkthrough({ c, step, dir }: { c: CaseStudy; step: number; dir: number }) {
  const s = steps[step];
  return (
    <div>
      <p className="font-mono text-xs font-semibold text-muted">{c.language}</p>
      <h3 className="mt-1 text-4xl font-extrabold tracking-tighter sm:text-5xl">{c.title}</h3>

      <ol className="mt-6 grid grid-cols-5 gap-1.5" aria-label="Steps">
        {steps.map((t, i) => (
          <li key={t.key} aria-current={i === step ? "step" : undefined}>
            <span className={`block h-1.5 rounded-full transition-colors duration-300 ${i <= step ? "bg-accent" : "bg-line"}`} />
            <span className={`mt-2 block font-mono text-[10px] font-semibold uppercase tracking-wider sm:text-[11px] ${i === step ? "text-ink" : "text-muted"}`}>
              {t.label}
            </span>
          </li>
        ))}
      </ol>

      <div className="relative mt-10 min-h-[16rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div
            key={`${c.title}-${step}`}
            custom={dir}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 60 }),
              center: { opacity: 1, x: 0 },
              leave: (d: number) => ({ opacity: 0, x: d * -60 }),
            }}
            initial="enter"
            animate="center"
            exit="leave"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">
              {String(step + 1).padStart(2, "0")} · {s.label}
            </p>
            {s.key === "outcome" ? (
              <div className="mt-4 space-y-6">
                <ChangeTest c={c} />
                <a href={c.link} {...external} className="group inline-flex items-center gap-1.5 font-bold text-accent">
                  View the code on GitHub
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            ) : (
              <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-[1.7rem]">{c[s.key]}</p>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);

  function openCase(i: number) {
    setDir(1);
    setStep(0);
    setOpen(i);
  }
  function move(by: number) {
    if (open === null) return;
    const next = step + by;
    if (next < 0) return;
    setDir(by);
    if (next >= steps.length) {
      // After the last step, carry on into the next case study.
      setStep(0);
      setOpen((open + 1) % cases.length);
      return;
    }
    setStep(next);
  }

  const moveRef = useRef(move);
  useEffect(() => {
    moveRef.current = move;
  });
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") moveRef.current(1);
      if (e.key === "ArrowLeft") moveRef.current(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const last = step === steps.length - 1;

  return (
    <Scene index={5}>
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SceneTitle index={5} title="Projects" sub={site.caseStudiesIntro} />
          <a
            href={site.caseStudiesRepo}
            {...external}
            className="btn-secondary mb-8 inline-flex shrink-0 items-center gap-1.5 self-start rounded-md px-3 py-1.5 text-sm font-semibold sm:self-auto deck:mb-[4vh]"
          >
            <GitHubIcon className="h-4 w-4" /> All case studies
          </a>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-2">
        {cases.map((c, i) => (
          <Reveal key={c.title} delay={0.1 + i * 0.1} y={50}>
            <Tilt className="h-full">
              <button
                type="button"
                onClick={() => openCase(i)}
                aria-haspopup="dialog"
                data-cursor="Walk through"
                className="brut group flex h-full min-h-[clamp(13rem,32vh,18rem)] w-full flex-col bg-card p-6 text-left transition-colors hover:bg-card-hover sm:p-7"
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs font-semibold text-accent">Case study {String(i + 1).padStart(2, "0")}</span>
                  <span className="font-mono text-xs text-muted">{c.language}</span>
                </span>
                <span className="mt-3 text-3xl font-extrabold tracking-tighter sm:text-4xl">{c.title}</span>
                <span className="mt-3 line-clamp-2 leading-relaxed text-muted">{c.problem}</span>
                <span className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                  <span className="rounded-full border-2 border-line px-3 py-1 font-mono text-[11px] font-semibold">change test: {c.changeAction}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-bold">
                    Walk through it
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </button>
            </Tilt>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.35}>
        <h3 className="mt-8 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted deck:mt-[4vh]">College projects</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {site.earlierProjects.map((p) => (
            <li key={p.title}>
              <a
                href={p.link}
                {...external}
                title={p.description}
                className="group flex h-full flex-col rounded-lg border-2 border-line px-4 py-3 transition-colors hover:border-edge"
              >
                <span className="flex items-center justify-between text-sm font-semibold">
                  {p.title}
                  <ArrowIcon className="h-3.5 w-3.5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </span>
                <span className="mt-1 text-xs leading-relaxed text-muted short:hidden lg:line-clamp-1">{p.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>

      <Sheet
        open={open !== null}
        onClose={() => setOpen(null)}
        label={open !== null ? `Case study ${open + 1} of ${cases.length}` : "Case study"}
        footer={
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={step === 0}
              className="btn-secondary rounded-md px-4 py-2 text-sm font-bold disabled:opacity-40"
            >
              ← Back
            </button>
            <span className="font-mono text-xs text-muted max-sm:hidden">Arrow keys work too</span>
            <button type="button" onClick={() => move(1)} className="btn-primary rounded-md px-4 py-2 text-sm font-bold">
              {last && open !== null ? `Next: ${cases[(open + 1) % cases.length].title} →` : "Next →"}
            </button>
          </div>
        }
      >
        {open !== null ? <Walkthrough c={cases[open]} step={step} dir={dir} /> : null}
      </Sheet>
    </Scene>
  );
}
