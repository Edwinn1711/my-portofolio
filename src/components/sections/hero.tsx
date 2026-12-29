"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight } from "lucide-react";
import { config } from "@/data/config";
import { Portrait, PortraitHand } from "@/components/hero/portrait";
import { ScreenRing } from "@/components/hero/screen-ring";
import { Magnetic } from "@/components/ui/magnetic";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const PORTRAIT =
  "pointer-events-none absolute left-1/2 top-[5.25rem] h-[max(100%,142vw)] -translate-x-1/2 sm:h-[112%] lg:top-[12%] lg:h-[110%]";
const NAME = ["Devin", "Siahaan"];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-ring]", { opacity: 0, scale: 0.86, duration: 1.8 })
          .from("[data-portrait]", { yPercent: 16, opacity: 0, duration: 1.4 }, 0.15)
          .from("[data-letter]", { yPercent: 115, duration: 1.2, stagger: 0.045 }, 0.35)
          .from("[data-copy]", { y: 28, opacity: 0, duration: 1, stagger: 0.1 }, 0.9);

        const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-ring-scroll]", { yPercent: 14, scale: 1.14, ease: "none", scrollTrigger: scrub });
        gsap.to("[data-name]", { yPercent: -40, ease: "none", scrollTrigger: scrub });
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      id="home"
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_50%_38%,#ffffff,#e4e4e2_70%,#cfd0d1)] lg:h-[100svh] lg:max-h-[1200px] lg:min-h-[640px]"
    >
      <div
        ref={stage}
        className="relative h-[min(74svh,165vw)] min-h-[480px] cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing lg:absolute lg:inset-0 lg:h-auto lg:min-h-0"
      >
        <div data-ring-scroll className="absolute inset-0">
          <div data-ring className="absolute inset-0">
            <ScreenRing stage={stage} />
          </div>
        </div>

        <div data-portrait className={PORTRAIT}>
          <Portrait stage={stage} />
        </div>

        <h1
          data-name
          aria-label="Devin Siahaan"
          className="pointer-events-none absolute inset-x-0 bottom-8 text-center text-[25vw] font-bold uppercase leading-[0.8] tracking-[-0.06em] text-white mix-blend-difference sm:text-[22vw] lg:bottom-[19svh] lg:whitespace-nowrap lg:text-[min(13.1vw,34svh)]"
        >
          {NAME.map((word) => (
            <span key={word} aria-hidden="true" className="block overflow-hidden px-[0.06em] pt-[0.06em] lg:inline-block lg:[&+&]:ml-[0.12em]">
              {[...word].map((letter, i) => (
                <span key={i} data-letter className="inline-block">
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div data-portrait className={PORTRAIT} aria-hidden="true">
          <PortraitHand />
        </div>
      </div>

      <div className="relative -mt-6 rounded-t-[1.75rem] bg-paper pb-14 pt-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:rounded-none lg:bg-transparent lg:pb-[3.5svh] lg:pt-0">
        <div className="frame flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div data-copy className="lg:max-w-[23rem]">
            <p className="flex items-center gap-3 text-[0.95rem] font-medium">
              <span className="pulse-dot h-2 w-2 rounded-full bg-up" aria-hidden="true" />
              {config.availability}
            </p>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-char">
              <strong className="font-semibold text-ink">Engineering beyond limits.</strong> Building intelligent, secure, and meaningful digital systems.
            </p>
          </div>
          <div data-copy className="flex flex-col gap-3 sm:flex-row lg:pointer-events-auto">
            <Magnetic>
              <a href="#projects" className="btn-ink group w-full lg:px-6">
                Explore my work
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </Magnetic>
            <a href={config.resume} download={config.resumeFileName} className="btn-glass group lg:px-6">
              Resume
              <ArrowDown className="h-5 w-5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
