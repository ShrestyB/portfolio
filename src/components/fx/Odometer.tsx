"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import { useShown } from "../deck/Deck";

const EASE = [0.22, 1, 0.36, 1] as const;

// Each digit rolls up from 0 to its value when the number comes on screen. "9.49" works too.
export default function Odometer({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const play = useShown(ref);
  return (
    <span ref={ref} className="inline-flex leading-none tabular-nums">
      <span className="sr-only">{value}</span>
      {[...value].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden="true" className="relative inline-block h-[1em] overflow-hidden">
            <span className="odo-ph invisible">{ch}</span>
            <motion.span
              className="odo-col absolute inset-x-0 top-0 flex flex-col"
              initial={{ y: "0%" }}
              animate={
                play
                  ? { y: `-${Number(ch) * 10}%`, transition: { duration: 1.5, delay: 0.35 + delay + i * 0.09, ease: EASE } }
                  : { y: "0%", transition: { duration: 0 } }
              }
            >
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="block h-[1em]">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}
