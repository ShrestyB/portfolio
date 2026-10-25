"use client";

import { MotionConfig } from "motion/react";

// Turns animations into simple fades for visitors who ask their OS for reduced motion.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
