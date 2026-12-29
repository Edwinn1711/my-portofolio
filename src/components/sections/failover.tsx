"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { RotateCcw, Zap } from "lucide-react";
import { cn } from "@/lib/cn";
import { health, HEALTH_LABEL, INITIAL, isUp, NODES, toggle, type NodeId } from "@/lib/topology";
import { useMedia, useWebGL } from "@/lib/webgl";
import { TopologyDiagram } from "@/components/topology/topology-diagram";
import { ServerSwitch } from "@/components/topology/server-switch";

const TopologyScene = dynamic(() => import("@/components/topology/topology-scene"), { ssr: false });

const QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

export function Failover() {
  const [topology, setTopology] = useState(INITIAL);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const labels = useRef<Partial<Record<NodeId, HTMLElement | null>>>({});
  const webgl = useWebGL();
  const is3D = useMedia(QUERY) && webgl;

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setLoaded(true);
      },
      { rootMargin: "200px" }
    );
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  const onToggle = (id: NodeId) => setTopology((t) => toggle(t, id));
  const status = health(topology);

  // Takes out the primary database first, because that shows the election.
  const onOutage = () =>
    setTopology((t) => {
      const victims = (["api2", "api1"] as const).filter((id) => isUp(t, id));
      const next = !t.down.length && t.primary ? t.primary : victims[0];
      return next ? toggle(t, next) : INITIAL;
    });

  return (
    <section aria-labelledby="failover-title" className="px-3 sm:px-5">
      <div
        ref={stage}
        className="relative mx-auto max-w-[1640px] overflow-hidden rounded-[1.75rem] bg-[radial-gradient(ellipse_at_50%_45%,#2a2c30,#0c0d0e_70%)] text-paper lg:h-[min(calc(100svh-2.5rem),980px)] lg:min-h-[640px] lg:rounded-[2.5rem]"
      >
        <div className="pointer-events-none relative z-10 grid gap-6 p-6 pt-10 sm:p-9 lg:grid-cols-12 lg:p-12 lg:pt-24">
          <h2 id="failover-title" className="text-title lg:col-span-7 lg:max-w-[22ch] lg:text-[clamp(1.75rem,3vw,3rem)]">
            Switch a server off. See what keeps running.
          </h2>
          <p className="pointer-events-auto max-w-[52ch] text-silver lg:col-span-4 lg:col-start-9">
            A simplified model of the setup I built for a{" "}
            <Link href="/projects/lab-equipment-lending" className="link text-paper">lab equipment lending app</Link>: HAProxy in front, a MongoDB Replica Set behind.
          </p>
        </div>

        {is3D ? (
          <div className="absolute inset-0">
            {loaded && <TopologyScene topology={topology} onToggle={onToggle} labels={labels} running={visible} />}
            {NODES.map((n) => (
              <div
                key={n.id}
                ref={(el) => {
                  labels.current[n.id] = el;
                }}
                className="invisible absolute -translate-x-1/2 -translate-y-full"
              >
                <ServerSwitch id={n.id} name={n.name} topology={topology} onToggle={onToggle} />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 px-4 sm:px-9">
            <TopologyDiagram topology={topology} onToggle={onToggle} />
          </div>
        )}

        <div className="pointer-events-none relative z-10 p-3 pt-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:p-5">
          <div className="grid gap-x-8 gap-y-3 rounded-[1.4rem] bg-ink/75 p-5 ring-1 ring-paper/15 backdrop-blur-md lg:grid-cols-[auto_1fr_auto] lg:items-center lg:rounded-[1.75rem] lg:py-4 lg:pl-7 lg:pr-4">
            <p className="flex items-center gap-3.5 font-display text-[1.3rem] font-medium leading-tight tracking-[-0.02em]">
              <span
                className={cn("pulse-dot h-3 w-3 shrink-0 rounded-full", status === "ok" ? "bg-up" : status === "offline" ? "bg-down" : "bg-[#FFB020]")}
                aria-hidden="true"
              />
              {HEALTH_LABEL[status]}
            </p>
            <p aria-live="polite" className="min-h-[4.5rem] max-w-[62ch] text-silver lg:min-h-0">
              {topology.message}
            </p>
            <div className="pointer-events-auto flex flex-wrap gap-2">
              <button type="button" onClick={onOutage} className="btn h-12 grow bg-paper px-5 text-ink hover:bg-white">
                <Zap className="h-4 w-4" aria-hidden="true" />
                Simulate an outage
              </button>
              <button
                type="button"
                onClick={() => setTopology(INITIAL)}
                disabled={!topology.down.length}
                className="btn h-12 grow px-5 ring-1 ring-inset ring-paper/40 hover:ring-paper disabled:opacity-40"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Start all
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
