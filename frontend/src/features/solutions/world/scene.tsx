"use client";

import { ContactShadows, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { createContext, useContext, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SCENE, type Theme } from "@/config/theme";
import { useTheme } from "@/lib/theme";
import { AREAS, type AreaId, type Decision } from "./stages";

export interface WorldProps {
  stage: number | null; decision: Decision; still: boolean; running: boolean; lite: boolean;
  drag: React.RefObject<number>; getLabel: (stage: number) => HTMLElement | null; onPick: (stage: number) => void; onReady: () => void;
}

type V = [number, number, number];
const POS: Record<AreaId, V> = { business: [0, 0, 0], threat: [-4.7, 0, 5.2], agents: [-4.9, 0, -2.9], human: [5.6, 0, 1.6], record: [4.4, 0, -5] };
/** Camera focus and visible width for the overview and for each stage. */
const VIEWS: { at: V; span: number }[] = [
  { at: [0, 0.6, 0], span: 10 }, { at: [-2.5, 0.4, 2.8], span: 11 }, { at: [-3.2, 0.6, -2], span: 11.5 }, { at: [4.3, 0.8, 1.2], span: 9 }, { at: [4.5, 0.8, -2.2], span: 11 },
];
const OVERVIEW = { at: [0, 0.2, -0.3] as V, span: 18.5 };

function createMaterials(theme: Theme) {
  const std = (color: string, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.35, ...o });
  return {
    base: std("#3a404b", { roughness: 0.8, metalness: 0.2 }),
    edge: std("#5c6370", { metalness: 0.85, roughness: 0.35 }),
    titanium: std("#9aa1ad", { metalness: 0.8, roughness: 0.38 }),
    dark: std("#3b414d", { metalness: 0.3 }),
    glass: std("#8fa0b8", { transparent: true, opacity: 0.28, roughness: 0.08, metalness: 0.2, depthWrite: false }),
    amber: std(SCENE[theme].accent, { emissive: SCENE[theme].glow, emissiveIntensity: 0.9 }),
    red: std("#ff4d4d", { emissive: "#e01e2f", emissiveIntensity: 1.1 }),
    white: std("#f4f5f7", { emissive: "#c8ccd4", emissiveIntensity: 0.35 }),
  };
}
type Mats = ReturnType<typeof createMaterials>;
const MatContext = createContext<Mats | null>(null);
const useMats = () => useContext(MatContext)!;

/** A rounded block. Every structure in the world is built from these and a few simple solids. */
function B({ p, s, m, r = 0.05, cast = true }: { p: V; s: V; m: keyof Mats; r?: number; cast?: boolean }) {
  const mats = useMats();
  return <RoundedBox position={p} args={s} radius={Math.min(r, Math.min(...s) / 2.2)} smoothness={2} material={mats[m]} castShadow={cast} receiveShadow />;
}

/** One area: its plinth, its own materials (so it can dim alone) and its label. */
function Area({ id, size, stage, onPick, still, getLabel, labelY, children }: { id: AreaId; size: [number, number]; stage: number | null; onPick: (n: number) => void; still: boolean; getLabel: WorldProps["getLabel"]; labelY: number; children: React.ReactNode }) {
  const index = AREAS.indexOf(id);
  const theme = useTheme();
  const mats = useMemo(() => createMaterials(theme), [theme]);
  const base = useMemo(() => Object.fromEntries(Object.entries(mats).map(([k, m]) => [k, { color: m.color.clone(), glow: m.emissiveIntensity }])), [mats]);
  const tmp = useMemo(() => new THREE.Color(), []);
  const group = useRef<THREE.Group>(null);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);
  const on = stage === null || stage === index;

  const point = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ camera, size: view }, dt) => {
    // Labels are ordinary elements over the canvas, moved to follow their area.
    const label = getLabel(index);
    if (label) {
      point.set(POS[id][0], labelY, POS[id][2]).project(camera);
      label.style.transform = `translate(-50%, -50%) translate(${((point.x + 1) / 2) * view.width}px, ${((1 - point.y) / 2) * view.height}px)`;
    }
    const k = still ? 1 : 1 - Math.pow(0.004, dt);
    Object.entries(mats).forEach(([name, m]) => {
      m.color.lerp(tmp.copy(base[name].color).multiplyScalar(on ? 1 : 0.45), k);
      m.emissiveIntensity = THREE.MathUtils.lerp(m.emissiveIntensity, base[name].glow * (on ? 1 : 0.15), k);
    });
    group.current!.position.y = THREE.MathUtils.lerp(group.current!.position.y, stage === index ? 0.25 : 0, k);
  });

  return (
    <MatContext.Provider value={mats}>
      <group position={POS[id]}>
        <group ref={group} onClick={(e) => { if (e.delta > 6) return; e.stopPropagation(); onPick(index); }}>
          <B p={[0, -0.3, 0]} s={[size[0], 0.5, size[1]]} m="base" r={0.14} />
          <B p={[0, -0.62, 0]} s={[size[0] * 0.86, 0.16, size[1] * 0.86]} m="edge" />
          <B p={[0, -0.03, size[1] / 2 - 0.08]} s={[size[0] - 0.4, 0.04, 0.04]} m={stage === index ? "amber" : "edge"} cast={false} />
          {children}
        </group>
      </group>
    </MatContext.Provider>
  );
}

