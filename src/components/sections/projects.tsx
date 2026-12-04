"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CalendarDays } from "lucide-react";
import { motion } from "motion/react";

import projects, { type Project } from "@/data/projects";

import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import ScrollingPreview from "../scrolling-preview";

import {
  ResponsiveDialog,
  ResponsiveDialogTrigger,
  ResponsiveDialogContent,
  ResponsiveDialogTitle,
  ResponsiveDialogDescription,
} from "../ui/responsive-dialog";

import { ScrollArea } from "../ui/scroll-area";

const MAX_CARD_TAGS = 3;

// ============================================
// PROJECTS SECTION
// ============================================

const ProjectsSection = () => {
  return (
    <SectionWrapper
      id="projects"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 md:min-h-[100vh]"
    >
      <SectionHeader id="projects" title="Projects" />

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

// ============================================
// SMALL PIECES
// ============================================

const PeriodBadge = ({ project }: { project: Project }) => (
  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
    <CalendarDays size={13} className="shrink-0" />
    {project.period}
    {project.ongoing && (
      <span className="ml-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
        Ongoing
      </span>
    )}
  </span>
);

const TechChip = ({ label }: { label: string }) => (
  <span className="rounded-md border border-border bg-secondary/40 px-2 py-1 text-[11px] font-medium text-foreground/80">
    {label}
  </span>
);

// ============================================
// INDIVIDUAL PROJECT CARD
// ============================================

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);
  const extraTags = project.stack.length - MAX_CARD_TAGS;

  return (
    <ResponsiveDialog>
      <ResponsiveDialogTrigger asChild>
        <button
          type="button"
          className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border/50 bg-background/80 text-left shadow-lg backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        >
          {/* COVER */}
          <div className="relative aspect-video w-full overflow-hidden border-b border-border/50">
            <ScrollingPreview
              src={project.src}
              alt={project.title}
              isHovered={isHovered}
            />
          </div>

          {/* BODY */}
          <div className="flex flex-1 flex-col gap-3 p-5">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-primary/80">
              {project.category}
            </span>

            <h3 className="text-base font-bold leading-snug text-foreground md:text-lg">
              {project.title}
            </h3>

            <div className="flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Briefcase size={13} className="shrink-0" />
                {project.role}
              </span>
              <PeriodBadge project={project} />
            </div>

            <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
              {project.stack.slice(0, MAX_CARD_TAGS).map((tech) => (
                <TechChip key={tech} label={tech} />
              ))}
              {extraTags > 0 && <TechChip label={`+${extraTags}`} />}
            </div>

            <span className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-foreground/70 transition-colors group-hover:text-primary">
              View details
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </button>
      </ResponsiveDialogTrigger>

      {/* ====================================== */}
      {/* PROJECT DETAILS POPUP                  */}
      {/* ====================================== */}

      <ResponsiveDialogContent className="md:!flex md:h-[85vh] md:max-w-4xl md:flex-col md:gap-0 md:overflow-hidden md:p-0">
        {/* POPUP HEADER */}
        <div className="shrink-0 border-b border-border bg-background/95 px-5 py-5 backdrop-blur-xl md:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-2">
              <ResponsiveDialogDescription className="text-[11px] font-semibold uppercase tracking-widest text-primary/80">
                {project.category}
              </ResponsiveDialogDescription>

              <ResponsiveDialogTitle className="font-display text-xl font-bold tracking-tight text-foreground md:text-2xl">
                {project.title}
              </ResponsiveDialogTitle>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Briefcase size={13} className="shrink-0" />
                  {project.role}
                </span>
                <PeriodBadge project={project} />
              </div>
            </div>

            {(project.github || project.live) && (
              <div className="flex shrink-0 items-center gap-3">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Source Code
                  </Link>
                )}
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-80"
                  >
                    Visit Website
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* SCROLLABLE PROJECT CONTENT */}
        <ScrollArea className="flex-1" type="always" data-lenis-prevent>
          <div className="space-y-8 px-5 py-8 md:px-8">
            {project.stack.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-3"
              >
                <span className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
                  Tech Stack
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechChip key={tech} label={tech} />
                  ))}
                </div>
              </motion.div>
            )}

            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {project.content}
            </motion.div>
          </div>
        </ScrollArea>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default ProjectsSection;
