"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** `accent`, `dim`, `tone` and `lite` are optional; without them the core looks as it does elsewhere. */
export interface SceneProps { active: number | null; spread: number; still: boolean; running: boolean; onReady: () => void; accent?: number; dim?: boolean; tone?: string; lite?: boolean }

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

/** Fine engraved marks around a ring, drawn in one instanced call. */
function Ticks({ radius, count }: { radius: number; count: number }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      o.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0.07);
      o.rotation.z = a;
      o.scale.x = i % 6 === 0 ? 1.8 : 1;
      o.updateMatrix();
      ref.current!.setMatrixAt(i, o.matrix);
    }
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [radius, count]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.055, 0.008, 0.012]} />
      <meshStandardMaterial color="#aeb4c0" metalness={0.9} roughness={0.35} />
    </instancedMesh>
  );
}

/** One machined layer: three curved plates with a bevel, an inner rail and engraving. */
function Layer({ index, active, marked, dim, tone, still }: { index: number; active: boolean; marked: boolean; dim: boolean; tone: string; still: boolean }) {
  const outer = 2.45 - index * 0.39;
  const plate = useMemo(() => {
    const gap = 0.16, arc = (Math.PI * 2) / 3 - gap;
    const shape = new THREE.Shape();
    shape.absarc(0, 0, outer, 0, arc, false);
    shape.absarc(0, 0, outer - 0.25, arc, 0, true);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2, curveSegments: 48 });
  }, [outer]);
  useEffect(() => () => plate.dispose(), [plate]);
  const plates = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const rail = useRef<THREE.MeshStandardMaterial>(null);
  const colours = useMemo(() => ({ base: new THREE.Color("#333842"), dim: new THREE.Color("#121419"), tone: new THREE.Color() }), []);
  useFrame((_, dt) => {
    const k = still ? 1 : 1 - Math.pow(0.001, dt);
    colours.tone.set(tone);
    plates.current.forEach((m, s) => {
      if (!m) return;
      // A marked layer lights all round; otherwise one segment shows the selection.
      const glow = active ? (marked || s === 0 ? 0.55 : 0) : marked ? 0.3 : 0;
      m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, glow, k);
      m.emissive.lerp(colours.tone, k);
      m.color.lerp(dim && !active ? colours.dim : colours.base, k);
    });
    if (rail.current) {
      rail.current.emissiveIntensity = THREE.MathUtils.lerp(rail.current.emissiveIntensity, active ? 2.4 : dim ? 0.05 : 0.25, k);
      rail.current.emissive.lerp(active && tone !== "#ff8a00" ? colours.tone : colours.tone.set("#ffb000"), k);
    }
  });
  return (
    <>
      {[0, 1, 2].map((s) => (
        <mesh key={s} geometry={plate} rotation-z={(s * Math.PI * 2) / 3 + index * 0.7}>
          <meshStandardMaterial ref={(m) => { plates.current[s] = m; }} color="#333842" metalness={0.95} roughness={0.38 + index * 0.02} emissive="#ff8a00" emissiveIntensity={0} />
        </mesh>
      ))}
      <mesh position-z={0.05}>
        <torusGeometry args={[outer - 0.31, 0.011, 8, 140]} />
        <meshStandardMaterial ref={rail} color="#20232a" metalness={0.8} roughness={0.4} emissive="#ffb000" emissiveIntensity={0.25} />
      </mesh>
      <group position-z={0.06}><Ticks radius={outer - 0.12} count={120 - index * 18} /></group>
    </>
  );
}

function Core({ active, spread, still, onReady, accent, dim = false, tone = "#ff8a00" }: Omit<SceneProps, "running" | "lite">) {
  const invalidate = useThree((s) => s.invalidate);
  // When motion is off, frames are drawn only when something changes.
  useEffect(() => { invalidate(); }, [active, spread, dim, tone, invalidate]);
  const root = useRef<THREE.Group>(null);
  const layers = useRef<(THREE.Group | null)[]>([]);
  const spin = useRef<(THREE.Group | null)[]>([]);
  const heart = useRef<THREE.Mesh>(null);
  const halo = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const g = c.getContext("2d")!;
    const fill = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    fill.addColorStop(0, "rgba(255,190,70,0.9)");
    fill.addColorStop(0.35, "rgba(255,121,0,0.28)");
    fill.addColorStop(1, "rgba(255,121,0,0)");
    g.fillStyle = fill;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }, []);
  useEffect(() => { onReady(); return () => halo.dispose(); }, [halo, onReady]);

  useFrame((state, dt) => {
    const t = still ? 0 : state.clock.elapsedTime;
    const k = still ? 1 : 1 - Math.pow(0.02, dt);
    const g = root.current!;
    // Shrinks as it opens so no layer leaves the frame.
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, 1 - spread * 0.24, k));
    // Tilts toward the pointer, and turns further as the layers separate.
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -0.32 - spread * 0.45 - state.pointer.y * 0.14, k);
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, 0.38 + spread * 0.35 + state.pointer.x * 0.2, k);
    layers.current.forEach((layer, i) => {
      if (layer) layer.position.z = THREE.MathUtils.lerp(layer.position.z, (i - 2) * (0.1 + spread * 0.62) + (active === i ? 0.22 : 0), k);
    });
    spin.current.forEach((layer, i) => { if (layer) layer.rotation.z = t * (0.09 - i * 0.012) * (i % 2 ? -1 : 1); });
    heart.current!.scale.setScalar(1 + Math.sin(t * 1.4) * 0.04);
    heart.current!.rotation.y = t * 0.3;
  });

  return (
    <group ref={root}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} ref={(el) => { layers.current[i] = el; }}>
          <group ref={(el) => { spin.current[i] = el; }}><Layer index={i} active={active === i} marked={accent === i} dim={dim} tone={active === i ? tone : "#ff8a00"} still={still} /></group>
        </group>
      ))}
      <mesh ref={heart}>
        <icosahedronGeometry args={[0.32, 3]} />
        <meshStandardMaterial color="#ffb000" emissive="#ff8a00" emissiveIntensity={1.8} roughness={0.25} />
      </mesh>
      <sprite scale={2.3}><spriteMaterial map={halo} transparent blending={THREE.AdditiveBlending} depthWrite={false} /></sprite>
      <pointLight color="#ff9a1f" intensity={9} distance={5} />
    </group>
  );
}

export default function Scene({ running, still, lite, ...props }: SceneProps) {
  return (
    <Canvas aria-hidden dpr={[1, lite ? 1.25 : 1.75]} camera={{ position: [0, 0, 8.4], fov: 38 }} gl={{ antialias: true, alpha: true }} frameloop={!running ? "never" : still ? "demand" : "always"} eventSource={typeof document === "undefined" ? undefined : document.body} eventPrefix="client">
      <Studio />
      <directionalLight position={[4, 5, 6]} intensity={1.6} />
      <directionalLight position={[-6, -2, 2]} intensity={0.9} color="#8fa3c8" />
      <Core {...props} still={still} />
    </Canvas>
  );
}
