import Link from "next/link";
import { Bot, Check, CirclePlay, ShieldHalf, UserRound, Users } from "lucide-react";
import { Button } from "@/components/button";
import { cn } from "@/lib/utils";
import { Sandbox } from "./sandbox";

function Shield({ className }: { className: string }) {
  return (
    <div aria-hidden className={cn("float pointer-events-none absolute top-24 hidden flex-col items-center xl:flex", className)}>
      <ShieldHalf className="size-28 text-accent drop-shadow-[0_0_24px_var(--accent)]" strokeWidth={1} />
      <div className="-mt-2 h-10 w-32 rounded-[50%] border border-accent/60 bg-accent-soft shadow-[0_0_40px_var(--accent)]" />
    </div>
  );
}

const card = "panel rounded-xl p-5";
const chip = "flex items-center gap-2 rounded-md border border-line-strong bg-raised px-3 py-2 text-xs";

export function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden border-b border-line">
      <div className="login-grid absolute inset-0" aria-hidden />
      <Shield className="left-[6%]" />
      <Shield className="right-[6%] [animation-delay:-3s]" />

      <div className="relative mx-auto max-w-6xl px-4 py-20 text-center sm:px-8">
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"><span className="lg:block">Autonomous AI Cyber Defense.</span> <span className="lg:block">Always Accountable.</span></h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">The multi-agent security platform built to monitor, investigate and defend around the clock, governed by human approval.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Sandbox label="Explore the demo" className="glow" />
          <Button asChild variant="outline" size="lg"><Link href="#walkthrough"><CirclePlay className="size-4" aria-hidden />Watch the walkthrough</Link></Button>
        </div>
        <p className="mt-4 text-sm text-muted">In development. The demo runs on simulated data.</p>

        <ul className="mt-14 grid gap-4 text-left md:grid-cols-6">
          <li className={cn(card, "md:col-span-2")}>
            <h2 className="font-semibold">Continuous Multi-Agent Monitoring</h2>
            <div aria-hidden className="relative mx-auto my-6 size-40">
              <div className="absolute inset-4 rounded-full border border-dashed border-line-strong" />
              <ShieldHalf className="absolute left-1/2 top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent bg-accent-soft p-2.5 text-accent" />
              {["left-1/2 top-0", "left-[93%] top-1/4", "left-[93%] top-3/4", "left-1/2 top-full", "left-[7%] top-3/4", "left-[7%] top-1/4"].map((p) => (
                <Bot key={p} className={cn("absolute size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-line-strong bg-raised p-1.5 text-accent", p)} />
              ))}
            </div>
          </li>
          <li className={cn(card, "md:col-span-2")}>
            <h2 className="font-semibold">Collaborative Investigation</h2>
            <ol className="mt-4 space-y-3">
              {["Sentinel raises an alarm", "Investigator builds the timeline", "Guardian proposes a response"].map((t, i) => (
                <li key={t} className={chip} style={{ marginLeft: `${i * 1.25}rem` }}><Bot className="size-4 shrink-0 text-accent" aria-hidden />{t}</li>
              ))}
            </ol>
          </li>
          <li className={cn(card, "md:col-span-2")}>
            <h2 className="font-semibold">Plain-Language Explainability</h2>
            <p className="mt-4 rounded-md border border-line-strong bg-raised p-3 text-xs"><strong className="text-accent">Threat brief:</strong> 60 failed logins, then a success from a new device.</p>
            <p className="ml-4 mt-3 rounded-md border border-line-strong bg-raised p-3 text-xs"><strong className="text-accent">Not yet known:</strong> whether the customer made that login.</p>
          </li>
          <li className={cn(card, "md:col-span-3")}>
            <h2 className="font-semibold">Human-in-the-Loop Approval</h2>
            <div className="mt-4 space-y-2">
              <p className={cn(chip, "border-accent bg-accent-soft")}><Check className="size-4 text-accent" aria-hidden />Approve remediation</p>
              <p className={chip}><Users className="size-4 text-accent" aria-hidden />Require a second approver</p>
              <p className={chip}><UserRound className="size-4 text-accent" aria-hidden />A person is responsible for every change</p>
            </div>
          </li>
          <li className={cn(card, "md:col-span-3")}>
            <h2 className="font-semibold">Audit Trail</h2>
            <ol className="mt-4 ml-1.5 space-y-3 border-l border-line-strong text-xs text-muted">
              {["Alarm raised by a fixed rule", "Evidence attached to the case", "Approval requested", "Decision and result recorded"].map((t) => (
                <li key={t} className="relative pl-4 before:absolute before:-left-[5px] before:top-1 before:size-2.5 before:rounded-full before:bg-accent">{t}</li>
              ))}
            </ol>
          </li>
        </ul>
      </div>
    </section>
  );
}
