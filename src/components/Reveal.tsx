"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { useShown } from "./deck/Deck";

const EASE = [0.22, 1, 0.36, 1] as const;

// Fades and slides its children in. In the deck it replays each time its scene comes back on screen.
export default function Reveal({
  children,
  className,
  delay = 0,
  x = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  x?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useShown(ref);
  return (
    <motion.div
      ref={ref}
      data-reveal
      className={className}
      initial={{ opacity: 0, x, y }}
      animate={
        shown
          ? { opacity: 1, x: 0, y: 0, transition: { duration: 0.7, delay: 0.15 + delay, ease: EASE } }
          : { opacity: 0, x, y, transition: { duration: 0 } }
      }
    >
      {children}
    </motion.div>
  );
}
