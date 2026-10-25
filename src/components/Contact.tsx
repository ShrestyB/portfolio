"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { CheckIcon, CopyIcon, FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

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
    <Section id="contact" index="04" title="Get in touch" subtitle={site.contactIntro}>
      <Reveal>
        <div className="brut flex flex-col gap-4 bg-accent p-5.5 text-on-accent sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <a href={`mailto:${links.email}`} className="flex min-w-0 items-center gap-4">
            <MailIcon className="h-7 w-7 shrink-0" />
            <span className="break-all text-xl font-bold underline-offset-4 hover:underline sm:text-2xl">{links.email}</span>
          </a>
          <button
            type="button"
            onClick={copy}
            className="btn-secondary inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-md px-4 py-2 text-sm font-bold sm:self-auto"
          >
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
        </div>
      </Reveal>
      <div className="mt-5 grid gap-5 sm:grid-cols-3">
        {others.map(({ label, value, href, Icon }, i) => (
          <Reveal key={label} delay={0.08 + i * 0.06}>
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
    </Section>
  );
}
