"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import ApiConsole from "./ApiConsole";
import { CheckIcon, GitHubIcon, LinkedInIcon } from "./Icons";
import Stats from "./Stats";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
});

const iconLink =
  "rounded-md border-2 border-line p-2.5 text-muted transition-colors hover:border-edge hover:text-ink";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="mx-auto max-w-7xl px-4 pb-12 pt-10 sm:px-6 lg:px-10 sm:pt-14">
      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:items-start lg:gap-16">
        <div>
          <motion.p {...rise(0)} className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="sm:hidden">{site.roleShort}</span>
            <span className="hidden sm:inline">{site.role}</span>
          </motion.p>
          <motion.h1 {...rise(0.06)} id="hero-title" className="mt-3 text-5xl font-extrabold tracking-tighter sm:text-7xl">
            {site.name}
          </motion.h1>
          <motion.p {...rise(0.14)} className="mt-4 max-w-xl text-xl font-medium leading-snug text-ink sm:text-2xl">
            {site.headline}
          </motion.p>
          <motion.p {...rise(0.22)} className="mt-3 max-w-xl leading-relaxed text-muted sm:text-lg">
            {site.heroLine}
          </motion.p>

          <motion.ul {...rise(0.3)} className="mt-4 grid gap-1.5 text-sm font-medium" aria-label="Highlights">
            {site.proof.map((p) => (
              <li key={p} className="flex items-start gap-1.5">
                <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                {p}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.38)} className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={site.resumeUrl}
              download="Shresty-Bohra-Resume.pdf"
              className="btn-primary rounded-md px-5 py-2.5 text-sm font-bold"
            >
              Download resume
            </a>
            <a href="#contact" className="btn-secondary rounded-md px-5 py-2.5 text-sm font-bold">
              Contact me
            </a>
            <span className="flex gap-2">
              <a href={site.links.github} {...external} aria-label="GitHub profile" className={iconLink}>
                <GitHubIcon />
              </a>
              <a href={site.links.linkedin} {...external} aria-label="LinkedIn profile" className={iconLink}>
                <LinkedInIcon />
              </a>
            </span>
          </motion.div>
          <motion.a
            {...rise(0.46)}
            href="#experience"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-ink hover:decoration-edge"
          >
            See my experience <span aria-hidden="true">↓</span>
          </motion.a>
        </div>

        <motion.div
          className="mx-auto w-full max-w-sm md:mt-7"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 180, damping: 20 }}
        >
          <ApiConsole />
        </motion.div>
      </div>

      <div id="impact" className="mt-12 scroll-mt-24">
        <Stats />
      </div>
    </section>
  );
}