/** Small objects that travel along a gently arced path. `until` stops them part of the way. */
function Flow({ from, to, count, m, size, speed, lift = 0.5, until = 1, still }: { from: V; to: V; count: number; m: keyof Mats; size: number; speed: number; lift?: number; until?: number; still: boolean }) {
  const mats = useMats();
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(({ clock }) => {
    refs.current.forEach((o, i) => {
      if (!o) return;
      const t = ((still ? 0 : clock.elapsedTime * speed) + i / count) % 1 * until;
      o.position.set(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t + Math.sin(t * Math.PI) * lift, from[2] + (to[2] - from[2]) * t);
      o.rotation.set(t * 3, t * 5, 0);
    });
  });
  return <>{Array.from({ length: count }, (_, i) => <mesh key={i} ref={(o) => { refs.current[i] = o; }} material={mats[m]}><boxGeometry args={[size, size, size]} /></mesh>)}</>;
}

function Business({ still }: { still: boolean }) {
  return (
    <>
      {/* Storefront: glass frontage, striped awning, sign and a bag. */}
      <group position={[-1.05, 0, 0.55]}>
        <B p={[0, 0.65, 0]} s={[1.9, 1.3, 1.3]} m="titanium" />
        <B p={[-0.35, 0.5, 0.68]} s={[0.9, 0.8, 0.04]} m="glass" cast={false} />
        <B p={[0.55, 0.42, 0.67]} s={[0.4, 0.82, 0.05]} m="dark" />
        {[-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].map((x, i) => <B key={x} p={[x, 1.08, 0.82]} s={[0.29, 0.07, 0.42]} m={i % 2 ? "dark" : "amber"} />)}
        <B p={[0, 1.52, 0.3]} s={[1.1, 0.34, 0.12]} m="dark" />
        <B p={[0, 1.52, 0.37]} s={[0.7, 0.07, 0.02]} m="white" cast={false} />
      </group>
      {/* Customer accounts: records stacked inside a glass case. */}
      <group position={[1.15, 0, 0.6]}>
        {[0, 1, 2, 3].map((i) => (
          <group key={i} position={[0, 0.16 + i * 0.3, 0]}>
            <B p={[0, 0, 0]} s={[0.95, 0.18, 0.95]} m="edge" />
            <mesh position={[-0.22, 0.01, 0.49]} rotation-x={Math.PI / 2}><cylinderGeometry args={[0.055, 0.055, 0.02, 16]} /><MatAttach m="white" /></mesh>
            <B p={[0.12, 0, 0.485]} s={[0.4, 0.04, 0.02]} m="titanium" cast={false} />
          </group>
        ))}
        <B p={[0, 0.68, 0]} s={[1.2, 1.4, 1.2]} m="glass" cast={false} />
      </group>
      {/* Database and server building with lit rack slots. */}
      <group position={[0.1, 0, -0.95]}>
        <B p={[0, 1.05, 0]} s={[2.3, 2.1, 1]} m="dark" />
        <B p={[0, 2.16, 0]} s={[2.45, 0.12, 1.12]} m="titanium" />
        {[0, 1, 2, 3, 4, 5].map((row) => [-0.7, 0, 0.7].map((x) => (
          <group key={`${row}${x}`} position={[x, 0.3 + row * 0.3, 0.52]}>
            <B p={[0, 0, 0]} s={[0.55, 0.16, 0.04]} m="edge" cast={false} />
            <B p={[0.18, 0, 0.03]} s={[0.05, 0.05, 0.02]} m={(row + Math.round(x * 2)) % 3 ? "white" : "amber"} cast={false} />
          </group>
        )))}
      </group>
      <Flow from={[-0.4, 0.14, 4.2]} to={[-1.05, 0.14, 1.4]} count={4} m="white" size={0.16} speed={0.12} lift={0} still={still} />
    </>
  );
}

