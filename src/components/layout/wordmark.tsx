"use client";

import { motion, useReducedMotion } from "motion/react";
import { config } from "@/data/config";

/** The name across the full width. Letters rise in, and lift under the pointer. */
export function Wordmark() {
  const still = useReducedMotion();
  return (
    <motion.p
      aria-hidden="true"
      initial={still ? false : "below"}
      whileInView="in"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.035 }}
      className="flex select-none justify-center overflow-hidden whitespace-nowrap font-display text-[14.4vw] font-bold leading-[0.95] tracking-[-0.055em]"
    >
      {[...config.brand].map((letter, i) => (
        <motion.span
          key={i}
          variants={{ below: { y: "105%" }, in: { y: 0 } }}
          whileHover={still ? undefined : { y: "-9%" }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="inline-block"
        >
          {letter}
        </motion.span>
      ))}
    </motion.p>
  );
}
