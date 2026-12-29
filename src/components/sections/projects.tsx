"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featured, projectColors, projectHref, projects, type Project } from "@/data/projects";
import { ClaimCheck } from "@/components/projects/claim-check";
import { Pipeline } from "@/components/projects/pipeline";
import { ProjectIndex } from "@/components/projects/project-index";
import { ScreenDeck } from "@/components/projects/screen-deck";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CHIPS = 6;

function Visual({ project }: { project: Project }) {
  if (project.slug === "kawalriset") return <ClaimCheck />;
  if (project.slug === "aegis-x")
    return (
      <div className="flex h-full flex-col gap-7">
        <div className="min-h-0 stage:flex-1">
          <ScreenDeck shots={project.shots} />
        </div>
        <Pipeline stages={project.flow} />
      </div>
    );
  return <ScreenDeck shots={project.shots.slice(0, 4)} />;
}

function Stage({ project }: { project: Project }) {
  const more = project.stack.length - CHIPS;
  return (
    <article data-stage style={projectColors(project)} className="stage:sticky stage:top-[5.75rem]">
      <div
        data-card
        className="grid origin-top gap-10 overflow-hidden rounded-[1.75rem] bg-project p-6 text-on-project sm:p-9 lg:grid-cols-12 lg:gap-10 lg:rounded-[2.5rem] lg:p-12 stage:h-[min(calc(100svh-7.25rem),860px)]"
      >
        <div className="flex flex-col lg:col-span-5 lg:justify-between lg:py-2">
          <div>
            <p className="font-medium">
              {project.kind}, {project.period}
            </p>
            <h3 className="mt-4 text-[clamp(2.3rem,min(4.6vw,8.4svh),5rem)] leading-[1.02] tracking-[-0.05em]">{project.title}</h3>
            <p className="mt-5 max-w-[34ch] text-[clamp(1.1rem,1.45vw,1.4rem)] leading-snug">{project.tagline}</p>
          </div>
          <div className="mt-8">
            <p className="font-medium">{project.role}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
              {project.stack.slice(0, CHIPS).map((s) => (
                <li key={s} className="rounded-full px-3.5 py-1.5 text-[0.9rem] ring-1 ring-inset ring-current">{s}</li>
              ))}
              {more > 0 && <li className="px-1 py-1.5 text-[0.9rem]">and {more} more</li>}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={projectHref(project)} className="btn group bg-on-project text-project hover:shadow-[0_16px_30px_-14px_rgb(0_0_0/0.6)]">
                See the project
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn group ring-1 ring-inset ring-current">
                  Live site
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="min-h-0 min-w-0 lg:col-span-7">
          <Visual project={project} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const root = useRef<HTMLElement>(null);

  // Each card steps back while the next one slides over it.
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(min-width: 1024px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)", () => {
        const stages = gsap.utils.toArray<HTMLElement>("[data-stage]");
        stages.slice(0, -1).forEach((stage, i) => {
          gsap.to(stage.querySelector("[data-card]"), {
            scale: 0.92,
            rotateX: -4,
            transformPerspective: 1600,
            ease: "none",
            scrollTrigger: { trigger: stages[i + 1], start: "top bottom", end: "top top+=92", scrub: true },
          });
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} id="projects" aria-labelledby="projects-title" className="bg-paper pt-24 lg:pt-36">
      <div className="frame flex flex-col gap-6 pb-12 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <h2 id="projects-title" className="text-head">Projects that matter.</h2>
        <Link href="/projects" className="btn-glass shrink-0 self-start lg:mb-3 lg:self-auto">All {projects.length} projects</Link>
      </div>
      <div className="mx-auto flex max-w-[1680px] flex-col gap-4 px-3 sm:px-5 lg:gap-8">
        {featured.map((p) => (
          <Stage key={p.slug} project={p} />
        ))}
      </div>
      <div className="frame py-24 lg:py-36">
        <h3 className="mb-10 text-title">More projects</h3>
        <ProjectIndex items={projects.slice(featured.length)} />
      </div>
    </section>
  );
}
