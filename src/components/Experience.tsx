"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { site, type Role } from "@/content/site";
import Section from "./Section";

// Bolds the headline numbers in a bullet (110+, 92,000, 300) so a skim still catches the scale.
// Small counts like "4 microservices" stay plain, or everything would be bold.
function emphasise(text: string) {
  return text.split(/(\b\d{1,3}(?:,\d{3})+\+?|\b\d{3,}\+?|\b\d+\+)/g).map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

// Consecutive roles at the same employer become one group, so promotions read as progression.
function groupByCompany(roles: Role[]) {
  const groups: { company: string; location: string; roles: Role[] }[] = [];
  for (const r of roles) {
    const last = groups.at(-1);
    if (last && last.company === r.company) last.roles.push(r);
    else groups.push({ company: r.company, location: r.location, roles: [r] });
  }
  return groups;
}

const span = (roles: Role[]) => `${roles.at(-1)!.dates.split(" – ")[0]} – ${roles[0].dates.split(" – ")[1]}`;

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const groups = groupByCompany(site.experience);

  return (
    <Section id="experience" index="01" title="Experience" band>
      <div ref={ref} className="relative space-y-14">
        <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-0.5 bg-line md:left-[calc(11rem+7px)]" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute bottom-0 left-[7px] top-2 w-0.5 origin-top bg-accent md:left-[calc(11rem+7px)]"
        />
        {groups.map((g) => (
          <div key={g.company}>
            {/* Employer header */}
            <div className="relative grid gap-1 pl-10 md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0">
              <p className="whitespace-nowrap text-sm text-muted md:pr-8 md:pt-1.5 md:text-right">{span(g.roles)}</p>
              <span aria-hidden="true" className="absolute left-0 top-1.5 h-4 w-4 rotate-45 border-2 border-edge bg-surface md:left-44" />
              <div className="md:pl-12">
                <h3 className="text-2xl font-bold">{g.company}</h3>
                <p className="mt-1 text-muted">
                  {g.location}
                  {site.progression[g.company] ? (
                    <>
                      {" · "}
                      <span className="font-semibold text-ink">{site.progression[g.company]}</span>
                    </>
                  ) : null}
                </p>
              </div>
            </div>

            <ol className={`${g.roles.length > 1 ? "mt-8" : "mt-5"} space-y-10`}>
              {g.roles.map((r) => (
                <li key={`${r.title}-${r.dates}`} className="relative grid gap-1 pl-10 md:grid-cols-[11rem_1fr] md:gap-0 md:pl-0">
                  <p className="whitespace-nowrap text-sm text-muted md:pr-8 md:pt-0.5 md:text-right">
                    {g.roles.length > 1 ? r.dates : null}
                  </p>
                  <motion.span
                    aria-hidden="true"
                    className={`absolute left-[3px] top-1.5 h-2.5 w-2.5 rounded-full md:left-[calc(11rem+3px)] ${r.current ? "bg-accent" : "bg-edge"}`}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  />
                  <motion.div
                    className="md:pl-12"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h4 className="text-lg font-bold">
                      {r.title}
                      {r.current ? (
                        <span className="ml-3 inline-block -translate-y-0.5 rounded-full bg-accent px-2.5 py-0.5 align-middle text-xs font-bold text-on-accent">
                          Current
                        </span>
                      ) : null}
                    </h4>
                    <ul className="mt-3 max-w-3xl space-y-2.5 leading-relaxed text-muted">
                      {r.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-muted" />
                          <span>{emphasise(p)}</span>
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
                      {r.tech.map((t) => (
                        <li key={t} className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  );
}
