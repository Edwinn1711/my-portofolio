"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import type { Shot } from "@/data/projects";
import { Tilt } from "@/components/ui/tilt";

/** How many windows stay visible behind the front one. */
const BEHIND = 2;

/** Screens of one project as a stack of windows. A tab, or a click on the stack, brings the next one forward. */
export function ScreenDeck({ shots, priority, large }: { shots: Shot[]; priority?: boolean; large?: boolean }) {
  const [front, setFront] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const still = useReducedMotion();
  const id = useId();
  const many = shots.length > 1;
  const shot = shots[front];
  /** Very wide screens get a lower window, and scroll sideways on a phone so the text stays readable. */
  const wide = large && shots.every((s) => s.width / s.height > 2.5);

  const move = (to: number) => {
    const next = (to + shots.length) % shots.length;
    setFront(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="flex h-full min-w-0 flex-col">
      {many && (
        <div role="tablist" aria-label="Screens" className="-mx-1 mb-5 flex gap-1 overflow-x-auto px-1 py-1 [scrollbar-width:none]">
          {shots.map((s, i) => (
            <button
              key={s.src}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === front}
              aria-controls={`${id}-panel`}
              tabIndex={i === front ? 0 : -1}
              onClick={() => setFront(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") move(i + 1);
                if (e.key === "ArrowLeft") move(i - 1);
              }}
              className={cn(
                "relative min-h-11 shrink-0 rounded-full px-4 text-[0.92rem] font-medium transition-colors",
                i === front ? "text-project" : "text-on-project "
              )}
              style={i === front ? undefined : { backgroundColor: "color-mix(in srgb, var(--on-project) 9%, transparent)" }}
            >
              {i === front && <motion.span layoutId={`${id}-active`} className="absolute inset-0 rounded-full bg-on-project" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{s.label}</span>
            </button>
          ))}
        </div>
      )}

      <Tilt className={cn("min-h-0", large ? "" : "stage:flex-1")} max={large ? 3 : 6}>
        <div
          id={`${id}-panel`}
          {...(many && { role: "tabpanel", "aria-labelledby": `${id}-tab-${front}` })}
          className={cn("relative aspect-[16/11.4]", wide ? "sm:aspect-[16/6.6] lg:aspect-[16/6.3]" : large ? "lg:aspect-[16/10.4]" : "stage:aspect-auto stage:h-full")}
        >
          {shots.map((s, i) => {
            const depth = (i - front + shots.length) % shots.length;
            const shown = depth <= BEHIND;
            const layers = Math.min(BEHIND, shots.length - 1);
            return (
              <motion.figure
                key={s.src}
                aria-hidden={depth !== 0}
                onClick={() => many && (depth || !large) && setFront(depth === 0 ? (front + 1) % shots.length : i)}
                initial={false}
                animate={{
                  y: `${(layers - Math.min(depth, layers)) * 4.6}%`,
                  scale: 1 - depth * 0.055,
                  opacity: shown ? 1 : 0,
                  z: still ? 0 : -depth * 60,
                }}
                transition={still ? { duration: 0 } : { type: "spring", stiffness: 210, damping: 26 }}
                className={cn("window absolute inset-x-0 top-0 flex origin-top flex-col", many && (depth || !large) && "cursor-pointer")}
                style={{ zIndex: shots.length - depth, height: `${100 - layers * 4.6}%` }}
              >
                <div className="flex h-7 shrink-0 items-center gap-1.5 border-b border-ink/10 bg-fog px-3" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                </div>
                <div
                  className={cn("relative min-h-0 flex-1", large && depth === 0 ? (wide ? "overflow-auto" : "overflow-y-auto") : "overflow-hidden")}
                  {...(large && depth === 0 && { tabIndex: 0, role: "region", "aria-label": `${s.label} screen` })}
                >
                  <Image
                    src={s.src}
                    alt={depth === 0 ? s.alt : ""}
                    width={s.width}
                    height={s.height}
                    priority={priority && i === 0}
                    sizes={large ? "(min-width: 1024px) 88vw, 92vw" : "(min-width: 1024px) 54vw, 92vw"}
                    className={large ? cn("h-auto w-full", wide && "min-w-[36rem]") : "h-full w-full object-cover object-left-top"}
                  />
                </div>
              </motion.figure>
            );
          })}
        </div>
      </Tilt>
      {shot.note && <p className="mt-4 text-label font-medium">{shot.note}</p>}
    </div>
  );
}
