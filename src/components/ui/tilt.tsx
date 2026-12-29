"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/** Turns its child toward the pointer in 3D. Mouse only. */
export function Tilt({ children, className, max = 7 }: { children: React.ReactNode; className?: string; max?: number }) {
  const still = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

  return (
    <div
      className={className}
      style={{ perspective: 1400 }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        rotateY.set(((e.clientX - box.left) / box.width - 0.5) * 2 * max);
        rotateX.set(((e.clientY - box.top) / box.height - 0.5) * -2 * max);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      <motion.div className="h-full" style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}
