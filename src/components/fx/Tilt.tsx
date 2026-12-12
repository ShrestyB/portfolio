"use client";

import { motion, useReducedMotion, useSpring } from "motion/react";

// Tilts its child in 3D towards the mouse.
export default function Tilt({
  children,
  className = "",
  max = 7,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const spring = { stiffness: 180, damping: 18 };
  const rx = useSpring(0, spring);
  const ry = useSpring(0, spring);
  return (
    <div className={className} style={{ perspective: 1100 }}>
      <motion.div
        className="h-full"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse") return;
          const b = e.currentTarget.getBoundingClientRect();
          ry.set(((e.clientX - b.left) / b.width - 0.5) * 2 * max);
          rx.set(-((e.clientY - b.top) / b.height - 0.5) * 2 * max);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
