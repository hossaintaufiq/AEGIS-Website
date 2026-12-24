"use client";

import { LOGIN_URL } from "@/config/app";
import { useEffect, useRef, useState } from "react";
import { Check, Pause, Play } from "lucide-react";
import { ActivityChart } from "@/components/activity-chart";
import { LinkButton } from "@/components/button";
import { cn } from "@/lib/utils";

// Illustrative data for the preview.
const LIMIT = 10;
const BARS = [2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 2, 3, 4, 3, 4, 10, 18, 27, 31, 40, 49, 53, 56, 53, 55, 57, 54, 56, 58, 55, 57];
const SUMMARY = "Someone is testing stolen passwords against your customers' accounts. Two of them worked.";
const ACTION = "Block 14 addresses and reset 2 passwords";
const AGENTS = ["Watching", "Investigating", "Explaining", "Recording"];
const TRAIL = [["3:12:04", "Alarm raised"], ["3:12:41", "Evidence linked"], ["3:13:02", "Brief written"], ["3:14:10", "Approved by A. Rahman"], ["3:14:12", "Action checked"]];

/** A short, looping product story. It only plays while on screen and can be paused. */
export function Preview() {
  const box = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(4);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStep((n) => (n + 1) % 5), 2400);
    return () => clearInterval(t);
  }, [seen, paused]);

  const panel = "rounded-lg border bg-bg p-4";
  return (
    <div ref={box}>
      <figure className="plate overflow-hidden shadow-2xl shadow-black/60">
        <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 text-sm">
          <span>Sample Store · Login attack</span>
          <span className="flex items-center gap-3"><span className="rounded-full border px-2.5 py-0.5 font-mono text-xs text-muted">Simulated</span>
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play product story" : "Pause product story"} className="grid size-9 place-items-center rounded-md border">{paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}</button>
          </span>
        </figcaption>
        <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1fr_1.6fr_1fr]">
          <div className={panel}>
            <p className="font-mono text-xs uppercase text-muted">Agents</p>
            <ul className="mt-3 space-y-3 text-sm">
              {AGENTS.map((a, i) => {
                const done = step > (i === 3 ? 3 : i);
                const now = !done && step === (i === 3 ? 4 : i);
                return <li key={a} className="flex items-center justify-between gap-2"><span>{a} agent</span><span className={cn("text-xs", now ? "text-accent" : "text-muted")}>{done || (i === 3 && step === 4) ? "Done" : now ? "Working" : "Idle"}</span></li>;
              })}
            </ul>
          </div>
          <div className="space-y-4">
            <div className={panel}>
              <p className="mb-3 text-sm">Failed logins per minute</p>
              <ActivityChart values={BARS} limit={LIMIT} label="Failed logins rising far above normal" className="h-28" />
            </div>
            <div className={cn(panel, "min-h-28 transition-opacity duration-500", step < 1 && "opacity-40")}>
              <p className="font-mono text-xs uppercase text-muted">Investigation summary</p>
              <p className="mt-2">{SUMMARY}</p>
            </div>
            <div className={cn("rounded-lg border p-4 transition-colors duration-500", step === 3 ? "border-accent bg-accent/10" : "bg-bg")}>
              <p className={cn("font-mono text-xs uppercase", step === 3 ? "text-accent" : "text-muted")}>{step > 3 ? "Human decision recorded" : step === 3 ? "Waiting for a human" : "Approval"}</p>
              <p className="mt-2 flex items-center gap-2">{step > 3 && <Check className="size-4 text-accent" aria-hidden />}{ACTION}</p>
            </div>
          </div>
          <div className={panel}>
            <p className="font-mono text-xs uppercase text-muted">Accountability trail</p>
            <ol className="mt-3 space-y-3 border-l pl-4 text-sm">
              {TRAIL.map(([time, what], i) => (
                <li key={time} className={cn("transition-opacity duration-500", i > step && "opacity-0")}><span className="tabular block font-mono text-xs text-muted">{time}</span>{what}</li>
              ))}
            </ol>
          </div>
        </div>
      </figure>
      <div className="mt-8 flex flex-wrap items-center gap-4"><LinkButton href={LOGIN_URL} arrow>Launch Demo</LinkButton><p className="text-sm text-muted">Fictional data. Nothing touches a real system.</p></div>
    </div>
  );
}
