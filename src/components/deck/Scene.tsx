"use client";

import { site } from "@/content/site";
import { SceneIndex, useDeck } from "./Deck";

// One full-screen scene. In the deck only the active one is visible (see globals.css); the others are inert,
// so Tab never lands on something hidden.
export default function Scene({
  index,
  children,
  dark = false,
}: {
  index: number;
  children: React.ReactNode;
  dark?: boolean;
}) {
  const { deck, active } = useDeck();
  const { id, label } = site.scenes[index];
  const isActive = active === index;
  return (
    <SceneIndex.Provider value={index}>
      <section
        id={id}
        aria-label={label}
        data-active={isActive}
        inert={deck && !isActive}
        className={`scene dots relative flex flex-col deck:min-h-[100svh] overflow-hidden bg-bg text-ink ${dark ? "dark" : ""}`}
      >
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute -bottom-[0.18em] -right-[0.04em] select-none text-[clamp(10rem,32vw,30rem)] font-extrabold leading-none tracking-tighter"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-14 pt-20 sm:px-8 lg:px-12 deck:pb-20 deck:pt-24 deck:pr-28">
          {children}
        </div>
      </section>
    </SceneIndex.Provider>
  );
}

// Eyebrow ("03 / Experience"), big title and an optional line under it.
export function SceneTitle({ index, title, sub }: { index: number; title: string; sub?: React.ReactNode }) {
  return (
    <div className="mb-8 deck:mb-[4vh]">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">
        {String(index + 1).padStart(2, "0")} / {site.scenes[index].label}
      </p>
      <h2 className="mt-2 text-[clamp(2.5rem,min(6vw,9vh),5.5rem)] font-extrabold leading-[0.95] tracking-tighter">{title}</h2>
      {sub ? <div className="mt-3 max-w-2xl text-muted sm:text-lg">{sub}</div> : null}
    </div>
  );
}
