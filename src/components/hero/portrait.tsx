"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "next/image";

/**
 * A black-and-white portrait that turns to colour around the pointer. Without a
 * pointer the colour wanders by itself.
 */
export function Portrait({ stage }: { stage: RefObject<HTMLElement | null> }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const area = stage.current;
    const frame = box.current;
    if (!area || !frame) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = 0;
    let movedAt = -Infinity;
    const at = { x: 0.5, y: 0.3, r: 0 };
    const to = { x: 0.5, y: 0.3 };

    const onMove = (e: PointerEvent) => {
      const b = frame.getBoundingClientRect();
      to.x = (e.clientX - b.left) / b.width;
      to.y = (e.clientY - b.top) / b.height;
      movedAt = performance.now();
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const idle = now - movedAt > 2600;
      if (idle) {
        to.x = 0.5 + Math.sin(now / 1900) * 0.3;
        to.y = 0.34 + Math.sin(now / 1300 + 1) * 0.2;
      }
      const k = 1 - Math.exp(-dt * (idle ? 2 : 9));
      at.x += (to.x - at.x) * k;
      at.y += (to.y - at.y) * k;
      at.r += ((idle ? 0.36 : 0.44) - at.r) * (1 - Math.exp(-dt * 2.4));
      area.style.setProperty("--x", `${at.x * 100}%`);
      area.style.setProperty("--y", `${at.y * 100}%`);
      area.style.setProperty("--lens", `${at.r * frame.clientWidth}px`);
      raf = requestAnimationFrame(tick);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    });
    seen.observe(area);
    area.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      seen.disconnect();
      area.removeEventListener("pointermove", onMove);
    };
  }, [stage]);

  return (
    <div ref={box} className="relative aspect-[1000/1643] h-full">
      <Layers name="devin" alt="Devin Siahaan in a dark corduroy jacket and white shirt, smiling at the camera" />
    </div>
  );
}

/** Only the raised hand, to be placed in front of the name. Follows the same colour lens. */
export function PortraitHand() {
  return (
    <div className="relative aspect-[1000/1643] h-full">
      <Layers name="hand" alt="" />
    </div>
  );
}

function Layers({ name, alt }: { name: "devin" | "hand"; alt: string }) {
  const sizes = "(min-width: 1024px) 46vw, 100vw";
  return (
    <>
      <Image src={`/images/portrait/${name}-mono.webp`} alt={alt} fill priority={name === "devin"} loading={name === "hand" ? "eager" : undefined} sizes={sizes} />
      <div
        className="absolute inset-0 [mask-image:radial-gradient(circle_var(--lens,0px)_at_var(--x,50%)_var(--y,30%),black_72%,transparent)] motion-reduce:[mask-image:none]"
      >
        <Image src={`/images/portrait/${name}-color.webp`} alt="" fill loading="eager" sizes={sizes} />
      </div>
    </>
  );
}
