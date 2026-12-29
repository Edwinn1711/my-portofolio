"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/** Lets its child lean a few pixels toward the pointer. Mouse only. */
export function Magnetic({ children, className }: { children: React.ReactNode; className?: string }) {
  const still = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  return (
    <motion.div
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.14);
        y.set((e.clientY - box.top - box.height / 2) * 0.22);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
