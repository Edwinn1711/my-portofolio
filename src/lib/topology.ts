/**
 * A small model of the high-availability setup from the lab equipment lending
 * project: HAProxy in front, API servers behind it, a MongoDB Replica Set at
 * the back. The 3D scene and the flat diagram both draw this state.
 */

export type NodeId = "lb" | "api1" | "api2" | "api3" | "db1" | "db2" | "db3";
export type Tier = "lb" | "api" | "db";

export const NODES: { id: NodeId; tier: Tier; name: string }[] = [
  { id: "lb", tier: "lb", name: "HAProxy" },
  { id: "api1", tier: "api", name: "API 1" },
  { id: "api2", tier: "api", name: "API 2" },
  { id: "api3", tier: "api", name: "API 3" },
  { id: "db1", tier: "db", name: "MongoDB 1" },
  { id: "db2", tier: "db", name: "MongoDB 2" },
  { id: "db3", tier: "db", name: "MongoDB 3" },
];

const nameOf = (id: NodeId) => NODES.find((n) => n.id === id)!.name;
const DBS: NodeId[] = ["db1", "db2", "db3"];
const APIS: NodeId[] = ["api1", "api2", "api3"];

export type Topology = {
  down: NodeId[];
  primary: NodeId | null;
  message: string;
};

export type Health = "ok" | "degraded" | "readonly" | "offline";

export const INITIAL: Topology = {
  down: [],
  primary: "db1",
  message: "Every server is up. HAProxy shares requests between three API servers.",
};

export const isUp = (t: Topology, id: NodeId) => !t.down.includes(id);

export function health(t: Topology): Health {
  if (!isUp(t, "lb") || APIS.every((id) => !isUp(t, id))) return "offline";
  if (DBS.every((id) => !isUp(t, id))) return "offline";
  if (!t.primary) return "readonly";
  return t.down.length ? "degraded" : "ok";
}

export const HEALTH_LABEL: Record<Health, string> = {
  ok: "Online, full capacity",
  degraded: "Online, traffic rerouted",
  readonly: "Read-only, writes stopped",
  offline: "Offline",
};

/** A replica set only keeps a primary while a majority of members is up. */
function electPrimary(current: NodeId | null, down: NodeId[]): NodeId | null {
  const alive = DBS.filter((id) => !down.includes(id));
  if (alive.length < 2) return null;
  return current && alive.includes(current) ? current : alive[0];
}

export function toggle(t: Topology, id: NodeId): Topology {
  const goingDown = isUp(t, id);
  const down = goingDown ? [...t.down, id] : t.down.filter((n) => n !== id);
  const primary = electPrimary(t.primary, down);
  return { down, primary, message: explain(t, { down, primary }, id, goingDown) };
}

function explain(
  before: Topology,
  after: Pick<Topology, "down" | "primary">,
  id: NodeId,
  goingDown: boolean
): string {
  const name = nameOf(id);
  const tier = NODES.find((n) => n.id === id)!.tier;
  const liveApis = APIS.filter((n) => !after.down.includes(n));

  if (tier === "lb") {
    return goingDown
      ? "HAProxy is down. Everything behind it still runs, but visitors cannot reach it. One load balancer is a single point of failure."
      : "HAProxy is back and accepts visitors again.";
  }

  if (tier === "api") {
    if (!goingDown) return `${name} passed its health check. HAProxy sends it requests again.`;
    if (!liveApis.length) return "No API server is left. HAProxy has nowhere to send requests and answers 503.";
    return `${name} failed its health check. HAProxy moved its requests to ${liveApis.map(nameOf).join(" and ")}.`;
  }

  if (goingDown) {
    if (before.primary === id && after.primary)
      return `${name} was the primary. The other members elected ${nameOf(after.primary)}, so writes continue there.`;
    if (!after.primary)
      return DBS.every((n) => after.down.includes(n))
        ? "All database members are down. The API servers have no data to serve."
        : "Two of three members are down. Without a majority there is no primary, so writes stop.";
    return `${name} was a secondary. The primary keeps working with one copy fewer.`;
  }
  if (!before.primary && after.primary)
    return `${name} is back, so there is a majority again. ${nameOf(after.primary)} is now the primary.`;
  return after.primary
    ? `${name} is back and copies the changes it missed from ${nameOf(after.primary)}.`
    : `${name} is back, but one member is not a majority. Writes are still stopped.`;
}

export type Link = { from: NodeId; to: NodeId; kind: "request" | "replication" };

/** Connections that carry traffic right now. */
export function activeLinks(t: Topology): Link[] {
  const links: Link[] = [];
  const reads = t.primary ?? DBS.find((id) => isUp(t, id));
  for (const api of APIS) {
    if (!isUp(t, api)) continue;
    if (isUp(t, "lb")) {
      links.push({ from: "lb", to: api, kind: "request" });
      if (reads) links.push({ from: api, to: reads, kind: "request" });
    }
  }
  if (t.primary)
    for (const db of DBS)
      if (db !== t.primary && isUp(t, db)) links.push({ from: t.primary, to: db, kind: "replication" });
  return links;
}

export function stateOf(t: Topology, id: NodeId): string {
  if (!isUp(t, id)) return "Off";
  if (!id.startsWith("db")) return "On";
  if (t.primary === id) return "Primary";
  return t.primary ? "Secondary" : "No primary";
}