/** Attaches a shared area material to a hand-built mesh. */
function MatAttach({ m }: { m: keyof Mats }) {
  const mats = useMats();
  return <primitive object={mats[m]} attach="material" />;
}

function Threat({ decision, stage, still }: { decision: Decision; stage: number | null; still: boolean }) {
  const toShop: V = [POS.business[0] - POS.threat[0] - 1.4, 0.5, POS.business[2] - POS.threat[2] + 1.4];
  const blocked = decision === "approved";
  return (
    <>
      {/* A jagged, unlit source with a red beacon. */}
      {[[-0.5, 0.75, -0.2, 0.5, 1.5], [0.15, 1.05, -0.45, 0.45, 2.1], [0.6, 0.55, 0.2, 0.4, 1.1], [-0.15, 0.4, 0.5, 0.45, 0.8]].map(([x, y, z, w, h], i) => (
        <group key={i} position={[x, y, z]} rotation={[0, i * 0.7, (i % 2 ? 1 : -1) * 0.12]}><B p={[0, 0, 0]} s={[w, h, w]} m="dark" r={0.02} /></group>
      ))}
      <mesh position={[0.15, 2.3, -0.45]}><octahedronGeometry args={[0.2]} /><MatAttach m="red" /></mesh>
      <Flow from={[0.5, 0.5, -0.5]} to={toShop} count={7} m="red" size={0.19} speed={0.16} lift={1} until={blocked ? 0.72 : 1} still={still} />
      {/* Once approved, a wall rises and the attempts stop against it. */}
      <Barrier position={[toShop[0] * 0.76, 0, toShop[2] * 0.76]} up={blocked && stage !== null} still={still} />
    </>
  );
}

function Barrier({ position, up, still }: { position: V; up: boolean; still: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    const g = ref.current!;
    g.scale.y = THREE.MathUtils.lerp(g.scale.y, up ? 1 : 0.001, still ? 1 : 1 - Math.pow(0.02, dt));
    g.visible = g.scale.y > 0.02;
  });
  return (
    <group position={position} rotation-y={Math.PI / 4}>
      <group ref={ref}>
        <B p={[0, 0.65, 0]} s={[2.2, 1.3, 0.1]} m="glass" cast={false} />
        <B p={[0, 1.32, 0]} s={[2.25, 0.07, 0.14]} m="amber" />
        {[-1.1, 1.1].map((x) => <B key={x} p={[x, 0.65, 0]} s={[0.12, 1.35, 0.18]} m="titanium" />)}
      </group>
    </group>
  );
}

