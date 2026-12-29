"use client";

import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";
import { Shuffle } from "lucide-react";
import { projectColors, projects } from "@/data/projects";
import { cn } from "@/lib/cn";

const STEP_MS = 1000 / 60;
const WALL = 200;

const colorOf = (skill: string) => projects.find((p) => p.stack.includes(skill));

/**
 * Skills as pills with weight: they fall in, pile up, and can be thrown. Without
 * JavaScript, or with reduced motion, they are a plain wrapped list.
 */
export function SkillPit({ items, selected, onSelect }: { items: string[]; selected: string; onSelect: (item: string) => void }) {
  const box = useRef<HTMLUListElement>(null);
  const shake = useRef<() => void>(() => {});
  const wasDragged = useRef(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const area = box.current;
    if (!area || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { Bodies, Body, Composite, Constraint, Engine, Sleeping } = Matter;
    const pills = [...area.children] as HTMLElement[];
    const engine = Engine.create({ enableSleeping: true, gravity: { x: 0, y: 1.15 } });
    let bodies: Matter.Body[] = [];
    let half: { x: number; y: number }[] = [];
    let walls: Matter.Body[] = [];
    let width = 0;
    let frame = 0;
    let last = 0;
    let debt = 0;
    let visible = false;
    let grab: { id: number; body: Matter.Body; hold: Matter.Constraint; x: number; y: number } | null = null;

    const buildWalls = () => {
      width = area.clientWidth;
      const height = area.clientHeight;
      Composite.remove(engine.world, walls);
      const fixed = { isStatic: true, friction: 0.6 };
      walls = [
        Bodies.rectangle(width / 2, height + WALL / 2, width + WALL * 2, WALL, fixed),
        Bodies.rectangle(-WALL / 2, 0, WALL, height * 8, fixed),
        Bodies.rectangle(width + WALL / 2, 0, WALL, height * 8, fixed),
      ];
      Composite.add(engine.world, walls);
    };
    const place = () =>
      bodies.forEach((body, i) => {
        pills[i].style.transform = `translate(${body.position.x - half[i].x}px, ${body.position.y - half[i].y}px) rotate(${body.angle}rad)`;
      });
    const tick = (now: number) => {
      debt = Math.min(debt + now - last, STEP_MS * 4);
      last = now;
      while (debt >= STEP_MS) {
        Engine.update(engine, STEP_MS);
        debt -= STEP_MS;
      }
      place();
      frame = grab || bodies.some((b) => !b.isSleeping) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      bodies.forEach((b) => Sleeping.set(b, false));
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const drop = () => {
      setLive(true);
      buildWalls();
      half = pills.map((el) => ({ x: el.offsetWidth / 2, y: el.offsetHeight / 2 }));
      bodies = pills.map((_, i) => {
        const w = half[i].x * 2;
        const h = half[i].y * 2;
        return Bodies.rectangle(
          w / 2 + Math.random() * Math.max(width - w, 1),
          -h - i * (width < 640 ? 46 : 16),
          w,
          h,
          { angle: (Math.random() - 0.5) * 0.9, chamfer: { radius: h / 2 - 1 }, restitution: 0.32, friction: 0.35, density: 0.0012 }
        );
      });
      Composite.add(engine.world, bodies);
      pills.forEach((el) => {
        el.style.position = "absolute";
        el.style.left = "0";
        el.style.top = "0";
      });
      place();
    };

    shake.current = () => {
      wake();
      bodies.forEach((b) => {
        Body.setVelocity(b, { x: (Math.random() - 0.5) * 22, y: -10 - Math.random() * 14 });
        Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.35);
      });
    };

    const local = (e: PointerEvent) => {
      const b = area.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element).closest("li");
      const body = el && bodies[pills.indexOf(el)];
      if (!body || e.button) return;
      wasDragged.current = false;
      const point = local(e);
      const offset = Matter.Vector.sub(point, body.position);
      const hold = Constraint.create({ pointA: point, bodyB: body, pointB: offset, length: 0, stiffness: 0.16, damping: 0.1 });
      grab = { id: e.pointerId, body, hold, x: e.clientX, y: e.clientY };
    };
    const onMove = (e: PointerEvent) => {
      if (!grab || e.pointerId !== grab.id) return;
      if (!wasDragged.current) {
        if (Math.hypot(e.clientX - grab.x, e.clientY - grab.y) < 6) return;
        wasDragged.current = true;
        Composite.add(engine.world, grab.hold);
      }
      grab.hold.pointA = local(e);
      wake();
    };
    const onUp = () => {
      if (!grab) return;
      Composite.remove(engine.world, grab.hold);
      grab = null;
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(frame);
        frame = 0;
        if (!visible) return;
        if (!bodies.length) drop();
        wake();
      },
      { threshold: 0.25 }
    );
    seen.observe(area);
    const size = new ResizeObserver(() => {
      if (!bodies.length || area.clientWidth === width) return;
      buildWalls();
      bodies.forEach((b) => Body.setPosition(b, { x: Math.min(b.position.x, width - 40), y: b.position.y }));
      wake();
    });
    size.observe(area);
    area.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      size.disconnect();
      area.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, []);

  return (
    <div className="relative">
      <ul
        ref={box}
        aria-label="Skills"
        className={cn(
          "relative flex h-[23rem] select-none flex-wrap content-end gap-2 overflow-hidden rounded-[1.75rem] bg-fog p-3 motion-reduce:h-auto motion-reduce:min-h-[12rem] sm:h-[30rem] lg:h-[min(72svh,38rem)] lg:rounded-[2.5rem]",
          live && "p-0"
        )}
      >
        {items.map((item) => {
          const project = colorOf(item);
          return (
            <li key={item} style={project && projectColors(project)} className="touch-pan-y">
              <button
                type="button"
                aria-pressed={item === selected}
                onClick={() => !wasDragged.current && onSelect(item)}
                className={cn(
                  "flex h-11 cursor-grab touch-pan-y items-center whitespace-nowrap rounded-full px-5 font-display text-[1.02rem] font-medium tracking-[-0.02em] active:cursor-grabbing sm:h-12 lg:h-14 lg:px-6 lg:text-[1.2rem]",
                  item === selected ? "bg-ink text-paper ring-4 ring-inset ring-ink" : project ? "bg-project text-on-project" : "bg-white text-ink"
                )}
              >
                {item}
              </button>
            </li>
          );
        })}
      </ul>
      {live && (
        <button
          type="button"
          onClick={() => shake.current()}
          className="absolute right-4 top-4 flex h-12 items-center gap-2.5 rounded-full bg-ink px-5 font-medium text-paper transition-[background-color,transform] hover:bg-char active:scale-95 lg:right-6 lg:top-6"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          Shake
        </button>
      )}
    </div>
  );
}
