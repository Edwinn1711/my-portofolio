import { cn } from "@/lib/cn";
import { isUp, stateOf, type NodeId, type Topology } from "@/lib/topology";

export function ServerSwitch({
  id,
  name,
  topology,
  onToggle,
}: {
  id: NodeId;
  name: string;
  topology: Topology;
  onToggle: (id: NodeId) => void;
}) {
  const up = isUp(topology, id);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={up}
      aria-label={`${name}, ${stateOf(topology, id)}`}
      onClick={() => onToggle(id)}
      className={cn(
        "flex min-h-12 flex-col justify-center whitespace-nowrap rounded-2xl px-3 py-1.5 text-left leading-tight shadow-[0_8px_24px_-8px_rgb(0_0_0/0.8)] transition-[background-color,color,transform] duration-200 hover:scale-105 active:scale-95",
        up ? "bg-paper text-ink hover:bg-white" : "bg-char text-paper ring-1 ring-inset ring-down"
      )}
    >
      <span className="text-[0.875rem] font-semibold">{name}</span>
      <span className={cn("mt-0.5 flex items-center gap-1.5 text-[0.75rem]", up ? "text-graphite" : "text-silver")}>
        <span className={cn("h-2 w-2 shrink-0 rounded-full", up ? "bg-up" : "bg-down")} aria-hidden="true" />
        {stateOf(topology, id)}
      </span>
    </button>
  );
}
