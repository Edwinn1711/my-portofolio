import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projectColors, projectHref, type Project } from "@/data/projects";

/** One row per project. Pointing at a row floods it with the project's colour. */
export function ProjectIndex({ items }: { items: Project[] }) {
  return (
    <ul>
      {items.map((p) => (
        <li key={p.slug} style={projectColors(p)} className="border-t border-ink/15 last:border-b">
          <Link
            href={projectHref(p)}
            className="group relative isolate grid items-center gap-x-8 gap-y-1 overflow-hidden py-6 transition-[padding,color] duration-500 ease-out hover:px-5 hover:text-on-project focus-visible:px-5 focus-visible:text-on-project lg:grid-cols-12 lg:py-8 lg:hover:px-8 lg:focus-visible:px-8"
          >
            <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-project transition-transform duration-500 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100" aria-hidden="true" />
            <span className="flex items-center gap-4 font-display text-[clamp(1.5rem,2.6vw,2.6rem)] font-medium leading-tight tracking-[-0.035em] lg:col-span-6">
              <span className="h-4 w-4 shrink-0 rounded-full bg-project transition-colors duration-300 group-hover:bg-on-project group-focus-visible:bg-on-project" aria-hidden="true" />
              {p.title}
            </span>
            <span className="pl-8 text-graphite transition-colors duration-300 group-hover:text-on-project group-focus-visible:text-on-project lg:col-span-5 lg:pl-0">
              {p.tagline}
              <span className="block text-[0.92rem]">{p.period}</span>
            </span>
            <ArrowUpRight className="hidden h-7 w-7 justify-self-end transition-transform duration-500 ease-out group-hover:rotate-45 lg:block" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
