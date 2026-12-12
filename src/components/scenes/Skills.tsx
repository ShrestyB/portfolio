"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { useDeck, useShown } from "../deck/Deck";
import Scene, { SceneTitle } from "../deck/Scene";
import Reveal from "../Reveal";

const groups = site.skills;

export default function Skills() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [hovering, setHovering] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const shown = useShown(box);
  const { deck } = useDeck();

  // Until the visitor takes over, step through the groups on their own. Pauses while the mouse is over the
  // skills; any click, tap or key press there stops it for good.
  useEffect(() => {
    if (touched || hovering || !shown) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % groups.length), 2600);
    return () => window.clearInterval(id);
  }, [touched, hovering, shown]);

  function pick(i: number) {
    setTouched(true);
    setActive(i);
  }

  function onKey(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" || (!deck && e.key === "ArrowDown") ? 1 : e.key === "ArrowLeft" || (!deck && e.key === "ArrowUp") ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + groups.length) % groups.length;
    pick(next);
    tabs.current[next]?.focus();
  }

  return (
    <Scene index={3}>
      <Reveal>
        <SceneTitle index={3} title="Skills" sub="What I use at work, grouped. Pick a group." />
      </Reveal>

      <div
        ref={box}
        className="grid gap-8 md:grid-cols-[16rem_1fr] lg:gap-14"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        onPointerDown={() => setTouched(true)}
        onKeyDown={() => setTouched(true)}
      >
        <Reveal delay={0.1}>
          <div role="tablist" aria-label="Skill groups" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-wrap gap-2 md:flex-col md:gap-0">
            {groups.map((g, i) => (
              <button
                key={g.group}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`skill-tab-${i}`}
                aria-selected={i === active}
                aria-controls="skill-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => pick(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
                className={`group relative flex items-center justify-between gap-4 text-left transition-colors max-md:rounded-full max-md:border-2 max-md:px-4 max-md:py-1.5 max-md:text-sm max-md:font-semibold md:border-b-2 md:border-line md:py-3 ${
                  i === active ? "text-ink max-md:border-accent max-md:bg-accent max-md:text-on-accent" : "text-muted hover:text-ink max-md:border-line"
                }`}
              >
                <span className="md:text-xl md:font-bold md:tracking-tight">{g.group}</span>
                <span className="font-mono text-xs max-md:hidden">{String(g.items.length).padStart(2, "0")}</span>
                {i === active ? (
                  <motion.span layoutId="skill-bar" className="absolute -bottom-[2px] left-0 hidden h-[2px] w-full bg-accent md:block" />
                ) : null}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${active}`}
            className="relative min-h-[14rem] rounded-2xl border-2 border-line bg-surface/70 p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div key={active} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
                <motion.p
                  className="text-[clamp(2.5rem,min(6vw,9vh),5rem)] font-extrabold leading-none tracking-tighter text-accent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {groups[active].group}
                </motion.p>
                <ul className="mt-6 flex flex-wrap gap-3">
                  {groups[active].items.map((s, i) => (
                    <motion.li
                      key={s}
                      className="rounded-full border-2 border-edge bg-bg px-4 py-2 text-lg font-semibold sm:px-5 sm:text-xl"
                      initial={{ opacity: 0, y: 24, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ delay: 0.08 + i * 0.05, type: "spring", stiffness: 320, damping: 22 }}
                    >
                      {s}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

    </Scene>
  );
}
