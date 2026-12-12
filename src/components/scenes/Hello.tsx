"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { site } from "@/content/site";
import ApiConsole from "../ApiConsole";
import { useShown } from "../deck/Deck";
import Scene from "../deck/Scene";
import Magnetic from "../fx/Magnetic";
import { CheckIcon, GitHubIcon, LinkedInIcon } from "../Icons";
import Reveal from "../Reveal";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;
const iconLink = "flex rounded-md border-2 border-line p-2.5 text-muted transition-colors hover:border-edge hover:text-ink";

// The name, one letter at a time, rising out of a mask.
function Name() {
  const ref = useRef<HTMLHeadingElement>(null);
  const shown = useShown(ref);
  const words = site.name.split(" ");
  let n = 0;
  return (
    <h1
      ref={ref}
      aria-label={site.name}
      className="flex flex-wrap gap-x-[0.25em] text-[clamp(3.25rem,min(10.5vw,17vh),10rem)] font-extrabold leading-[0.92] tracking-tighter"
    >
      {words.map((w, wi) => (
        <span key={w} aria-hidden="true" className="inline-flex overflow-hidden pb-[0.06em]">
          {[...w].map((ch, ci) => {
            const i = n++;
            return (
              <motion.span
                key={ci}
                data-reveal
                className="inline-block"
                initial={{ y: "105%" }}
                animate={shown ? { y: "0%", transition: { delay: 0.05 + i * 0.035, duration: 0.8, ease: [0.22, 1, 0.36, 1] } } : { y: "105%", transition: { duration: 0 } }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi === words.length - 1 ? <span className="text-pop">.</span> : null}
        </span>
      ))}
    </h1>
  );
}

export default function Hello() {
  return (
    <Scene index={0}>
      <Reveal>
        <p className="mb-4 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pop opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-pop" />
          </span>
          <span className="sm:hidden">{site.roleShort}</span>
          <span className="max-sm:hidden">{site.role}</span>
          <span className="text-muted">· open to opportunities</span>
        </p>
      </Reveal>
      <Name />

      <div className="mt-8 grid gap-10 deck:mt-[4vh] md:grid-cols-[1.25fr_1fr] md:items-start lg:gap-16">
        <div>
          <Reveal delay={0.35}>
            <p className="max-w-xl text-xl font-semibold leading-snug sm:text-2xl">{site.headline}</p>
          </Reveal>
          <Reveal delay={0.45}>
            <p className="mt-3 max-w-xl leading-relaxed text-muted short:hidden">{site.heroLine}</p>
          </Reveal>
          <Reveal delay={0.55}>
            <ul className="mt-4 grid gap-1.5 text-sm font-medium" aria-label="Highlights">
              {site.proof.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.65}>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href={site.resumeUrl} download="Shresty-Bohra-Resume.pdf" data-cursor="Download" className="btn-primary inline-block rounded-md px-5 py-2.5 text-sm font-bold">
                  Download resume
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn-secondary inline-block rounded-md px-5 py-2.5 text-sm font-bold">
                  Contact me
                </a>
              </Magnetic>
              <span className="flex gap-2">
                <a href={site.links.github} {...external} aria-label="GitHub profile" className={iconLink}>
                  <GitHubIcon />
                </a>
                <a href={site.links.linkedin} {...external} aria-label="LinkedIn profile" className={iconLink}>
                  <LinkedInIcon />
                </a>
              </span>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.5} y={40} className="mx-auto w-full max-w-md short:max-w-sm">
          <ApiConsole />
        </Reveal>
      </div>
    </Scene>
  );
}
