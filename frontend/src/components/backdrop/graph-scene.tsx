"use client";
import { OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { colors as theme } from "./theme";
import { mesh, nodes } from "./graph-data";

const LOOP = 10; // seconds
const clamp = THREE.MathUtils.clamp;
const smooth = (v: number, a: number, b: number) => THREE.MathUtils.smoothstep(v, a, b);

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function Graph({ spin, onPhase }: { spin: boolean; onPhase: (p: number) => void }) {
  const root = useRef<THREE.Group>(null);
  const tex = useMemo(() => glowTexture(), []);
  const sprites = useRef<(THREE.Sprite | null)[]>([]);
  const actor = useRef<THREE.Sprite>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const time = useRef(0);
  const phase = useRef(-1);
  // Widen the cloud on landscape screens and narrow it on phones.
  const spread = useThree((st) => clamp(st.size.width / st.size.height, 0.65, 1.7));

  const { meshGeo, linkGeo, colors } = useMemo(() => {
    const meshGeo = new THREE.BufferGeometry().setFromPoints(mesh.flatMap(([a, b]) => [new THREE.Vector3(...nodes[a].pos), new THREE.Vector3(...nodes[b].pos)]));
    const linked = nodes.filter((n) => n.linked);
    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linked.length * 6), 3));
    const colors = {
      idle: new THREE.Color(theme.muted),
      hot: new THREE.Color(theme.threat),
      warn: new THREE.Color(theme.threat),
      ok: new THREE.Color(theme.accent),
    };
    return { meshGeo, linkGeo, colors };
  }, []);

  const linkMat = useRef<THREE.LineBasicMaterial>(null);
  const links = useRef<THREE.LineSegments>(null);

  useEffect(() => () => { tex.dispose(); meshGeo.dispose(); linkGeo.dispose(); }, [tex, meshGeo, linkGeo]);

  useFrame(({ clock }, delta) => {
    time.current = (time.current + Math.min(delta, 0.05)) % LOOP;
    const t = time.current;
    if (spin && root.current) root.current.rotation.y += Math.min(delta, 0.05) * 0.09;
    const fade = 1 - smooth(t, 9, 10);
    const contained = smooth(t, 6.4, 7) * fade;

    const next = t < 2 ? 0 : t < 5 ? 1 : t < 6.4 ? 2 : 3;
    if (next !== phase.current) onPhase((phase.current = next));

    if (!links.current) return;
    const pos = links.current.geometry.attributes.position as THREE.BufferAttribute;
    let li = 0;
    nodes.forEach((n, i) => {
      const s = sprites.current[i];
      if (!s) return;
      const join = n.linked ? smooth(t, 2 + n.order * 2.2, 3 + n.order * 2.2) * fade : 0;
      const pull = 1 - join * 0.22;
      s.position.set(n.pos[0] * pull * spread, n.pos[1] * pull, n.pos[2] * pull * spread);
      const mat = s.material;
      mat.color.copy(colors.idle);
      if (n.linked) mat.color.lerp(colors.warn, join).lerp(colors.ok, contained);
      s.scale.setScalar(0.2 + join * 0.16 + Math.sin(clock.elapsedTime * 2 + i) * 0.015);
      if (n.linked) {
        pos.setXYZ(li * 2, s.position.x, s.position.y, s.position.z);
        pos.setXYZ(li * 2 + 1, s.position.x * (1 - join), s.position.y * (1 - join), s.position.z * (1 - join));
        li++;
      }
    });
    pos.needsUpdate = true;
    linkMat.current?.color.copy(colors.warn).lerp(colors.ok, contained);

    const flash = Math.max(0, Math.sin((t - 5) * Math.PI * 4)) * (t > 5 && t < 6.4 ? 1 : 0);
    if (actor.current) {
      const resolved = smooth(t, 3.5, 5) * fade;
      actor.current.material.color.copy(colors.idle).lerp(colors.hot, resolved).lerp(colors.ok, contained);
      actor.current.scale.setScalar(0.35 + resolved * 0.55 + flash * 0.6);
    }
    if (pulse.current) {
      const k = clamp((t - 6.4) / 1.8, 0, 1);
      pulse.current.visible = k > 0 && k < 1;
      pulse.current.scale.setScalar(0.3 + k * 2.6);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = (1 - k) * 0.25;
    }
  });

  const sprite = { map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false } as const;

  return (
    <group ref={root} position={[0, -1.5, 0]}>
      <lineSegments geometry={meshGeo} scale={[spread, 1, spread]}>
        <lineBasicMaterial color={theme.muted} transparent opacity={0.13} />
      </lineSegments>
      <lineSegments ref={links} geometry={linkGeo} frustumCulled={false}>
        <lineBasicMaterial ref={linkMat} transparent opacity={0.6} />
      </lineSegments>
      {nodes.map((n, i) => (
        <sprite key={i} ref={(el) => { sprites.current[i] = el; }} position={n.pos} scale={0.2}>
          <spriteMaterial {...sprite} />
        </sprite>
      ))}
      <sprite ref={actor}>
        <spriteMaterial {...sprite} />
      </sprite>
      <mesh ref={pulse} visible={false}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshBasicMaterial color={theme.accent} wireframe transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function GraphScene({ active, drag, onReady, onPhase }: { active: boolean; drag: boolean; onReady: () => void; onPhase: (p: number) => void }) {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 8.2], fov: 45 }}
      dpr={[1, drag ? 1.75 : 1.25]}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
      onCreated={onReady}
      aria-hidden="true"
      // R3F enables pointer events on its wrapper; touch devices must scroll straight through.
      style={{ pointerEvents: drag ? "auto" : "none" }}
    >
      <Graph spin={!drag} onPhase={onPhase} />
      {drag && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} minPolarAngle={1.35} maxPolarAngle={1.8} />}
    </Canvas>
  );
}
