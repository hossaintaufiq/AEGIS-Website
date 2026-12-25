"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ACCENT = "#00e58f";

export interface SceneProps { active: number | null; spread: number; still: boolean; running: boolean; onReady: () => void }

/** Soft studio reflections generated locally, so no image has to be downloaded. */
function Studio() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const map = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    // eslint-disable-next-line react-hooks/immutability -- three.js scenes are mutable by design
    scene.environment = map;
    scene.environmentIntensity = 0.45;
    return () => { scene.environment = null; map.dispose(); pmrem.dispose(); };
  }, [gl, scene]);
  return null;
}

/** One thin ring: a matte graphite band with a fine light line, broken into three arcs. */
function Layer({ index, active }: { index: number; active: boolean }) {
  const outer = 2.45 - index * 0.4;
  const arc = (Math.PI * 2) / 3 - 0.22;
  const band = useMemo(() => {
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outer, 0, arc, false);
    shape.absarc(0, 0, outer - 0.17, arc, 0, true);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 72 });
  }, [outer, arc]);
  useEffect(() => () => band.dispose(), [band]);
  const lights = useRef<(THREE.MeshBasicMaterial | null)[]>([]);
  useFrame((_, dt) => {
    const k = 1 - Math.pow(0.001, dt);
    lights.current.forEach((light) => { if (light) light.opacity = THREE.MathUtils.lerp(light.opacity, active ? 1 : 0.55, k); });
  });
  return (
    <>
      {[0, 1, 2].map((s) => (
        <group key={s} rotation-z={(s * Math.PI * 2) / 3 + index * 0.75}>
          <mesh geometry={band}><meshStandardMaterial color="#2c3134" metalness={0.85} roughness={0.3} /></mesh>
          <mesh position-z={0.066}>
            <ringGeometry args={[outer - 0.022, outer - 0.006, 96, 1, 0, arc]} />
            <meshBasicMaterial ref={(m) => { lights.current[s] = m; }} color={ACCENT} transparent opacity={0.55} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Core({ active, spread, still, onReady }: Omit<SceneProps, "running">) {
  const root = useRef<THREE.Group>(null);
  const layers = useRef<(THREE.Group | null)[]>([]);
  const spin = useRef<(THREE.Group | null)[]>([]);
  const heart = useRef<THREE.Group>(null);
  useEffect(() => onReady(), [onReady]);

  useFrame((state, dt) => {
    const t = still ? 0 : state.clock.elapsedTime;
    const k = still ? 1 : 1 - Math.pow(0.02, dt);
    const g = root.current!;
    // Shrinks as it opens so no layer leaves the frame.
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, 1 - spread * 0.24, k));
    // Tilts toward the pointer, and turns further as the layers separate.
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.42 - spread * 0.4 - state.pointer.y * 0.1, k);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0.4 + spread * 0.35 + state.pointer.x * 0.16, k);
    layers.current.forEach((layer, i) => {
      if (layer) layer.position.z = THREE.MathUtils.lerp(layer.position.z, (i - 2) * (0.14 + spread * 0.6) + (active === i ? 0.22 : 0), k);
    });
    spin.current.forEach((layer, i) => { if (layer) layer.rotation.z = t * (0.07 - i * 0.008) * (i % 2 ? -1 : 1); });
    heart.current!.rotation.set(t * 0.18, t * 0.26, 0);
  });

  return (
    <group ref={root}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} ref={(el) => { layers.current[i] = el; }}>
          <group ref={(el) => { spin.current[i] = el; }}><Layer index={i} active={active === i} /></group>
        </group>
      ))}
      <group ref={heart}>
        <mesh><icosahedronGeometry args={[0.26, 0]} /><meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.55} metalness={0.4} roughness={0.25} flatShading /></mesh>
        <mesh><icosahedronGeometry args={[0.46, 1]} /><meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.22} /></mesh>
      </group>
      <pointLight color={ACCENT} intensity={4} distance={4} />
    </group>
  );
}

export default function Scene({ running, still, ...props }: SceneProps) {
  return (
    <Canvas aria-hidden dpr={[1, 1.75]} camera={{ position: [0, 0, 8.4], fov: 38 }} gl={{ antialias: true, alpha: true }} frameloop={!running ? "never" : still ? "demand" : "always"} eventSource={typeof document === "undefined" ? undefined : document.body} eventPrefix="client">
      <Studio />
      <directionalLight position={[4, 5, 6]} intensity={1.8} />
      <directionalLight position={[-6, -2, 2]} intensity={0.8} color="#bfe9d8" />
      <Core {...props} still={still} />
    </Canvas>
  );
}
