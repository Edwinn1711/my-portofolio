import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ClaimCheck } from "@/components/projects/claim-check";
import { cn } from "@/lib/cn";
import { Flow } from "@/components/projects/flow";
import { ScreenDeck } from "@/components/projects/screen-deck";
import { findProject, projectColors, projectHref, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : { title: "Project not found" };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const facts = [
    ["Type", project.kind],
    ["Category", project.category],
    ["Role", project.role],
    ["Period", project.period],
    ["Built with", project.stack.join(", ")],
  ];

  return (
    <main id="main" style={projectColors(project)}>
      <header className="rounded-b-[1.75rem] bg-project pb-8 pt-28 text-on-project sm:pb-12 lg:rounded-b-[3.5rem] lg:pb-16 lg:pt-36">
        <div className="frame">
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 font-medium">
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            All projects
          </Link>
          <h1 className="mt-5 max-w-[14ch] break-words text-[clamp(2.6rem,1rem+6.6vw,8rem)] leading-[1] tracking-[-0.055em]">{project.title}</h1>
          <div className="mt-9 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p className="text-lead">{project.summary}</p>
              {(project.live || project.github) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="btn bg-on-project text-project">
                      Open the live site
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="btn ring-1 ring-inset ring-current">
                      View the code
                      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>
            <dl className="grid grid-cols-[6rem_1fr] content-start gap-x-4 gap-y-2.5 lg:col-span-5 lg:col-start-8">
              {facts.map(([term, value]) => (
                <div key={term} className="contents">
                  <dt className="font-semibold">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          {project.shots.length > 0 && (
            <section aria-label="Screens" className="mx-auto mt-14 max-w-6xl lg:mt-20">
              <ScreenDeck shots={project.shots} priority large />
            </section>
          )}
          {project.slug === "kawalriset" && (
            <section aria-label="The idea, as an example" className="mx-auto mt-14 max-w-5xl lg:mt-20">
              <ClaimCheck />
            </section>
          )}
        </div>
      </header>

      <section aria-labelledby="how" className="frame pt-20 lg:pt-32">
        <h2 id="how" className="text-title">How it works</h2>
        <div className="mt-8 rounded-[1.75rem] bg-fog p-3 sm:p-6 lg:mt-12 lg:rounded-[2.5rem] lg:p-10">
          <Flow stages={project.flow} />
        </div>
        {project.missingShots && <p className="mt-5 text-graphite">{project.missingShots}</p>}
      </section>

      <section aria-labelledby="did" className="frame grid gap-8 py-20 lg:grid-cols-12 lg:py-32">
        <h2 id="did" className="text-title lg:col-span-4">What I did</h2>
        <ul className="lg:col-span-8">
          {project.contributions.map((c) => (
            <li key={c} className="flex gap-5 border-t border-ink/15 py-5 text-lead last:border-b">
              <span className="mt-2.5 h-3.5 w-3.5 shrink-0 rounded-full bg-project" aria-hidden="true" />
              {c}
            </li>
          ))}
        </ul>
      </section>

      {project.decisions && (
        <section aria-labelledby="decisions" className="frame pb-20 lg:pb-32">
          <h2 id="decisions" className="text-title">Decisions behind it</h2>
          <div className={cn("mt-8 grid gap-3 lg:mt-12", project.decisions.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3")}>
            {project.decisions.map((d) => (
              <div key={d.title} className="flex flex-col justify-between gap-12 rounded-[1.75rem] bg-white p-6 lg:min-h-[19rem] lg:p-8">
                <h3 className="text-[1.6rem] leading-[1.08] tracking-[-0.035em]">{d.title}</h3>
                <p className="max-w-[44ch] text-char">{d.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="bg-ink px-3 pb-16 pt-3 sm:px-5 sm:pb-20 sm:pt-5 lg:pb-28">
        <Link href={projectHref(next)} style={projectColors(next)} className="group block rounded-[1.75rem] bg-project text-on-project lg:rounded-[2.5rem]">
          <div className="flex flex-col items-start justify-between gap-6 p-7 pt-14 sm:flex-row sm:items-end lg:p-12 lg:pt-28">
            <p>
              <span className="font-medium">Next project</span>
              <span className="mt-3 block font-display text-head font-medium [@media(max-width:359px)]:text-[2.25rem]">{next.title}</span>
            </p>
            <ArrowRight className="mb-2 h-10 w-10 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-3 lg:h-16 lg:w-16" aria-hidden="true" />
          </div>
        </Link>
      </div>
    </main>
  );
}
