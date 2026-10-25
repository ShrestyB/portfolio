"use client";

import { motion } from "motion/react";

// Page section headed by its number, a rule that draws in, and the title.
export default function Section({
  id,
  index,
  title,
  subtitle,
  band = false,
  children,
}: {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  band?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={band ? "border-y-2 border-line bg-surface/40" : undefined}
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 sm:py-20">
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center gap-4 font-mono text-sm">
            <span className="font-bold text-accent">{index}</span>
            <motion.span
              aria-hidden="true"
              className="h-0.5 flex-1 origin-left bg-line"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <motion.h2
            id={`${id}-title`}
            className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {title}
          </motion.h2>
          {subtitle ? <p className="mt-3 max-w-2xl text-muted sm:text-lg">{subtitle}</p> : null}
        </div>
        {children}
      </div>
    </section>
  );
}
