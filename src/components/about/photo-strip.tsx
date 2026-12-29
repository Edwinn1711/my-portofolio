"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PhotoViewer, ROUND } from "@/components/ui/photo-viewer";
import { photos } from "@/data/profile";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Photos in one row: swipe, drag, or use the arrows. A click enlarges a photo. */
export function PhotoStrip() {
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const drag = useRef({ on: false, moved: false, x: 0, left: 0, speed: 0, at: 0 });
  const [ends, setEnds] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(null);

  // Each photo is wider than its frame and slides a little as the frame crosses the screen.
  useEffect(() => {
    const el = strip.current!;
    const pictures = [...el.querySelectorAll<HTMLElement>("[data-picture]")];
    const still = calm();
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = el.scrollWidth - el.clientWidth;
      const at = room > 0 ? el.scrollLeft / room : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(0.06, at)})`;
      setEnds((was) => {
        const now = { start: el.scrollLeft < 4, end: el.scrollLeft > room - 4 };
        return was.start === now.start && was.end === now.end ? was : now;
      });
      if (still) return;
      for (const picture of pictures) {
        const box = picture.parentElement!.getBoundingClientRect();
        const offset = (box.left + box.width / 2) / window.innerWidth - 0.5;
        picture.style.transform = `translateX(${gsap.utils.clamp(-1, 1, offset) * -3}%) scale(1.07)`;
      }
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  // The row slides in from the right as the page scrolls to it.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-photo]", {
          x: (i) => 60 + i * 70,
          ease: "none",
          scrollTrigger: { trigger: strip.current, start: "top 100%", end: "top 45%", scrub: 0.5 },
        });
      });
    },
    { scope: root }
  );

  const glide = (left: number, duration = 0.8) => {
    const el = strip.current!;
    gsap.killTweensOf(el);
    if (calm()) el.scrollLeft = left;
    else gsap.to(el, { scrollLeft: left, duration, ease: "power3.out" });
  };
  const step = (way: number) => glide(strip.current!.scrollLeft + way * strip.current!.clientWidth * 0.7);

  /** Lets go of the row. A flick carries on for up to about two photos, and a drag that had stopped stays put. */
  const release = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    if (d.moved && e.timeStamp - d.at < 80) glide(strip.current!.scrollLeft - gsap.utils.clamp(-50, 50, d.speed) * 14, 1.1);
  };

  return (
    <div ref={root} className="mt-24 lg:mt-36">
      <div className="frame flex items-end justify-between gap-6">
        <h3 className="text-title">The person behind the projects</h3>
        <div className="hidden gap-2 sm:flex">
          <button type="button" aria-label="Previous photos" disabled={ends.start} onClick={() => step(-1)} className={`${ROUND} bg-ink text-paper hover:bg-char`}>
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Next photos" disabled={ends.end} onClick={() => step(1)} className={`${ROUND} bg-ink text-paper hover:bg-char`}>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mt-8 overflow-x-clip lg:mt-12">
        <ul
          ref={strip}
          aria-label="Photos of Devin"
          className="flex gap-3 overflow-x-auto overflow-y-hidden px-5 pb-2 [scrollbar-width:none] sm:gap-4 sm:px-8 lg:px-[max(3rem,calc((100vw-1680px)/2+3rem))] [@media(pointer:coarse)]:snap-x [@media(pointer:coarse)]:snap-proximity [@media(pointer:coarse)]:scroll-px-5 [@media(pointer:fine)]:cursor-grab [@media(pointer:fine)]:active:cursor-grabbing"
          onPointerDown={(e) => {
            drag.current.moved = false;
            if (e.pointerType !== "mouse" || e.button) return;
            gsap.killTweensOf(strip.current);
            drag.current = { on: true, moved: false, x: e.clientX, left: strip.current!.scrollLeft, speed: 0, at: 0 };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d.on) return;
            if (!d.moved && Math.abs(e.clientX - d.x) > 6) {
              d.moved = true;
              strip.current!.setPointerCapture(e.pointerId);
            }
            if (!d.moved) return;
            d.speed = d.speed * 0.6 + e.movementX * 0.4;
            d.at = e.timeStamp;
            strip.current!.scrollLeft = d.left - (e.clientX - d.x);
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onPointerLeave={release}
          onDragStart={(e) => e.preventDefault()}
        >
          {photos.map((photo, i) => (
            <li key={photo.src} data-photo className="shrink-0 snap-start" style={{ "--ratio": photo.width / photo.height } as React.CSSProperties}>
              <figure className="w-[min(84vw,calc(var(--ratio)*21rem))] sm:w-[calc(var(--ratio)*24rem)] lg:w-[calc(var(--ratio)*clamp(24rem,60svh,36rem))]">
                <button
                  type="button"
                  aria-label={`Enlarge photo: ${photo.alt}`}
                  onClick={() => !drag.current.moved && setOpen(i)}
                  className="group relative block h-[21rem] w-full cursor-[inherit] overflow-hidden rounded-[1.25rem] bg-light sm:h-[24rem] lg:h-[clamp(24rem,60svh,36rem)] lg:rounded-[1.75rem]"
                >
                  <span data-picture className="absolute inset-0 block will-change-transform">
                    <Image
                      src={photo.src}
                      alt=""
                      fill
                      draggable={false}
                      sizes={`(min-width: 1024px) ${Math.round((photo.width / photo.height) * 36)}rem, 84vw`}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </span>
                </button>
                <figcaption className="mt-3 flex justify-between gap-4 text-[0.98rem] leading-snug">
                  <span className="font-medium">{photo.caption}</span>
                  {photo.date && <span className="shrink-0 text-graphite">{photo.date}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className="frame mt-6" aria-hidden="true">
        <span className="block h-[3px] overflow-hidden rounded-full bg-ink/10">
          <span ref={bar} className="block h-full origin-left scale-x-[0.06] rounded-full bg-ink" />
        </span>
      </div>

      <PhotoViewer label="Photo viewer" photos={photos} index={open} onChange={setOpen} />
    </div>
  );
}
