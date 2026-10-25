"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { ArrowIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

const label = "font-mono text-xs font-semibold uppercase tracking-widest text-muted";

// Skills, achievements and education in one concise section; experience already carries the detail.
export default function SkillsBackground() {
  const { education } = site;

  return (
    <Section id="skills" index="02" title="Skills & background">
      <dl className="divide-y-2 divide-line overflow-hidden rounded-lg border-2 border-line bg-surface/60">
        {site.skills.map((g, gi) => (
          <motion.div
            key={g.group}
            className="grid gap-3 p-4 sm:grid-cols-[9rem_1fr] sm:items-center sm:px-6"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: gi * 0.05, duration: 0.4 }}
          >
            <dt className={label}>{g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-md border-2 border-line bg-bg px-3 py-1 text-sm font-medium">
                    {s}
                  </li>
                ))}
              </ul>
            </dd>
          </motion.div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <div className="h-full rounded-lg border-2 border-line bg-surface p-6">
            <h3 className={label}>Achievements</h3>
            <ul className="mt-4 space-y-3">
              {site.achievements.map((a) => (
                <li key={a.text} className="leading-snug">
                  {a.link ? (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline font-medium underline decoration-line decoration-2 underline-offset-4 transition-colors hover:decoration-edge"
                    >
                      {a.text}
                      <ArrowIcon className="ml-1 inline h-3.5 w-3.5 align-baseline transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <span className="font-medium">{a.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal className="md:col-span-2" delay={0.08}>
          <div className="h-full rounded-lg border-2 border-line bg-surface p-6">
            <h3 className={label}>Education</h3>
            <p className="mt-4 font-semibold">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">{education.school}</p>
            <p className="mt-3 text-sm text-muted">
              {education.dates} · <span className="font-semibold text-ink">{education.grade}</span>
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
