import { activeLinks, isUp, NODES, type NodeId, type Topology } from "@/lib/topology";
import { ServerSwitch } from "./server-switch";

/** Flat version for phones, reduced motion, and browsers without WebGL. */
const POINT: Record<NodeId, [number, number]> = {
  lb: [50, 14],
  api1: [17, 50],
  api2: [50, 50],
  api3: [83, 50],
  db1: [17, 86],
  db2: [50, 86],
  db3: [83, 86],
};

export function TopologyDiagram({ topology, onToggle }: { topology: Topology; onToggle: (id: NodeId) => void }) {
  return (
    <div className="relative mx-auto h-[25rem] w-full max-w-2xl sm:h-[28rem] lg:h-[min(28rem,46svh)]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        {isUp(topology, "lb") && <path d="M50 0V14" stroke="#22C55E" strokeWidth="2" className="flowing" vectorEffect="non-scaling-stroke" />}
        {activeLinks(topology).map((l) => {
          const [x1, y1] = POINT[l.from];
          const [x2, y2] = POINT[l.to];
          const mid = (y1 + y2) / 2;
          const d =
            l.kind === "replication" ? `M${x1} ${y1} Q ${(x1 + x2) / 2} 112 ${x2} ${y2}` : `M${x1} ${y1} C ${x1} ${mid} ${x2} ${mid} ${x2} ${y2}`;
          return (
            <path
              key={`${l.from}-${l.to}`}
              d={d}
              stroke={l.kind === "replication" ? "#9A9C9F" : "#22C55E"}
              strokeWidth={l.kind === "replication" ? 1 : 2}
              className="flowing"
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      {NODES.map((n) => (
        <div key={n.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${POINT[n.id][0]}%`, top: `${POINT[n.id][1]}%` }}>
          <ServerSwitch id={n.id} name={n.name} topology={topology} onToggle={onToggle} />
        </div>
      ))}
    </div>
  );
}
