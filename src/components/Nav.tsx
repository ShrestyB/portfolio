"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import ThemeToggle from "./ThemeToggle";

const ids = site.nav.map((n) => n.href.slice(1));

// Sticky nav: fills the current section's link, shows reading progress, folds into a menu on phones,
// and slides away while scrolling down so it does not eat screen space (it returns on scroll up).
export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const down = y > last.current;
    last.current = y;
    if (y < 120) setActive("");
    setHidden(down && y > 200 && !open);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) return setActive("");
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of [...ids, "top"]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="sticky top-0 z-40 border-b-2 border-line bg-bg/90 backdrop-blur"
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-10">
        <a href="#top" className="group flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent font-mono text-xs text-on-accent transition-transform group-hover:-rotate-6">
            SB
          </span>
          <span className="hidden sm:inline">{site.name}</span>
        </a>

        <ul className="ml-auto hidden gap-1 md:flex">
          {site.nav.map((item) => {
            const on = active === item.href.slice(1);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={on ? "true" : undefined}
                  className={`relative block px-3 py-1.5 text-sm font-medium transition-colors ${on ? "text-accent" : "text-muted hover:text-ink"}`}
                >
                  {on ? (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2 md:ml-2">
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary rounded-md px-3 py-1.5 text-sm font-bold"
          >
            Resume
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md border-2 border-line md:hidden"
          >
            <motion.span animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }} className="block h-0.5 w-4 bg-ink" />
            <motion.span animate={open ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }} className="block h-0.5 w-4 bg-ink" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.ul
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t-2 border-line px-4 md:hidden"
          >
            {site.nav.map((item, i) => (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i }}
              >
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center justify-between py-3 text-base font-medium ${i ? "border-t border-line" : ""} ${active === item.href.slice(1) ? "text-accent" : ""}`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-muted">
                    →
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>

      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-accent" />
    </motion.header>
  );
}
