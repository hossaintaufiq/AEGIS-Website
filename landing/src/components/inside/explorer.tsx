"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation, m } from "framer-motion";
import { Check, X } from "lucide-react";
import { inside } from "@/config/site";
import { cn } from "@/lib/utils";
import { WorldDiagram } from "./iso";
import { STAGES, type Decision } from "./world/stages";

const Scene = dynamic(() => import("./world/scene"), { ssr: false });

class Guard extends Component<{ children: React.ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

/** The 3D world, with the five stages as a connected row underneath. */
export function Explorer() {
  const [stage, setStage] = useState<number | null>(null);
  const [decision, setDecision] = useState<Decision>(null);
  const [view, setView] = useState({ gl: false, still: false, lite: false });
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const record = useRef<HTMLDivElement>(null);
  const focus = useRef(false);
  const drag = useRef(0);
  const touch = useRef<number | null>(null);
  const labels = useRef<(HTMLElement | null)[]>([]);
  const getLabel = useCallback((i: number) => labels.current[i] ?? null, []);
  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => { setReady(false); setView((v) => ({ ...v, gl: false })); }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setVisible(e.isIntersecting);
      if (!e.isIntersecting) return;
      setView((v) => {
        if (v.gl) return v;
        const probe = document.createElement("canvas").getContext("webgl2");
        probe?.getExtension("WEBGL_lose_context")?.loseContext();
        return { gl: !!probe, still: matchMedia("(prefers-reduced-motion: reduce)").matches, lite: matchMedia("(max-width: 767px)").matches };
      });
    }, { rootMargin: "200px" });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => { if (focus.current) { focus.current = false; record.current?.focus({ preventScroll: true }); } }, [stage, decision]);

  /** Choosing the active stage again returns to the whole system. */
  const pick = (n: number) => {
    setStage(stage === n ? null : n);
    frame.current?.scrollIntoView({ block: "nearest" });
  };
  const decide = (d: Decision) => { focus.current = true; setDecision(d); setStage(4); };
  const current = stage === null ? null : STAGES[stage];

  return (
    <div>
      <div ref={frame} className="relative mx-auto max-w-3xl scroll-mt-20 overflow-hidden rounded-2xl border border-line bg-bg shadow-[0_0_80px_-30px_var(--accent)]">
        <div ref={box} className="relative h-[17rem] bg-[radial-gradient(120%_90%_at_50%_35%,#14251f,#070b0c_70%)] sm:h-[22rem] lg:h-[25rem]"
          onPointerDown={(e) => { if (e.pointerType !== "mouse") touch.current = e.clientX; }}
          onPointerMove={(e) => { if (touch.current !== null) drag.current = Math.max(-0.45, Math.min(0.45, (touch.current - e.clientX) / 260)); }}
          onPointerUp={() => { touch.current = null; }} onPointerCancel={() => { touch.current = null; }}
          role="img" aria-label={`3D model of a protected business. ${current ? `Showing: ${current.label}.` : "Showing all five areas."}`} style={{ touchAction: "pan-y" }}>
          <div className={cn("absolute inset-0 p-3 transition-opacity duration-700", ready && "pointer-events-none opacity-0")}><WorldDiagram active={stage} /></div>
          {view.gl && <div className="absolute inset-0"><Guard onFail={onFail}><Scene stage={stage} decision={decision} still={view.still} lite={view.lite} running={visible} drag={drag} getLabel={getLabel} onPick={setStage} onReady={onReady} /></Guard></div>}
          <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", !ready && "hidden")}>
            {STAGES.map((s, i) => (
              <span key={s.id} ref={(el) => { labels.current[i] = el; }} className={cn("absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded border border-line bg-bg/90 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-fg", stage !== null && stage !== i && "invisible")}>
                <b className="text-accent">0{i + 1}</b><span className={cn(stage === null && "max-md:hidden")}>{s.label}</span>
              </span>
            ))}
          </div>
          <p className="pointer-events-none absolute left-3 top-3 rounded border border-accent/50 bg-bg/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-accent">Simulated demonstration</p>
        </div>

        {/* Appears only when there is something to decide or read back. */}
        <div aria-live="polite" className="lg:absolute lg:bottom-3 lg:right-3 lg:w-72">
          {stage === 3 && (
            <div className="border-t border-accent/50 bg-panel/95 p-4 lg:rounded-xl lg:border">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">Security decision required</p>
              <p className="mt-2 text-sm font-medium">Block 14 suspicious addresses and reset 2 compromised passwords.</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => decide("approved")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent font-semibold text-bg"><Check className="size-4" aria-hidden />Approve</button>
                <button type="button" onClick={() => decide("rejected")} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/30 font-semibold hover:border-white/60"><X className="size-4" aria-hidden />Reject</button>
              </div>
              <p className="mt-2 text-xs text-muted">{decision ? `You ${decision} this. Choosing again replaces the answer.` : "Nothing happens until you choose."}</p>
            </div>
          )}
          {stage === 4 && (
            <div ref={record} tabIndex={-1} className="border-t border-accent/50 bg-panel/95 p-4 text-sm outline-none lg:rounded-xl lg:border">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">The record</p>
              <ul className="mt-3 space-y-2">
                <li>Investigation completed</li>
                <li>Recommendation: block 14 addresses, reset 2 passwords</li>
                <li className={decision ? "" : "text-muted"}>{decision ? `Human decision: ${decision} by the demo visitor` : "Waiting for a person to decide (step 4)"}</li>
                {decision && <li>{decision === "approved" ? "Outcome: addresses blocked, passwords reset (simulated)" : "Outcome: no action taken, case stays open"}</li>}
              </ul>
            </div>
          )}
        </div>
      </div>

      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <div className="relative mt-10">
            {/* Line runs from the first circle to the last. */}
            <div aria-hidden className="absolute bottom-10 left-5 top-5 w-px lg:bottom-auto lg:left-[10%] lg:right-[10%] lg:h-px lg:w-auto lg:[container-type:inline-size]">
              <m.div className="reveal size-full origin-top-left bg-accent/35" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} />
              <span className="travel-x absolute -top-[3px] left-0 hidden size-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--accent)] lg:block" />
            </div>
            <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
              {STAGES.map((s, i) => (
                <li key={s.id}>
                  <button type="button" aria-pressed={stage === i} onClick={() => pick(i)} className="group flex w-full gap-4 text-left lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                    <span className={cn("grid size-10 shrink-0 place-items-center rounded-full border border-accent/60 font-mono text-xs transition-shadow group-hover:shadow-[0_0_18px_-2px_var(--accent)]", stage === i ? "bg-accent text-bg shadow-[0_0_22px_-2px_var(--accent)]" : "bg-bg text-accent")}>0{i + 1}</span>
                    <span>
                      <span className="block text-lg font-semibold lg:mt-4">{s.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted">{inside.stages[i]}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </MotionConfig>
      </LazyMotion>
    </div>
  );
}
