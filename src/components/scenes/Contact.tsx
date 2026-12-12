"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import Scene from "../deck/Scene";
import Magnetic from "../fx/Magnetic";
import { CheckIcon, CopyIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../Icons";
import Reveal from "../Reveal";

const external = { target: "_blank", rel: "noopener noreferrer" } as const;

export default function Contact() {
  const { links } = site;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the mailto link still works.
    }
  }

  const others = [
    { label: "LinkedIn", value: links.linkedinLabel, href: links.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", value: links.githubLabel, href: links.github, Icon: GitHubIcon },
    { label: "Resume", value: "PDF, 1 page", href: site.resumeUrl, Icon: FileIcon },
  ];

  return (
    <Scene index={6}>
      <Reveal>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-accent">07 / Contact</p>
        <h2 className="mt-3 text-[clamp(3.5rem,min(11vw,17vh),10rem)] font-extrabold leading-[0.9] tracking-tighter">
          Get in touch<span className="text-pop">.</span>
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-muted">{site.contactIntro}</p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="brut mt-8 flex flex-col gap-4 p-5 text-on-accent sm:flex-row sm:items-center sm:justify-between sm:p-7 deck:mt-[5vh] bg-brand">
          <a href={`mailto:${links.email}`} data-cursor="Email" className="flex min-w-0 items-center gap-4">
            <MailIcon className="h-7 w-7 shrink-0" />
            <span className="break-all text-xl font-bold underline-offset-4 hover:underline sm:text-3xl">{links.email}</span>
          </a>
          <Magnetic>
            <button type="button" onClick={copy} className="btn-secondary inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-bold">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? "y" : "n"}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="inline-flex items-center gap-2"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  {copied ? "Copied" : "Copy email"}
                </motion.span>
              </AnimatePresence>
            </button>
          </Magnetic>
        </div>
      </Reveal>

      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {others.map(({ label, value, href, Icon }, i) => (
          <Reveal key={label} delay={0.25 + i * 0.07}>
            <a href={href} {...external} className="btn-secondary flex h-full items-center gap-4 rounded-lg p-5">
              <span className="text-accent">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted">{label}</span>
                <span className="block break-all text-sm font-semibold">{value}</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>

      <footer className="mt-10 flex flex-wrap justify-between gap-2 font-mono text-xs text-muted deck:absolute deck:inset-x-0 deck:bottom-8 deck:justify-center deck:gap-6">
        <p>{site.footer}</p>
        <p>Built with Next.js and Tailwind</p>
      </footer>
    </Scene>
  );
}
