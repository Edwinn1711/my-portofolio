"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { biography, dimensions } from "@/data/profile";
import { findProject, projectColors, projectHref } from "@/data/projects";
import { ILLUSTRATIONS } from "@/components/about/illustrations";
import { PhotoStrip } from "@/components/about/photo-strip";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function About() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(0);

  // The first paragraph fills with ink at reading pace.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-word]", {
          opacity: 0.16,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: { trigger: "[data-bio]", start: "top 82%", end: "bottom 52%", scrub: 0.4 },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="about" aria-labelledby="about-title" className="bg-paper pb-4 pt-24 lg:pt-40">
      <div className="frame">
        <h2 id="about-title" className="text-head">More than just code.</h2>
        <p data-bio className="mt-12 max-w-[30ch] font-display text-[clamp(1.6rem,3.5vw,3.6rem)] font-medium leading-[1.14] tracking-[-0.035em] lg:mt-20">
          {biography[0].split(" ").map((word, i) => (
            <span key={i} data-word>{word} </span>
          ))}
        </p>
        <div className="mt-12 grid gap-6 text-lead text-char sm:grid-cols-2 lg:ml-auto lg:mt-16 lg:max-w-[66%] lg:gap-12">
          <p>{biography[1]}</p>
          <p>{biography[2]}</p>
        </div>
      </div>

      <PhotoStrip />

      <ul className="mx-auto mt-16 flex max-w-[1680px] flex-col gap-3 px-3 sm:px-5 lg:mt-28 lg:h-[30rem] lg:flex-row">
        {dimensions.map((d, i) => {
          const project = findProject(d.slug)!;
          const Illustration = ILLUSTRATIONS[i];
          const active = open === i;
          return (
            <li
              key={d.title}
              style={projectColors(project)}
              className={cn("min-w-0 transition-[flex-grow] duration-700 ease-out lg:basis-0", active ? "lg:grow-[3.4]" : "lg:grow")}
            >
              <Link
                href={projectHref(project)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(i)}
                onFocus={() => setOpen(i)}
                className="group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] bg-project p-6 text-on-project lg:rounded-[2rem] lg:p-7"
              >
                <span className="block h-44 lg:h-56">
                  <Illustration />
                </span>
                <span className="block">
                  <span className={cn("block font-display font-medium tracking-[-0.04em] transition-[font-size] duration-500", "text-[2rem]", active ? "lg:text-[clamp(2rem,3vw,3rem)]" : "lg:text-[1.35rem]", "leading-[1.05] lg:leading-[1.05]")}>
                    {d.title}
                  </span>
                  <span
                    className={cn(
                      "mt-3 block transition-opacity duration-300 lg:absolute lg:w-[34ch]",
                      active ? "lg:static lg:opacity-100 lg:delay-200" : "lg:pointer-events-none lg:opacity-0"
                    )}
                  >
                    {d.body}
                    <span className="mt-4 flex items-center gap-2 font-medium">
                      See {project.title}
                      <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