function Agents({ paused, still }: { paused: boolean; still: boolean }) {
  const beam = useRef<THREE.Group>(null);
  const prism = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = still ? 0 : clock.elapsedTime;
    beam.current!.rotation.y = t * 0.8;
    prism.current!.rotation.y = t * 0.6;
    prism.current!.position.y = 1.35 + Math.sin(t * 1.5) * 0.08;
  });
  const stations: V[] = [[-1.5, 0, 1.3], [0, 0, -0.2], [1.6, 0, -1.4]];
  return (
    <>
      {stations.map((p, i) => <group key={i} position={p}><B p={[0, 0.1, 0]} s={[1.15, 0.2, 1.15]} m="edge" /></group>)}
      {/* Watching: a lookout tower with a sweeping beam. */}
      <group position={stations[0]}>
        <B p={[0, 0.85, 0]} s={[0.34, 1.3, 0.34]} m="titanium" />
        <B p={[0, 1.65, 0]} s={[0.66, 0.3, 0.66]} m="glass" cast={false} />
        <B p={[0, 1.85, 0]} s={[0.76, 0.09, 0.76]} m="dark" />
        <group ref={beam} position={[0, 1.65, 0]}><B p={[0.45, 0, 0]} s={[0.75, 0.07, 0.1]} m="amber" cast={false} /></group>
      </group>
      {/* Investigating: a prism held between two uprights. */}
      <group position={stations[1]}>
        {[-0.45, 0.45].map((x) => <B key={x} p={[x, 0.9, 0]} s={[0.12, 1.45, 0.3]} m="titanium" />)}
        <mesh ref={prism} castShadow><octahedronGeometry args={[0.34]} /><MatAttach m="amber" /></mesh>
        <B p={[0, 1.68, 0]} s={[1.1, 0.1, 0.34]} m="dark" />
      </group>
      {/* Explaining: a standing slab with lines of plain text. */}
      <group position={stations[2]} rotation-y={0.35}>
        <B p={[0, 1.05, 0]} s={[0.95, 1.6, 0.14]} m="dark" />
        {[0.8, 0.6, 0.7, 0.45, 0.65].map((w, i) => <B key={i} p={[(w - 0.8) / 2, 1.6 - i * 0.26, 0.09]} s={[w, 0.07, 0.02]} m={i === 4 ? "amber" : "white"} cast={false} />)}
      </group>
      {!paused && stations.map((p, i) => (
        <Flow key={i} from={[p[0], 1.1, p[2]]} to={[POS.business[0] - POS.agents[0], 1.2, POS.business[2] - POS.agents[2] - 0.6]} count={4} m="amber" size={0.09} speed={0.22 + i * 0.03} lift={0.7} still={still} />
      ))}
    </>
  );
}

function Human({ decision, stage, still }: { decision: Decision; stage: number | null; still: boolean }) {
  const beacon = useRef<THREE.Mesh>(null);
  const arm = useRef<THREE.Group>(null);
  const waiting = stage === 3 && !decision;
  useFrame(({ clock }, dt) => {
    const t = still ? 0 : clock.elapsedTime;
    beacon.current!.scale.setScalar(waiting ? 1 + Math.sin(t * 4) * 0.25 : 0.7);
    const g = arm.current!;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, decision === "approved" ? 1.35 : 0, still ? 1 : 1 - Math.pow(0.02, dt));
  });
  return (
    <>
      <B p={[0.2, 0.08, 0]} s={[2.6, 0.16, 2.3]} m="edge" />
      {/* Desk and screen. */}
      <B p={[-0.15, 0.78, 0]} s={[0.75, 0.1, 1.5]} m="titanium" />
      {[-0.65, 0.65].map((z) => <B key={z} p={[-0.15, 0.45, z]} s={[0.6, 0.62, 0.08]} m="dark" />)}
      <B p={[-0.35, 1.22, 0]} s={[0.08, 0.6, 0.95]} m="dark" />
      <B p={[-0.3, 1.22, 0]} s={[0.02, 0.5, 0.84]} m={waiting ? "amber" : "glass"} cast={false} />
      {/* The person, seated, facing the screen. */}
      <group position={[0.75, 0, 0]}>
        <B p={[0.05, 0.55, 0]} s={[0.55, 0.14, 0.6]} m="dark" />
        <B p={[0.35, 0.95, 0]} s={[0.12, 0.85, 0.6]} m="dark" />
        <mesh position={[0, 1.08, 0]} castShadow><capsuleGeometry args={[0.24, 0.45, 6, 16]} /><MatAttach m="white" /></mesh>
        <mesh position={[0, 1.77, 0]} castShadow><sphereGeometry args={[0.22, 24, 16]} /><MatAttach m="white" /></mesh>
        {[-0.3, 0.3].map((z) => <group key={z} position={[-0.25, 1.02, z]} rotation-z={1.15}><mesh castShadow><capsuleGeometry args={[0.075, 0.42, 4, 10]} /><MatAttach m="white" /></mesh></group>)}
      </group>
      <mesh ref={beacon} position={[-0.3, 2.15, 0]}><octahedronGeometry args={[0.19]} /><MatAttach m="amber" /></mesh>
      {/* The gate between a recommendation and any action. It lifts only on approval. */}
      <group position={[-1.55, 0, 0]}>
        <B p={[0, 0.45, 1]} s={[0.22, 0.9, 0.22]} m="titanium" />
        <group ref={arm} position={[0, 0.85, 1]}><B p={[0, 0, -0.95]} s={[0.12, 0.14, 1.9]} m={decision === "approved" ? "white" : "amber"} /></group>
      </group>
      {/* The recommendation arriving, then the approved action leaving for the business. */}
      {!decision && stage === 3 && <Flow from={[POS.agents[0] - POS.human[0], 1.6, POS.agents[2] - POS.human[2]]} to={[-0.3, 1.5, 0]} count={3} m="amber" size={0.2} speed={0.25} lift={1.8} still={still} />}
      {decision === "approved" && <Flow from={[-1.2, 0.5, 0]} to={[POS.business[0] - POS.human[0] + 1.6, 0.5, POS.business[2] - POS.human[2]]} count={3} m="amber" size={0.18} speed={0.35} lift={0.2} still={still} />}
    </>
  );
}

