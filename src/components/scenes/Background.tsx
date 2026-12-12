"use client";

import { site } from "@/content/site";
import Scene, { SceneTitle } from "../deck/Scene";
import Odometer from "../fx/Odometer";
import Tilt from "../fx/Tilt";
import { ArrowIcon } from "../Icons";
import Reveal from "../Reveal";

export default function Background() {
  const { education } = site;
  const cgpa = education.grade.match(/[\d.]+/)?.[0] ?? "";

  return (
    <Scene index={4}>
      <Reveal>
        <SceneTitle index={4} title="Education & milestones" />
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <Reveal delay={0.1} y={40}>
          <Tilt className="h-full" max={4}>
            <div className="brut flex h-full flex-col bg-card p-6 sm:p-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-muted">Education · {education.dates}</p>
              <p className="mt-4 text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{education.degree}</p>
              <p className="mt-1 text-muted">{education.school}</p>
              <div className="mt-auto flex items-end gap-3 pt-8">
                <span className="text-[clamp(4.5rem,min(10vw,16vh),9rem)] font-extrabold tracking-tighter text-accent">
                  <Odometer value={cgpa} />
                </span>
                <span className="pb-3 font-mono text-sm text-muted">
                  CGPA
                  <br />
                  out of 10
                </span>
              </div>
            </div>
          </Tilt>
        </Reveal>

        <ol className="grid gap-4">
          {site.achievements.map((a, i) => {
            const body = (
              <>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">{a.label}</span>
                <span className="mt-2 flex items-start justify-between gap-4 text-lg font-semibold leading-snug">
                  {a.text}
                  {a.link ? <ArrowIcon className="mt-1 h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> : null}
                </span>
              </>
            );
            return (
              <li key={a.text}>
                <Reveal delay={0.2 + i * 0.1} x={40} y={0} className="h-full">
                  {a.link ? (
                    <a
                      href={a.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="Read"
                      className="brut group flex h-full flex-col bg-card p-5 transition-colors hover:bg-card-hover"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="flex h-full flex-col rounded-lg border-2 border-line bg-surface/70 p-5">{body}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Scene>
  );
}
