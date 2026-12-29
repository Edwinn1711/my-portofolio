"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";
import Link from "next/link";
import { findProject, projectHref } from "@/data/projects";
import { cn } from "@/lib/cn";

const SCREENS: [slug: string, shot: string][] = [
  ["cybersecurity-readiness-index", "Public site"],
  ["projectam", "Board"],
  ["beritaindo", "Home"],
  ["cybersecurity-readiness-index", "Admin"],
  ["aegis-x", "UI concept"],
  ["projectam", "Calendar"],
  ["cybersecurity-readiness-index", "Result"],
  ["beritaindo", "Category"],
  ["cybersecurity-readiness-index", "Operator"],
  ["projectam", "Dashboard"],
  ["cybersecurity-readiness-index", "AI suggestions"],
];
const STEP = 360 / SCREENS.length;
/** Degrees per second. */
const IDLE = -5;
const INTRO = -260;

/**
 * Real project screens on the inside of a turning cylinder, seen from its middle.
 * `stage` is the area that can be dragged to spin it.
 */
export function ScreenRing({ stage }: { stage: RefObject<HTMLElement | null> }) {
  const ring = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const area = stage.current;
    const el = ring.current;
    if (!area || !el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [...el.children] as HTMLElement[];
    let radius = 0;
    let angle = 14;
    let speed = still ? 0 : INTRO;
    let hovering = false;
    let grab: { x: number; y: number; id: number; at: number } | null = null;
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let last = 0;

    const layout = () => {
      radius = Math.max(area.clientWidth * 0.8, 640);
      el.style.setProperty("--r", `${-radius}px`);
      // Neighbours almost touch: the chord of one step, less a gap.
      el.style.setProperty("--w", `${2 * radius * Math.tan((STEP * Math.PI) / 360) * 0.9}px`);
      draw();
    };
    const draw = () => {
      el.style.transform = `translateZ(${radius * 0.3}px) rotateX(${-3 + lean.y * 3}deg) rotateY(${angle + lean.x * 5}deg)`;
      items.forEach((item, i) => {
        const facing = ((((angle - i * STEP) % 360) + 540) % 360) - 180;
        item.style.visibility = Math.abs(facing) < 80 ? "visible" : "hidden";
      });
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!grab) {
        speed += ((hovering ? 0 : IDLE) - speed) * (1 - Math.exp(-dt * 2.1));
        angle += speed * dt;
      }
      lean.x += (lean.tx - lean.x) * (1 - Math.exp(-dt * 4));
      lean.y += (lean.ty - lean.y) * (1 - Math.exp(-dt * 4));
      draw();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        const box = area.getBoundingClientRect();
        lean.tx = (e.clientX - box.left) / box.width - 0.5;
        lean.ty = (e.clientY - box.top) / box.height - 0.5;
      }
      hovering = !!(e.target as Element).closest?.("[data-screen]") && e.pointerType === "mouse";
      if (!grab || e.pointerId !== grab.id) return;
      const dx = e.clientX - grab.x;
      if (Math.abs(dx) > 5) dragged.current = true;
      if (!dragged.current) return;
      const turn = (-dx / area.clientWidth) * 70;
      angle += turn;
      speed = clampSpeed(turn / Math.max((e.timeStamp - grab.at) / 1000, 0.008));
      grab = { ...grab, x: e.clientX, at: e.timeStamp };
      if (still) draw();
    };
    const onDown = (e: PointerEvent) => {
      if (e.button) return;
      dragged.current = false;
      grab = { x: e.clientX, y: e.clientY, id: e.pointerId, at: e.timeStamp };
    };
    const onUp = () => {
      grab = null;
      if (still) speed = 0;
    };

    const size = new ResizeObserver(layout);
    size.observe(area);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    seen.observe(area);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [stage]);

  // The same projects are linked as text further down, so these stay out of the tab order.
  return (
    <div className="absolute inset-0 [perspective-origin:50%_46%] [perspective:1200px]" aria-hidden="true">
      <div ref={ring} className="absolute left-1/2 top-[45%] h-0 w-0 [transform-style:preserve-3d]">
        {SCREENS.map(([slug, label], i) => {
          const project = findProject(slug)!;
          const shot = project.shots.find((s) => s.label === label)!;
          return (
            <div
              key={slug + label}
              className="absolute [transform-style:preserve-3d]"
              style={{ transform: `rotateY(${-i * STEP}deg) translateZ(var(--r))`, visibility: "hidden" }}
            >
              <Link
                href={projectHref(project)}
                tabIndex={-1}
                draggable={false}
                data-screen
                onClick={(e) => dragged.current && e.preventDefault()}
                className="group absolute block aspect-[16/10] w-[var(--w)] -translate-x-1/2 -translate-y-1/2 select-none"
              >
                <span className="absolute inset-0 overflow-hidden rounded-[1.4rem] bg-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.45)] ring-1 ring-ink/10 transition-transform duration-500 ease-out group-hover:scale-[1.05]">
                  <Image
                    src={shot.src}
                    alt=""
                    fill
                    draggable={false}
                    loading="eager"
                    fetchPriority="low"
                    sizes="(min-width: 1024px) 42vw, 90vw"
                    className="object-cover object-top"
                  />
                  <span
                    className={cn(
                      "absolute bottom-4 left-4 rounded-full bg-ink px-4 py-2 text-[1.1rem] font-medium text-paper transition-all duration-300",
                      label !== "UI concept" && "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                    )}
                  >
                    {project.title}
                    {label === "UI concept" && ", UI concept"}
                  </span>
                </span>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const clampSpeed = (v: number) => Math.max(-420, Math.min(420, v));