function Record({ decision, stage, still }: { decision: Decision; stage: number | null; still: boolean }) {
  const filled = decision ? 4 : stage !== null && stage >= 3 ? 2 : stage === 2 ? 1 : 0;
  return (
    <>
      {/* An archive: columns, a roof and four shelves. Each lit tablet is one entry. */}
      {[[-1.15, -0.6], [1.15, -0.6], [-1.15, 0.6], [1.15, 0.6]].map(([x, z]) => <B key={`${x}${z}`} p={[x, 1.05, z]} s={[0.18, 2.1, 0.18]} m="titanium" />)}
      <B p={[0, 2.2, 0]} s={[2.7, 0.2, 1.6]} m="titanium" />
      <B p={[0, 2.38, 0]} s={[2.2, 0.16, 1.2]} m="dark" />
      <B p={[0, 1.05, -0.62]} s={[2.2, 2, 0.08]} m="dark" />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} position={[0, 0.35 + (3 - i) * 0.46, 0]}>
          <B p={[0, -0.14, -0.15]} s={[2.1, 0.06, 0.75]} m="edge" />
          <B p={[-0.1, 0.04, -0.1]} s={[1.5, 0.26, 0.3]} m={i < filled ? "titanium" : "base"} />
          <B p={[0.82, 0.04, 0.06]} s={[0.14, 0.14, 0.06]} m={i < filled ? "amber" : "dark"} cast={false} />
          {i < filled && <B p={[-0.3, 0.04, 0.07]} s={[0.9, 0.06, 0.02]} m="white" cast={false} />}
        </group>
      ))}
      {decision && <Flow from={[POS.human[0] - POS.record[0] - 0.3, 1.8, POS.human[2] - POS.record[2]]} to={[0, 1.2, 0.5]} count={3} m={decision === "approved" ? "amber" : "white"} size={0.22} speed={0.28} lift={2.2} still={still} />}
    </>
  );
}

/** Raised walkways joining the areas, in the order the story travels. */
function Walkways({ stage }: { stage: number | null }) {
  const theme = useTheme();
  const mats = useMemo(() => createMaterials(theme), [theme]);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);
  const links: [AreaId, AreaId][] = [["threat", "business"], ["business", "agents"], ["agents", "human"], ["human", "record"]];
  return (
    <>
      {links.map(([a, b], i) => {
        const [x1, , z1] = POS[a], [x2, , z2] = POS[b];
        const live = stage !== null && i === Math.min(Math.max(stage, 1), 4) - 1;
        return (
          <group key={a + b} position={[(x1 + x2) / 2, -0.48, (z1 + z2) / 2]} rotation-y={-Math.atan2(z2 - z1, x2 - x1)}>
            <mesh material={mats.base} receiveShadow><boxGeometry args={[Math.hypot(x2 - x1, z2 - z1), 0.1, 0.34]} /></mesh>
            <mesh position-y={0.065} material={live ? mats.amber : mats.edge}><boxGeometry args={[Math.hypot(x2 - x1, z2 - z1), 0.025, 0.05]} /></mesh>
          </group>
        );
      })}
    </>
  );
}

