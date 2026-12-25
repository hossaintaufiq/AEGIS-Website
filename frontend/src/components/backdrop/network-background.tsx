"use client";
import { useEffect, useRef } from "react";
import { colors } from "./theme";

/** Addresses are from reserved documentation ranges. */
const terminalLines = [
  "POST /login 198.51.100.7 401",
  "session 7f3a new device",
  "trace 203.0.113.24 -> actor#12",
  "actor#12 linked: 4 sessions",
  "GET /account/payouts flagged",
  "policy: step-up required",
  "containment within limits: ok",
  "record appended #004821",
];

type Node = { x: number; y: number; vx: number; vy: number };
const rand = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

/** Page-wide backdrop: drifting network, travelling packets, traced attackers and terminal text. */
export function NetworkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, raf = 0, last = 0, nextIncident = 1;
    let nodes: Node[] = [];
    let packets: { a: number; b: number; p: number }[] = [];
    let logs: { x: number; y: number; text: string; age: number }[] = [];
    let columns: { x: number; y: number; speed: number; chars: string[] }[] = [];
    let incident: { at: number; peers: number[]; age: number } | null = null;

    const hex = () => Math.floor(Math.random() * 16).toString(16);
    const newLog = (age = 0) => ({ x: rand(8, Math.max(9, w - 230)), y: rand(80, h - 20), text: pick(terminalLines), age });

    const resize = () => {
      // Ignore height-only changes from mobile browser toolbars.
      if (window.innerWidth === w && Math.abs(window.innerHeight - h) < 140) return;
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(80, Math.max(28, (w * h) / 17000)));
      nodes = Array.from({ length: count }, () => ({ x: rand(0, w), y: rand(0, h), vx: rand(-9, 9), vy: rand(-9, 9) }));
      packets = [];
      incident = null;
      logs = Array.from({ length: w < 640 ? 3 : 7 }, () => newLog(rand(0, 6)));
      columns = Array.from({ length: Math.ceil(w / 170) }, (_, i) => ({ x: i * 170 + rand(10, 90), y: rand(-h, h), speed: rand(20, 55), chars: Array.from({ length: 12 }, hex) }));
      draw(0);
    };

    const line = (a: Node, b: Node, color: string, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    };
    const dot = (x: number, y: number, r: number, color: string, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    function draw(dt: number) {
      const c = ctx!;
      c.clearRect(0, 0, w, h);
      c.lineWidth = 1;
      c.font = "11px ui-monospace, Menlo, monospace";
      const reach = w < 640 ? 115 : 160;

      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      const edges: [number, number][] = [];
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < reach) {
            edges.push([i, j]);
            line(nodes[i], nodes[j], colors.dim, 0.2 * (1 - d / reach));
          }
        }
        dot(nodes[i].x, nodes[i].y, 1.6, colors.dim, 0.45);
      }

      if (motion.matches) return;

      if (edges.length && packets.length < nodes.length / 5 && Math.random() < dt * 9) {
        const [a, b] = pick(edges);
        packets.push({ a, b, p: 0 });
      }
      packets = packets.filter((k) => (k.p += dt * 0.9) < 1);
      for (const k of packets) {
        const a = nodes[k.a], b = nodes[k.b];
        dot(a.x + (b.x - a.x) * k.p, a.y + (b.y - a.y) * k.p, 1.8, colors.accent, 0.8);
      }

      // An attacker is traced across several nodes, then contained.
      nextIncident -= dt;
      if (!incident && nextIncident <= 0) {
        const at = Math.floor(Math.random() * nodes.length);
        const peers = nodes
          .map((n, i) => [Math.hypot(n.x - nodes[at].x, n.y - nodes[at].y), i])
          .sort((a, b) => a[0] - b[0])
          .slice(1, 6)
          .map((x) => x[1]);
        incident = { at, peers, age: 0 };
      }
      if (incident) {
        const { at, peers } = incident;
        const age = (incident.age += dt);
        const done = age > 2.2;
        const color = done ? colors.accent : colors.threat;
        const fade = Math.max(0, Math.min(1, 4 - age));
        const hub = nodes[at];
        peers.forEach((p, i) => {
          if (age > i * 0.3) {
            line(hub, nodes[p], color, 0.55 * fade);
            dot(nodes[p].x, nodes[p].y, 2.6, color, 0.9 * fade);
          }
        });
        dot(hub.x, hub.y, 4, color, fade);
        if (done) {
          c.globalAlpha = Math.max(0, 1 - (age - 2.2) / 1.4) * 0.6;
          c.strokeStyle = colors.accent;
          c.beginPath();
          c.arc(hub.x, hub.y, (age - 2.2) * 80, 0, Math.PI * 2);
          c.stroke();
        }
        c.globalAlpha = 0.75 * fade;
        c.fillStyle = color;
        c.fillText(done ? "contained" : "tracing…", hub.x + 10, hub.y - 8);
        if (age > 4) {
          incident = null;
          nextIncident = rand(0.8, 2.5);
        }
      }

      c.fillStyle = colors.accent;
      logs = logs.map((l) => ((l.age += dt) > 7 ? newLog() : l));
      for (const l of logs) {
        c.globalAlpha = 0.28 * Math.max(0, Math.min(1, 7 - l.age));
        const typed = Math.floor(l.age * 18);
        c.fillText(`> ${l.text.slice(0, typed)}${typed < l.text.length ? "_" : ""}`, l.x, l.y);
      }
      for (const col of columns) {
        col.y += col.speed * dt;
        if (col.y > h + 200) col.y = rand(-300, 0);
        if (Math.random() < dt * 4) col.chars[Math.floor(Math.random() * col.chars.length)] = hex();
        col.chars.forEach((ch, i) => {
          c.globalAlpha = 0.02 + i * 0.014;
          c.fillText(ch, col.x, col.y + i * 15);
        });
      }
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 33) return; // ~30 fps is enough for a backdrop
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (motion.matches) draw(0);
      else if (!document.hidden) raf = requestAnimationFrame(frame);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", start);
    motion.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", start);
      motion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 -z-10 h-lvh w-full" />;
}
