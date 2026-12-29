"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Studio } from "@/components/three/studio";
import { activeLinks, isUp, NODES, type Link, type NodeId, type Topology } from "@/lib/topology";

/**
 * The servers stand on the steps of an amphitheatre: visitors on the stage, then
 * one step per layer.
 */
const STEP = [
  { inner: 0, outer: 2.1, y: 0 },
  { inner: 2.1, outer: 3.7, y: 0.42 },
  { inner: 3.7, outer: 5.7, y: 0.95 },
  { inner: 5.7, outer: 8, y: 1.6 },
  { inner: 8, outer: 10.6, y: 2.4 },
  { inner: 10.6, outer: 13.6, y: 3.3 },
];
const HEIGHT = 1.15;
const UP = new THREE.Color("#22C55E");
const DOWN = new THREE.Color("#FF4B3E");
const PULSES = 3;
/** How far the steps continue past a half circle, so their ends stay out of view. */
const OPEN = (40 * Math.PI) / 180;

const polar = (deg: number, r: number, y: number) =>
  new THREE.Vector3(Math.cos((deg * Math.PI) / 180) * r, y, -Math.sin((deg * Math.PI) / 180) * r);

const POSITION: Record<NodeId, THREE.Vector3> = {
  lb: polar(90, 2.9, STEP[1].y),
  api1: polar(142, 4.7, STEP[2].y),
  api2: polar(90, 4.7, STEP[2].y),
  api3: polar(38, 4.7, STEP[2].y),
  db1: polar(132, 6.9, STEP[3].y),
  db2: polar(90, 6.9, STEP[3].y),
  db3: polar(48, 6.9, STEP[3].y),
};
const VISITORS = new THREE.Vector3(0, 0.05, 1.1);
const topOf = (id: NodeId) => POSITION[id].clone().setY(POSITION[id].y + HEIGHT);

function Steps() {
  const parts = useMemo(
    () =>
      STEP.map((s, i) => {
        // The stage is a full disc, the steps are open toward the viewer.
        const open = i === 0 ? Math.PI / 2 : OPEN;
        const shape = new THREE.Shape();
        shape.absarc(0, 0, s.outer, -open, Math.PI + open, false);
        shape.absarc(0, 0, Math.max(s.inner, 0.001), Math.PI + open, -open, true);
        const body = new THREE.ExtrudeGeometry(shape, { depth: s.y + 0.6, bevelEnabled: false, curveSegments: 72 });
        body.rotateX(-Math.PI / 2).translate(0, -0.6, 0);
        const edge = new THREE.BufferGeometry().setFromPoints(
          Array.from({ length: 97 }, (_, i) => polar(-40 + (i / 96) * 260, Math.max(s.inner, 0.001), s.y + 0.006))
        );
        return { body, edge };
      }),
    []
  );
  const edges = useMemo(
    () => parts.slice(1).map((p) => new THREE.Line(p.edge, new THREE.LineBasicMaterial({ color: "#BFC1C4", transparent: true, opacity: 0.8 }))),
    [parts]
  );
  return (
    <group>
      {parts.map((p, i) => (
        <mesh key={i} geometry={p.body}>
          <meshStandardMaterial color={i % 2 ? "#2b2d31" : "#1d1f22"} roughness={0.62} metalness={0.45} />
        </mesh>
      ))}
      {edges.map((line, i) => (
        <primitive key={i} object={line} />
      ))}
    </group>
  );
}

function Server({ id, up, primary, onToggle }: { id: NodeId; up: boolean; primary: boolean; onToggle: (id: NodeId) => void }) {
  const mesh = useRef<THREE.Mesh>(null);
  const material = useRef<THREE.MeshStandardMaterial>(null);
  const lamp = useRef<THREE.MeshBasicMaterial>(null);
  const base = POSITION[id];
  const color = useMemo(() => new THREE.Color(!up ? "#5a1712" : primary || id === "lb" ? "#ffffff" : "#a9adb3"), [up, primary, id]);

  // Switched-off servers sink into the step they stand on.
  useFrame((_, dt) => {
    if (!mesh.current || !material.current) return;
    const k = 1 - Math.exp(-dt * 6);
    const target = base.y + (up ? HEIGHT / 2 : -HEIGHT / 2 + 0.07);
    mesh.current.position.y += (target - mesh.current.position.y) * k;
    material.current.color.lerp(color, k);
    if (lamp.current) lamp.current.color.lerp(up ? UP : DOWN, k);
  });

  return (
    <mesh
      ref={mesh}
      position={[base.x, base.y + HEIGHT / 2, base.z]}
      rotation-y={Math.atan2(-base.x, -base.z) + Math.PI}
      onClick={() => onToggle(id)}
      onPointerOver={() => (document.body.style.cursor = "pointer")}
      onPointerOut={() => (document.body.style.cursor = "")}
    >
      <boxGeometry args={[id === "lb" ? 1.5 : 0.92, HEIGHT, 0.34]} />
      <meshStandardMaterial ref={material} color={color} roughness={0.28} metalness={0.75} />
      <mesh position={[0, HEIGHT / 2 + 0.012, 0]}>
        <boxGeometry args={[id === "lb" ? 1.5 : 0.92, 0.05, 0.36]} />
        <meshBasicMaterial ref={lamp} color={UP} />
      </mesh>
    </mesh>
  );
}

