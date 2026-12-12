"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import ThemeToggle from "../ThemeToggle";
import { DWELL, useDeck } from "./Deck";
import { useDialog } from "./Sheet";

const scenes = site.scenes;
const pad = (n: number) => String(n).padStart(2, "0");

// Everything that stays on screen while scenes change: top bar, side rail, counter, next button, menu.
export default function Chrome() {
  const { deck, active, go, auto, setAuto } = useDeck();
  const [menu, setMenu] = useState(false);
  const last = active === scenes.length - 1;

  return (
    <div className="text-ink">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-line bg-bg/85 backdrop-blur-md deck:border-transparent deck:bg-transparent deck:backdrop-blur-none">
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 sm:px-8 deck:py-5">
          <a href="#top" onClick={(e) => deck && (e.preventDefault(), go(0))} className="group flex items-center gap-3" data-cursor="Start">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-ink font-mono text-sm font-bold text-bg transition-transform group-hover:-rotate-6">
              SB
            </span>
            <span className="text-sm font-bold max-sm:hidden">{site.name}</span>
          </a>
          <div className="flex items-center gap-2">
            <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-primary rounded-md px-3.5 py-1.5 text-sm font-bold">
              Resume
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenu(true)}
              aria-haspopup="dialog"
              className="btn-secondary inline-flex h-9 items-center gap-2 rounded-md px-3 font-mono text-xs font-bold"
            >
              <span className="flex flex-col gap-[3px]" aria-hidden="true">
                <span className="block h-[2px] w-4 bg-current" />
                <span className="block h-[2px] w-2.5 bg-current" />
              </span>
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Side rail: one tick per scene. Deck only. */}
      <nav aria-label="Scenes" className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 deck:block">
        <ol className="flex flex-col items-end gap-3.5">
          {scenes.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={i === active ? "step" : undefined}
                className="group flex items-center gap-3 py-0.5"
              >
                <span
                  className={`font-mono text-[11px] font-semibold uppercase tracking-widest transition-all duration-300 ${
                    i === active ? "text-ink opacity-100" : "translate-x-2 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {s.label}
                </span>
                <span
                  className={`block h-[3px] rounded-full transition-all duration-300 ${
                    i === active ? "w-9 bg-pop" : "w-4 bg-line group-hover:w-6 group-hover:bg-muted"
                  }`}
                />
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {/* Bottom left: where you are, plus the auto-play switch. Deck only. */}
      <div className="fixed bottom-6 left-8 z-30 hidden items-end gap-3 font-mono deck:flex">
      <div aria-hidden="true" className="flex items-end gap-3">
        <span className="relative h-7 overflow-hidden text-2xl font-bold leading-7">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={active}
              className="block"
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {pad(active + 1)}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className="pb-0.5 text-xs text-muted">/ {pad(scenes.length)}</span>
        <span className="mb-2 ml-1 block h-[2px] w-24 overflow-hidden bg-line">
          <motion.span
            className="block h-full origin-left bg-accent"
            animate={{ scaleX: (active + 1) / scenes.length }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>
      </div>
        <button
          type="button"
          data-autoplay
          aria-pressed={auto}
          onClick={() => setAuto(!auto)}
          data-cursor={auto ? "Pause" : "Play"}
          className="ml-3 flex items-center gap-2 rounded-full border-2 border-line px-3 py-1.5 text-[11px] font-semibold text-muted transition-colors hover:border-edge hover:text-ink"
        >
          <span aria-hidden="true" className="relative block h-3 w-3">
            {auto ? (
              <span className="flex h-full justify-between px-[1px]">
                <span className="block w-[3px] bg-current" />
                <span className="block w-[3px] bg-current" />
              </span>
            ) : (
              <span className="block h-0 w-0 border-y-[6px] border-l-[10px] border-y-transparent border-l-current" />
            )}
          </span>
          {auto ? "Auto-play on" : "Auto-play paused"}
          {auto ? (
            <span aria-hidden="true" className="block h-[2px] w-10 overflow-hidden bg-line">
              <motion.span
                key={active}
                className="block h-full origin-left bg-pop"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: DWELL / 1000, ease: "linear" }}
              />
            </span>
          ) : null}
        </button>
      </div>

      {/* Bottom right: next scene. Deck only. */}
      <button
        type="button"
        onClick={() => go(last ? 0 : active + 1)}
        data-cursor={last ? "Restart" : "Next"}
        className="group fixed bottom-6 right-8 z-30 hidden items-center gap-3 font-mono text-xs font-semibold deck:flex"
      >
        <span className="text-muted transition-colors group-hover:text-ink short:hidden">
          {last ? "Back to start" : `Next: ${scenes[active + 1].label}`}
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-edge transition-colors group-hover:bg-accent group-hover:text-on-accent">
          <motion.span
            aria-hidden="true"
            animate={last ? { y: 0 } : { y: [0, 3, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            {last ? "↑" : "↓"}
          </motion.span>
        </span>
      </button>

      <Menu open={menu} onClose={() => setMenu(false)} />
    </div>
  );
}

// Full-screen menu: every scene as a big numbered line.
function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { active, go } = useDeck();
  const ref = useRef<HTMLDivElement>(null);
  useDialog(open, onClose, ref);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[55] flex flex-col bg-brand text-on-accent"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(100% 0 0% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between px-5 py-3.5 sm:px-8 deck:py-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em]">Menu</p>
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              className="inline-flex h-9 items-center gap-2 rounded-md border-2 border-current px-3 font-mono text-xs font-bold"
            >
              <span aria-hidden="true">✕</span> Close
            </button>
          </div>
          <nav aria-label="Scenes" className="flex flex-1 items-center px-5 sm:px-12 lg:px-24">
            <ol className="w-full">
              {scenes.map((s, i) => (
                <motion.li
                  key={s.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={`#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onClose();
                      window.setTimeout(() => go(i), 380);
                    }}
                    className="group flex items-baseline gap-4 border-b border-current/25 py-2 sm:gap-8"
                  >
                    <span className="font-mono text-sm opacity-70">{pad(i + 1)}</span>
                    <span className="text-[clamp(2rem,min(7vw,7.5vh),5rem)] font-extrabold leading-[1.05] tracking-tighter transition-transform duration-300 group-hover:translate-x-4">
                      {s.label}
                    </span>
                    {i === active ? <span className="ml-auto font-mono text-xs uppercase tracking-widest opacity-80">You are here</span> : null}
                  </a>
                </motion.li>
              ))}
            </ol>
          </nav>
          <div className="flex flex-wrap gap-x-6 gap-y-2 px-5 pb-6 font-mono text-xs font-semibold sm:px-12 lg:px-24">
            <a href={`mailto:${site.links.email}`} className="underline-offset-4 hover:underline">
              {site.links.email}
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              LinkedIn
            </a>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              GitHub
            </a>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
