"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { mesh, nodes } from "./graph-data";

const PHASES = ["Watching sessions", "Connecting the evidence", "One attacker identified", "Threat contained"];

const GraphScene = dynamic(() => import("./graph-scene"), { ssr: false });

const at = ([x, y]: [number, number, number]) => [500 + x * 160, 420 - y * 110] as const;

function StaticGraph() {
  return (
    <svg viewBox="0 0 1000 700" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full opacity-60">
      {mesh.map(([a, b]) => {
        const [x1, y1] = at(nodes[a].pos);
        const [x2, y2] = at(nodes[b].pos);
        return <line key={`${a}-${b}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--line)" />;
      })}
      {nodes.map((n, i) => {
        const [x, y] = at(n.pos);
        return (
          <g key={i}>
            {n.linked && <line x1={x} y1={y} x2="500" y2="540" stroke="var(--accent)" strokeOpacity="0.2" />}
            <circle cx={x} cy={y} r={n.linked ? 4 : 3} fill={n.linked ? "var(--accent)" : "var(--muted)"} />
          </g>
        );
      })}
      <circle cx="500" cy="540" r="10" fill="var(--accent)" />
    </svg>
  );
}

export function HeroBackground() {
  const box = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<{ drag: boolean } | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState(0);

  // 3D on every device, unless motion is reduced or WebGL is missing.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const gl = !!document.createElement("canvas").getContext("webgl2");
    const update = () => {
      const on = gl && !reduce.matches;
      setMode(on ? { drag: window.matchMedia("(pointer: fine)").matches } : null);
      if (!on) setReady(false);
    };
    const timer = window.setTimeout(update, 1200); // let the page settle first
    reduce.addEventListener("change", update);
    return () => { window.clearTimeout(timer); reduce.removeEventListener("change", update); };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={box} aria-hidden="true" className={`absolute inset-0 ${mode?.drag ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}>
        {!ready && <StaticGraph />}
        {mode && <GraphScene active={visible} drag={mode.drag} onReady={() => setReady(true)} onPhase={setPhase} />}
      </div>
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-mono text-xs text-muted">
        <span className="text-accent">$ {PHASES[ready ? phase : 3]}</span> · simulation
      </p>
    </>
  );
}