function Traffic({ from, to, kind, offset }: { from: THREE.Vector3; to: THREE.Vector3; kind: Link["kind"]; offset: number }) {
  const pulses = useRef<THREE.Group>(null);
  const { curve, line } = useMemo(() => {
    const mid = from.clone().lerp(to, 0.5);
    mid.y = Math.max(from.y, to.y) + (kind === "replication" ? 1.1 : 0.55);
    const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
      kind === "request"
        ? new THREE.LineBasicMaterial({ color: "#22C55E", transparent: true, opacity: 0.55 })
        : new THREE.LineDashedMaterial({ color: "#BFC1C4", transparent: true, opacity: 0.6, dashSize: 0.12, gapSize: 0.12 })
    );
    line.computeLineDistances();
    return { curve, line };
  }, [from, to, kind]);

  useEffect(
    () => () => {
      line.geometry.dispose();
      (line.material as THREE.Material).dispose();
    },
    [line]
  );

  useFrame(({ clock }) => {
    pulses.current?.children.forEach((pulse, i) =>
      pulse.position.copy(curve.getPoint((clock.elapsedTime * (kind === "request" ? 0.5 : 0.25) + offset + i / PULSES) % 1))
    );
  });

  return (
    <>
      <primitive object={line} />
      <group ref={pulses}>
        {Array.from({ length: PULSES }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[kind === "request" ? 0.085 : 0.05, 12, 12]} />
            <meshBasicMaterial color={kind === "request" ? UP : "#ffffff"} />
          </mesh>
        ))}
      </group>
    </>
  );
}

/** Keeps the HTML switches on top of their servers when the canvas resizes. */
function PlaceLabels({ labels }: { labels: RefObject<Partial<Record<NodeId, HTMLElement | null>>> }) {
  const { camera, size } = useThree();
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    // Hold the horizontal field of view so the outer servers stay in frame.
    cam.fov = THREE.MathUtils.clamp((2 * Math.atan(0.62 / (size.width / size.height)) * 180) / Math.PI, 24, 62);
    cam.lookAt(0, 2.75, -3.4);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    for (const { id } of NODES) {
      const el = labels.current[id];
      if (!el) continue;
      const p = topOf(id).setY(POSITION[id].y + HEIGHT + 0.12).project(cam);
      el.style.left = `${((p.x + 1) / 2) * size.width}px`;
      el.style.top = `${((1 - p.y) / 2) * size.height}px`;
      el.style.visibility = "visible";
    }
  }, [camera, size, labels]);
  return null;
}

export default function TopologyScene({
  topology,
  onToggle,
  labels,
  running,
}: {
  topology: Topology;
  onToggle: (id: NodeId) => void;
  labels: RefObject<Partial<Record<NodeId, HTMLElement | null>>>;
  running: boolean;
}) {
  const links = activeLinks(topology);
  const visitorsLine = useMemo(() => [VISITORS, topOf("lb")] as const, []);
  const tops = useMemo(() => Object.fromEntries(NODES.map((n) => [n.id, topOf(n.id)])) as Record<NodeId, THREE.Vector3>, []);

  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, 7.4, 9.6], fov: 40, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true }}
    >
      <fog attach="fog" args={["#050505", 12, 25]} />
      <Studio intensity={0.5} />
      <directionalLight position={[-7, 9, 4]} intensity={3.4} color="#ffffff" />
      <directionalLight position={[8, 3, -9]} intensity={0.65} color="#e2e2e2" />
      <Steps />
      {NODES.map((n) => (
        <Server key={n.id} id={n.id} up={isUp(topology, n.id)} primary={topology.primary === n.id} onToggle={onToggle} />
      ))}
      {isUp(topology, "lb") && <Traffic from={visitorsLine[0]} to={visitorsLine[1]} kind="request" offset={0} />}
      {links.map((l, i) => (
        <Traffic key={`${l.from}-${l.to}`} from={tops[l.from]} to={tops[l.to]} kind={l.kind} offset={(i * 0.37) % 1} />
      ))}
      <PlaceLabels labels={labels} />
    </Canvas>
  );
}
