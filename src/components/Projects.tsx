"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site, type CaseStudy } from "@/content/site";
import { ArrowIcon, CheckIcon, GitHubIcon, PlayIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

// The change test as a button: "run" it to see which classes had to change.
function ChangeTest({ c }: { c: CaseStudy }) {
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function run() {
    setState("running");
    timer.current = window.setTimeout(() => setState("done"), 1100);
  }

  return (
    <div className="mt-5 border-2 border-dashed border-line p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-xs text-muted">
          <span className="font-semibold uppercase tracking-widest text-[11px]">Outcome</span> · change test: {c.changeAction}
        </p>
        <button
          type="button"
          onClick={run}
          disabled={state === "running"}
          className="btn-primary inline-flex shrink-0 items-center gap-1.5 rounded px-2.5 py-1 font-mono text-xs font-bold disabled:opacity-60"
        >
          <PlayIcon className="h-3 w-3" />
          {state === "done" ? "Run again" : "Run"}
        </button>
      </div>
      <div className="mt-3 min-h-[3rem]" aria-live="polite">
        <AnimatePresence mode="wait">
          {state === "idle" ? (
            <motion.p key="idle" exit={{ opacity: 0 }} className="font-mono text-xs text-muted">
              Press run to see what the new feature touched.
            </motion.p>
          ) : null}
          {state === "running" ? (
            <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="font-mono text-xs text-muted">Applying change and diffing classes…</p>
              <div className="mt-2 h-1.5 overflow-hidden bg-line">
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
              className="flex items-start gap-2 font-semibold"
            >
              <span className="mt-0.5 rounded-full bg-accent p-0.5 text-on-accent">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              {c.changeTest}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}

const storyRows: { key: "problem" | "ownership" | "design" | "tradeoff"; label: string }[] = [
  { key: "problem", label: "Problem" },
  { key: "ownership", label: "My part" },
  { key: "design", label: "Design" },
  { key: "tradeoff", label: "Trade-off" },
];

export default function Projects() {
  return (
    <Section id="projects" index="03" title="Projects" band>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold">Design case studies</h3>
          <p className="mt-1 max-w-xl text-muted">{site.caseStudiesIntro}</p>
        </div>
        <a
          href={site.caseStudiesRepo}
          {...external}
          className="btn-secondary inline-flex shrink-0 items-center gap-1.5 self-start rounded-md px-3 py-1.5 text-sm font-semibold sm:self-auto"
        >
          <GitHubIcon className="h-4 w-4" /> All case studies
        </a>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {site.caseStudies.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <article className="brut flex h-full flex-col bg-surface p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="text-xl font-bold">{c.title}</h4>
                <span className="font-mono text-xs text-muted">{c.language}</span>
              </div>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                {storyRows.map((row) => (
                  <div key={row.key} className="grid gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-3">
                    <dt className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted sm:pt-0.5">{row.label}</dt>
                    <dd className={row.key === "problem" ? "text-ink" : "text-muted"}>{c[row.key]}</dd>
                  </div>
                ))}
              </dl>
              <ChangeTest c={c} />
              <a href={c.link} {...external} className="group mt-auto inline-flex items-center gap-1 self-start pt-5 text-sm font-bold text-accent">
                View code<span className="sr-only">: {c.title}</span>
                <ArrowIcon className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <h3 className="mt-14 font-mono text-xs font-semibold uppercase tracking-widest text-muted">College projects</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {site.earlierProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05} y={12}>
            <a
              href={p.link}
              {...external}
              className="group flex h-full flex-col rounded-lg border-2 border-line p-4 transition-colors hover:border-edge"
            >
              <span className="flex items-center justify-between font-semibold">
                {p.title}
                <ArrowIcon className="h-3.5 w-3.5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </span>
              <span className="mt-1.5 text-sm leading-relaxed text-muted">{p.description}</span>
              <span className="mt-3 font-mono text-[11px] text-muted">{p.tech.join(" · ")}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
