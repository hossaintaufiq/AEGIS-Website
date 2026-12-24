"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Map as MapIcon, Pause, Play, RotateCcw, X } from "lucide-react";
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

const control = "inline-flex min-h-11 items-center justify-center gap-2 rounded border border-white/15 px-4 text-sm hover:border-white/40 disabled:opacity-40 disabled:hover:border-white/15";

/** The interactive world, its five stages, the walkthrough and the human decision. */
export function Explorer() {
  const [stage, setStage] = useState<number | null>(null);
  const [decision, setDecision] = useState<Decision>(null);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState({ gl: false, still: false, lite: false });
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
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

  // The walkthrough advances on its own, but never past an unanswered decision.
  const waiting = stage === 3 && !decision;
  useEffect(() => {
    if (!playing || waiting || !visible) return;
    const t = setTimeout(() => (stage === 4 ? setPlaying(false) : setStage(stage === null ? 0 : stage + 1)), stage === null ? 800 : 5000);
    return () => clearTimeout(t);
  }, [playing, waiting, visible, stage]);
  useEffect(() => { if (focus.current) { focus.current = false; heading.current?.focus({ preventScroll: true }); } }, [stage, decision]);

  const go = (n: number | null) => { setPlaying(false); setStage(n); };
  const decide = (d: Decision) => { focus.current = true; setDecision(d); setStage(4); };
  const restart = () => { setDecision(null); setStage(0); setPlaying(true); };
  const current = stage === null ? null : STAGES[stage];

  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 lg:grid-cols-[minmax(0,1fr)_23rem]">
        <div ref={box} className="relative h-[21rem] bg-[radial-gradient(120%_90%_at_50%_35%,#242933,#121418_70%)] sm:h-[28rem] lg:h-[clamp(32rem,calc(100svh-16rem),46rem)]"
          onPointerDown={(e) => { if (e.pointerType !== "mouse") touch.current = e.clientX; }}
          onPointerMove={(e) => { if (touch.current !== null) drag.current = Math.max(-0.45, Math.min(0.45, (touch.current - e.clientX) / 260)); }}
          onPointerUp={() => { touch.current = null; }} onPointerCancel={() => { touch.current = null; }}
          role="img" aria-label={`3D model of a protected business. ${current ? `Showing: ${current.label}.` : "Showing all five areas."}`} style={{ touchAction: "pan-y" }}>
          <div className={cn("absolute inset-0 p-3 transition-opacity duration-700", ready && "pointer-events-none opacity-0")}><WorldDiagram active={stage} /></div>
          {view.gl && <div className="absolute inset-0"><Guard onFail={onFail}><Scene stage={stage} decision={decision} still={view.still} lite={view.lite} running={visible} drag={drag} getLabel={getLabel} onPick={go} onReady={onReady} /></Guard></div>}
          <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", !ready && "hidden")}>
            {STAGES.map((s, i) => (
              <span key={s.id} ref={(el) => { labels.current[i] = el; }} className={cn("absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded border border-white/15 bg-[#0d0f13]/90 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-white", stage !== null && stage !== i && "invisible")}>
                <b className="text-amber">0{i + 1}</b><span className={cn(stage === null && "max-md:hidden")}>{s.label}</span>
              </span>
            ))}
          </div>
          <p className="pointer-events-none absolute left-3 top-3 rounded border border-amber/60 bg-[#121418]/80 px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-amber">Simulated demonstration</p>
        </div>

        <div className="flex flex-col bg-[#15181d] p-5 sm:p-6" aria-live="polite">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">{current ? `Stage 0${stage! + 1} of 05` : "The whole system"}</p>
          <h3 ref={heading} tabIndex={-1} className="mt-3 text-2xl font-semibold outline-none">{current ? current.label : "One business, five steps"}</h3>
          <p className="mt-3 text-muted">{current ? current.text : "A business, something suspicious, AI agents that investigate, a person who decides and a record of it. Pick a step, or play the walkthrough."}</p>
          {current && <p className="mt-4 border-l-2 border-white/20 pl-3 text-sm">{current.see}</p>}

          {stage === 3 && (
            <div className="mt-5 rounded-md border border-amber bg-[#0d0f13] p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-amber">Security decision required</p>
              <p className="mt-2 text-sm text-muted">Suspicious activity detected.</p>
              <p className="mt-3 text-sm text-muted">Recommended action:</p>
              <p className="font-medium">Block 14 suspicious addresses and reset 2 compromised passwords.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => decide("approved")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded bg-amber font-semibold text-bg hover:brightness-110"><Check className="size-4" aria-hidden />Approve</button>
                <button type="button" onClick={() => decide("rejected")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded border border-white/30 font-semibold hover:border-white/60"><X className="size-4" aria-hidden />Reject</button>
              </div>
              <p className="mt-3 text-xs text-muted">{decision ? `You ${decision} this. Choosing again replaces the simulated answer.` : "Nothing happens until you choose."}</p>
            </div>
          )}

          {stage === 4 && (
            <ol className="mt-5 space-y-0 border-l border-white/20 text-sm">
              {[["Investigation completed", "Evidence gathered by the agents"], ["Recommendation generated", "Block 14 addresses, reset 2 passwords"],
                ["Human decision recorded", decision ? `${decision === "approved" ? "Approved" : "Rejected"} by the demo visitor` : "Still waiting for a person"],
                ["Outcome recorded", decision === "approved" ? "Addresses blocked, passwords reset (simulated)" : decision === "rejected" ? "No action taken. Case stays open" : "Nothing to record yet"]].map(([t, d], i) => (
                <li key={t} className="relative pb-4 pl-5 last:pb-0">
                  <span aria-hidden className={cn("absolute -left-[5px] top-1.5 size-2.5 rounded-full", i < 2 || decision ? "bg-amber" : "border border-white/40 bg-[#15181d]")} />
                  <span className="block font-medium">{t}</span><span className="text-muted">{d}</span>
                </li>
              ))}
            </ol>
          )}
          {stage === 4 && !decision && <button type="button" className={cn(control, "mt-4 self-start")} onClick={() => { focus.current = true; go(3); }}>Go to the decision</button>}

          {current && <p className="mt-auto pt-6 text-sm text-muted"><span className="text-fg">Next: </span>{current.next}</p>}
        </div>
      </div>

      <div role="group" aria-label="Stages" className="mt-3 flex snap-x gap-2 overflow-x-auto pb-1 sm:grid sm:grid-cols-5 sm:overflow-visible">
        {STAGES.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={stage === i} onClick={() => go(i)}
            className={cn("min-h-14 min-w-32 shrink-0 snap-start rounded border-t-2 bg-white/[0.04] px-3 py-2 text-left sm:min-w-0", stage === i ? "border-amber bg-white/10" : "border-white/15 text-muted hover:text-fg")}>
            <span className="block font-mono text-xs text-amber">0{i + 1}</span><span className="text-sm">{s.title}</span>
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" className={control} disabled={stage === null} onClick={() => go(stage ? stage - 1 : null)}><ChevronLeft className="size-4" aria-hidden />Previous</button>
        <button type="button" className={control} disabled={stage === 4} onClick={() => go(stage === null ? 0 : stage + 1)}>Next<ChevronRight className="size-4" aria-hidden /></button>
        <button type="button" className={cn(control, "border-amber/70")} onClick={() => (playing ? setPlaying(false) : stage === 4 ? restart() : setPlaying(true))}>
          {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}{playing ? "Pause" : "Play walkthrough"}
        </button>
        <button type="button" className={control} onClick={restart}><RotateCcw className="size-4" aria-hidden />Restart</button>
        <button type="button" className={control} onClick={() => go(null)}><MapIcon className="size-4" aria-hidden />Whole system</button>
        <p role="status" className="text-sm text-amber">{playing && waiting ? "Walkthrough paused: waiting for your decision." : ""}</p>
      </div>
    </div>
  );
}
