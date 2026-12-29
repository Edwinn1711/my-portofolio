"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const WORDS = ["Learn continuously.", "Secure what matters.", "Build intelligently.", "Think deeply."];
const CENTER = { x: 800, y: 1180 };
const RINGS = [1130, 960, 790, 620, 450];
const SHADES = ["#C9CBCE", "#D6D7D9", "#E3E4E4", "#EFEFED", "#FFFFFF"];
const arc = (r: number) => `M${CENTER.x - r} ${CENTER.y} A${r} ${r} 0 0 1 ${CENTER.x + r} ${CENTER.y}`;

/** Four principles on four discs, which turn into place while the page scrolls. */
export function Philosophy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<SVGGElement>("[data-ring]").forEach((ring, i) =>
          gsap.fromTo(
            ring,
            { rotation: i % 2 ? 46 : -46, svgOrigin: `${CENTER.x} ${CENTER.y}` },
            { rotation: i % 2 ? -3 : 3, ease: "none", scrollTrigger: { trigger: "svg", start: "top bottom", end: "bottom 70%", scrub: 0.6 } }
          )
        );
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} aria-labelledby="philosophy-title" className="overflow-hidden bg-gradient-to-b from-paper to-silver pt-10 lg:pt-16">
      <div className="frame">
        <h2 id="philosophy-title" className="text-title text-graphite">Beyond what I build.</h2>
        <p className="mt-8 max-w-[24ch] font-display text-[clamp(2.1rem,5.4vw,6rem)] font-medium leading-[0.98] tracking-[-0.045em]">
          I believe the best technology is built through curiosity, discipline, and the willingness to solve problems that matter.
        </p>
      </div>
      <ul className="sr-only">
        {[...WORDS].reverse().map((w) => <li key={w}>{w}</li>)}
      </ul>
      <svg viewBox="0 0 1600 780" className="relative left-1/2 mt-14 block w-[205vw] max-w-none -translate-x-1/2 sm:w-[160vw] lg:mt-16 lg:w-full" aria-hidden="true">
        <defs>
          <filter id="lift" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="-6" stdDeviation="16" floodColor="#050505" floodOpacity=".16" />
          </filter>
        </defs>
        {RINGS.map((r, i) => (
          <g key={r}>
            <circle cx={CENTER.x} cy={CENTER.y} r={r} fill={SHADES[i]} filter="url(#lift)" />
            {i < 4 && (
              <g data-ring>
                <path id={`step-${i}`} d={arc(r - 112)} fill="none" />
                <text fill="#050505" fontSize="68" letterSpacing="-2.6" className="font-display font-medium">
                  <textPath href={`#step-${i}`} startOffset="50%" textAnchor="middle">{WORDS[3 - i]}</textPath>
                </text>
              </g>
            )}
          </g>
        ))}
      </svg>
    </section>
  );
}
