"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";
import { site } from "@/content/site";

const endpoints = site.endpoints;

// Colours JSON keys and strings; works on half-typed text too.
function highlight(text: string) {
  const parts: React.ReactNode[] = [];
  const re = /("(?:[^"\\]|\\.)*"?)(\s*:)?/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    parts.push(
      <span key={i} className={m[2] ? "text-accent" : "text-ink"}>
        {m[1]}
      </span>,
    );
    if (m[2]) parts.push(m[2]);
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type Phase = "loading" | "typing" | "done";

// A small API console. Each endpoint is a tab (arrow keys move between them); picking one shows a short
// loading state, then its JSON response types itself out.
export default function ApiConsole() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>("loading");
  const [first, setFirst] = useState(true);
  const [copied, setCopied] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const copyTimer = useRef<number | undefined>(undefined);
  const body = endpoints[active].body;
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(body);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard can be blocked; nothing else depends on it.
    }
  }

  useEffect(() => {
    if (reduce) return;
    let n = 0;
    let id: number | undefined;
    const start = window.setTimeout(
      () => {
        setPhase("typing");
        id = window.setInterval(() => {
          n += 2;
          setTyped(Math.min(n, body.length));
          if (n >= body.length) {
            window.clearInterval(id);
            setPhase("done");
          }
        }, 16);
      },
      first ? 900 : 350,
    );
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [body, reduce, first]);

  function pick(i: number) {
    if (i === active) return;
    setFirst(false);
    setTyped(0);
    setPhase("loading");
    setActive(i);
  }

  function onKey(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const jump = e.key === "Home" ? 0 : e.key === "End" ? endpoints.length - 1 : null;
    if (!step && jump === null) return;
    e.preventDefault();
    const next = jump ?? (active + step + endpoints.length) % endpoints.length;
    pick(next);
    tabs.current[next]?.focus();
  }

  const done = reduce || phase === "done";
  const shown = reduce ? body : body.slice(0, typed);

  return (
    <div className="w-full">
      <p id="console-hint" className="mb-2 font-mono text-xs text-muted">
        <span className="text-accent">try it:</span> pick an endpoint
      </p>
      <div className="overflow-hidden rounded-lg border-2 border-line bg-surface text-left shadow-[4px_4px_0_0_var(--border)]">
        <div className="flex items-center gap-2 border-b-2 border-line px-3 py-2.5">
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] font-bold text-muted">GET</span>
          <span className="font-mono text-xs text-muted">
            api/shresty<span className="text-ink">{endpoints[active].path}</span>
          </span>
          <span className="ml-auto font-mono text-[11px] font-bold" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={done ? `ok-${active}` : "wait"}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className={done ? "text-ink" : "text-muted"}
              >
                {done ? "200 OK" : "sending…"}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>

        <div role="tablist" aria-label="Endpoints" aria-describedby="console-hint" onKeyDown={onKey} className="flex border-b-2 border-line font-mono text-xs">
          {endpoints.map((e, i) => (
            <button
              key={e.path}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              id={`endpoint-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls="endpoint-panel"
              tabIndex={i === active ? 0 : -1}
              onClick={() => pick(i)}
              className={`relative flex-1 px-3 py-2.5 font-semibold transition-colors ${i === active ? "text-ink" : "text-muted hover:bg-bg hover:text-ink"} ${i ? "border-l-2 border-line" : ""}`}
            >
              {i === active ? (
                <motion.span
                  layoutId="endpoint-tab"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 35 }}
                />
              ) : null}
              <span className="relative">{e.path}</span>
            </button>
          ))}
        </div>

        <pre
          id="endpoint-panel"
          role="tabpanel"
          aria-labelledby={`endpoint-tab-${active}`}
          tabIndex={0}
          className="min-h-[10.5rem] overflow-x-auto px-4 py-3 font-mono text-[12.5px] leading-relaxed text-muted"
        >
          {phase === "loading" && !reduce ? (
            <span className="inline-flex gap-1 pt-1" aria-label="Loading">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1.5 w-1.5 rounded-full bg-accent"
                  animate={{ opacity: [0.2, 1, 0.2] }}
                  transition={{ repeat: Infinity, duration: 0.9, delay: d * 0.15 }}
                />
              ))}
            </span>
          ) : (
            <code>
              {highlight(shown)}
              {!done ? <span className="ml-px inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" /> : null}
            </code>
          )}
        </pre>
        <div className="flex items-center justify-between border-t-2 border-line px-3 py-2 font-mono text-[11px] text-muted">
          <span>Example response · illustrative</span>
          <button
            type="button"
            onClick={copy}
            disabled={!done}
            className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold transition-colors hover:text-ink disabled:opacity-40"
          >
            {copied ? <CheckIcon className="h-3.5 w-3.5" /> : <CopyIcon className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy JSON"}
          </button>
        </div>
      </div>
    </div>
  );
}
