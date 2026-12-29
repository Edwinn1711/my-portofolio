import type { Metadata } from "next";
import { ProjectIndex } from "@/components/projects/project-index";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Nine projects by Devin Edwin Frederico Siahaan in full-stack development, cybersecurity, AI, and infrastructure.",
};

export default function ProjectsPage() {
  return (
    <main id="main" className="pt-36 lg:pt-48">
      <div className="frame pb-24 lg:pb-36">
        <h1 className="mb-12 text-head lg:mb-20">All projects</h1>
        <ProjectIndex items={projects} />
      </div>
    </main>
  );
}
