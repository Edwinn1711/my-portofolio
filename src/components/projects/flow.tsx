import { cn } from "@/lib/cn";
import type { FlowStage } from "@/data/projects";

/** How a project works, stage by stage. Reads left to right, or top to bottom on phones. */
export function Flow({ stages, className }: { stages: FlowStage[]; className?: string }) {
  return (
    <ol className={cn("flex flex-col gap-12 lg:flex-row lg:gap-8 xl:gap-14", className)}>
      {stages.map((stage, i) => (
        <li key={stage.label} className="relative flex flex-1 flex-col rounded-[1.4rem] bg-white p-3">
          <p className="px-3 pb-3 pt-2 font-semibold">{stage.label}</p>
          <ul className="flex flex-1 flex-col gap-2">
            {stage.nodes.map((node) => (
              <li key={node} className="flex flex-1 items-center rounded-xl bg-project px-4 py-4 font-display text-[1.08rem] font-medium leading-tight text-on-project lg:px-3 lg:text-[0.95rem] xl:px-4 xl:text-[1.08rem]">
                {node}
              </li>
            ))}
          </ul>
          {i < stages.length - 1 && (
            <svg
              viewBox="0 0 56 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="absolute -bottom-[1.9rem] left-[calc(50%-1.5rem)] h-3 w-12 rotate-90 lg:-right-8 lg:bottom-auto lg:left-auto lg:top-1/2 lg:w-8 lg:rotate-0 xl:-right-14 xl:w-14"
              aria-hidden="true"
            >
              <path d="M4 6h46" className="flowing" />
              <path d="m46 1 6 5-6 5" />
            </svg>
          )}
        </li>
      ))}
    </ol>
  );
}
