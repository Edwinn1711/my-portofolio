import type { FlowStage } from "@/data/projects";

/** A project's stages on one line, with signals travelling along it. */
export function Pipeline({ stages }: { stages: FlowStage[] }) {
  return (
    <ol className="relative grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4">
      <svg className="absolute inset-x-0 top-[5px] hidden h-1 w-full sm:block" aria-hidden="true">
        <line x1="0" x2="100%" y1="2" y2="2" stroke="currentColor" strokeWidth="2" className="flowing" />
      </svg>
      {stages.map((stage) => (
        <li key={stage.label} className="relative">
          <span className="mb-3 block h-3.5 w-3.5 rounded-full border-[3px] border-on-project bg-project" aria-hidden="true" />
          <span className="block font-semibold">{stage.label}</span>
          <span className="block text-[0.9rem] leading-snug">{stage.nodes.join(", ")}</span>
        </li>
      ))}
    </ol>
  );
}
