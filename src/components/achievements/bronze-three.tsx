"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { Studio } from "@/components/three/studio";

/** The numeral 3 of Space Grotesk Bold, in font units. */
const GLYPH =
  "M304 -14Q225 -14 164.0 14.0Q103 42 68.5 94.5Q34 147 34 219V237H162V223Q162 167 201.0 133.5Q240 100 304 100Q369 100 404.5 131.0Q440 162 440 209V219Q440 251 424.0 271.0Q408 291 381.0 300.5Q354 310 320 310H180V450L406 570V586H52V700H548V530L337 418V402H374Q421 402 465.5 383.0Q510 364 539.0 324.5Q568 285 568 222V210Q568 142 535.0 91.5Q502 41 442.5 13.5Q383 -14 304 -14Z";

function Numeral({ still }: { still: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const geometry = useMemo(() => {
    const path = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${GLYPH}"/></svg>`).paths[0];
    const g = new THREE.ExtrudeGeometry(SVGLoader.createShapes(path), {
      depth: 150,
      bevelEnabled: true,
      bevelThickness: 22,
      bevelSize: 14,
      bevelSegments: 8,
      curveSegments: 28,
    });
    g.center();
    g.scale(1 / 714, 1 / 714, 1 / 714);
    return g;
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);

  // Follows the pointer anywhere on the page, not only over the canvas.
  const aim = useRef({ x: 0, y: 0, at: -Infinity });
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      aim.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1, at: performance.now() };
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame(({ clock }, dt) => {
    if (!mesh.current || still) return;
    const idle = performance.now() - aim.current.at > 2500;
    const y = idle ? Math.sin(clock.elapsedTime * 0.7) * 0.6 : aim.current.x * 0.85;
    const x = idle ? Math.sin(clock.elapsedTime * 0.5) * 0.12 : aim.current.y * 0.4;
    const k = 1 - Math.exp(-dt * 3.5);
    mesh.current.rotation.y += (y - mesh.current.rotation.y) * k;
    mesh.current.rotation.x += (x - mesh.current.rotation.x) * k;
  });

  return (
    <mesh ref={mesh} geometry={geometry} rotation={[0.08, -0.5, 0]} scale={Math.min(viewport.height * 0.8, viewport.width * 0.88)}>
      <meshStandardMaterial color="#d08a4a" metalness={1} roughness={0.22} />
    </mesh>
  );
}

export default function BronzeThree({ still, running }: { still: boolean; running: boolean }) {
  return (
    <Canvas aria-hidden="true" dpr={[1, 1.75]} frameloop={still ? "demand" : running ? "always" : "never"} camera={{ position: [0, 0, 5], fov: 32 }} gl={{ antialias: true, alpha: true }}>
      <directionalLight position={[-4, 5, 5]} intensity={3.2} color="#fff1df" />
      <directionalLight position={[5, -2, 3]} intensity={1.4} color="#ff9d55" />
      <Studio />
      <Numeral still={still} />
    </Canvas>
  );
}
