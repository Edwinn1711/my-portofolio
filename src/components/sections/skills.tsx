"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillGroups } from "@/data/profile";
import { projectColors, projectHref, projects } from "@/data/projects";
import { SkillPit } from "@/components/skills/skill-pit";
import { cn } from "@/lib/cn";
import { useMedia } from "@/lib/webgl";

const ALL = "All";
const everything = skillGroups.flatMap((g) => g.items);

export function Skills() {
  const wide = useMedia("(min-width: 1024px)");
  const [picked, setPicked] = useState<string | null>(null);
  const [selected, setSelected] = useState("TypeScript");
  // Everything at once only fits on a large screen.
  const group = picked && (wide || picked !== ALL) ? picked : wide ? ALL : skillGroups[0].name;
  const items = group === ALL ? everything : skillGroups.find((g) => g.name === group)!.items;
  const usedIn = projects.filter((p) => p.stack.includes(selected));

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-paper py-24 lg:py-36">
      <div className="frame grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="skills-title" className="text-head lg:col-span-9">Technologies I work with.</h2>
        <p className="max-w-[36ch] text-lead text-char lg:col-span-3">Throw them around. Choose one to see where I used it.</p>
      </div>

      <div className="mx-auto mt-10 max-w-[1680px] px-3 sm:px-5 lg:mt-14">
        <div role="group" aria-label="Show skills in" className="-mx-3 mb-4 flex gap-1.5 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:-mx-5 lg:flex-wrap lg:px-12">
          {[ALL, ...skillGroups.map((g) => g.name)].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === group}
              onClick={() => {
                setPicked(name);
                const next = skillGroups.find((g) => g.name === name);
                if (next && !next.items.includes(selected)) setSelected(next.items[0]);
              }}
              className={cn(
                "min-h-11 shrink-0 rounded-full px-4 text-[0.95rem] font-medium transition-colors",
                name === ALL && "hidden lg:block",
                name === group ? "bg-ink text-paper" : "bg-fog text-char hover:bg-light"
              )}
            >
              {name}
            </button>
          ))}
        </div>

        <SkillPit key={group} items={items} selected={selected} onSelect={setSelected} />

        <div aria-live="polite" className="mt-6 flex min-h-[7rem] flex-col gap-4 px-2 sm:px-3 lg:min-h-14 lg:flex-row lg:items-center lg:gap-6 lg:px-7">
          <p className="font-display text-[1.6rem] font-medium leading-tight tracking-[-0.03em]">{selected}</p>
          {usedIn.length ? (
            <ul className="flex flex-wrap gap-2">
              {usedIn.map((p) => (
                <li key={p.slug} style={projectColors(p)}>
                  <Link href={projectHref(p)} className="group flex min-h-11 items-center gap-2 rounded-full bg-project px-5 py-2 font-medium text-on-project">
                    {p.title}
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-graphite">Part of my toolkit, but not used in a project on this site.</p>
          )}
        </div>
      </div>
    </section>
  );
}