/** An orthographic camera that glides between views; the pointer or a drag turns it slightly. */
function Rig({ stage, still, drag, lite }: { stage: number | null; still: boolean; drag: React.RefObject<number>; lite: boolean }) {
  const look = useRef(new THREE.Vector3(...OVERVIEW.at));
  const angle = useRef(Math.PI / 4);
  const first = useRef(true);
  useFrame((state, dt) => {
    const k = still || first.current ? 1 : 1 - Math.pow(0.03, dt);
    first.current = false;
    const view = stage === null ? OVERVIEW : VIEWS[stage];
    const camera = state.camera as THREE.OrthographicCamera;
    const zoom = Math.min(state.size.width / (view.span * (lite ? 0.9 : 1)), state.size.height / (view.span * 0.64));
    camera.zoom = THREE.MathUtils.lerp(camera.zoom, zoom, k);
    look.current.lerp(new THREE.Vector3(...view.at), k);
    const turn = still ? 0 : drag.current + (lite ? 0 : state.pointer.x * 0.07);
    angle.current = THREE.MathUtils.lerp(angle.current, Math.PI / 4 + turn, k);
    camera.position.set(look.current.x + Math.sin(angle.current) * 24, look.current.y + 19, look.current.z + Math.cos(angle.current) * 24);
    camera.lookAt(look.current);
    camera.updateProjectionMatrix();
  });
  return null;
}

/** With motion off, a frame is drawn only when the story changes. */
function Redraw({ watch }: { watch: unknown[] }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => { invalidate(); const t = setTimeout(invalidate, 60); return () => clearTimeout(t); }, [invalidate, ...watch]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

function World({ stage, decision, still, lite, drag, getLabel, onPick, onReady }: Omit<WorldProps, "running">) {
  useEffect(() => onReady(), [onReady]);
  const theme = useTheme();
  const area = { stage, still, getLabel, onPick };
  return (
    <>
      <Rig stage={stage} still={still} drag={drag} lite={lite} />
      <Redraw watch={[stage, decision, theme]} />
      <hemisphereLight args={["#d5def0", "#2a2e36", 1.7]} />
      <directionalLight position={[7, 14, 9]} intensity={2.1} color="#fff1dc" castShadow shadow-mapSize={lite ? [512, 512] : [2048, 2048]} shadow-camera-left={-13} shadow-camera-right={13} shadow-camera-top={13} shadow-camera-bottom={-13} shadow-bias={-0.0006} />
      <directionalLight position={[-9, 5, -6]} intensity={0.7} color="#7f97c4" />
      <Walkways stage={stage} />
      <Area id="business" size={[4.4, 3.4]} labelY={3} {...area}><Business still={still} /></Area>
      <Area id="threat" size={[2.6, 2.4]} labelY={3.1} {...area}><Threat decision={decision} stage={stage} still={still} /></Area>
      <Area id="agents" size={[4.8, 4.2]} labelY={3} {...area}><Agents paused={stage === 3 && !decision} still={still} /></Area>
      <Area id="human" size={[3.3, 3]} labelY={3.1} {...area}><Human decision={decision} stage={stage} still={still} /></Area>
      <Area id="record" size={[3.4, 2.4]} labelY={3.2} {...area}><Record decision={decision} stage={stage} still={still} /></Area>
      <ContactShadows position={[0, -1.6, 0]} scale={28} blur={2.6} opacity={0.55} far={4} frames={1} resolution={lite ? 256 : 512} />
    </>
  );
}

export default function Scene({ running, ...props }: WorldProps) {
  return (
    <Canvas aria-hidden orthographic shadows="percentage" dpr={[1, props.lite ? 1.25 : 1.75]} camera={{ position: [17, 19, 17], zoom: 40, near: 0.1, far: 100 }} frameloop={!running ? "never" : props.still ? "demand" : "always"} style={{ touchAction: "pan-y" }}>
      <World {...props} />
    </Canvas>
  );
}
