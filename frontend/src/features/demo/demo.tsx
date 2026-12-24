"use client";

import Link from "next/link";
import { useState } from "react";
import { Bars } from "@/components/bars";
import { Button } from "@/components/button";
import { Dial } from "@/components/dial";
import { Logo } from "@/components/logo";
import { LOGIN_URL } from "@/config/app";
import { cn } from "@/lib/utils";
import { SCENARIOS, type Scenario } from "./scenarios";

const STEPS = ["Watch", "Investigate", "Explain", "Approve", "Record"];
const NEXT = ["See what the agents found", "Read the explanation", "Decide what to do"];

export function Demo() {
  const [scenario, setScenario] = useState<Scenario>(SCENARIOS[0]);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [decision, setDecision] = useState<"approved" | "rejected" | null>(null);
  const [error, setError] = useState(false);

  const restart = (s: Scenario = scenario) => { setScenario(s); setStep(0); setDecision(null); setError(false); };
  const decide = (d: "approved" | "rejected") => {
    if (!name.trim()) return setError(true);
    setDecision(d);
    setStep(4);
  };

  const trail = [
    ["3:12:04", scenario.watch.log],
    ["3:12:41", "Investigating agent linked 3 pieces of evidence"],
    ["3:13:02", "Explaining agent wrote the summary"],
    ["3:13:05", `Held for approval: ${scenario.approve.action}`],
    ...(decision === "approved" ? [["3:14:10", `${name.trim()} approved`], ["3:14:12", "Action run and checked"]] : decision === "rejected" ? [["3:14:10", `${name.trim()} rejected. Nothing changed`]] : []),
  ].slice(0, step === 4 ? undefined : step + 1);

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-4 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <Link href="/" aria-label="AEGIS home" className="flex min-h-11 items-center"><Logo /></Link>
          <p className="text-sm text-muted">Demo with simulated data</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div role="group" aria-label="Attack" className="flex rounded bg-ink/10 p-1">
            {SCENARIOS.map((s) => (
              <button key={s.key} type="button" aria-pressed={s.key === scenario.key} onClick={() => restart(s)}
                className={cn("min-h-11 rounded-sm px-4 text-sm font-semibold", s.key === scenario.key ? "bg-surface shadow-sm" : "text-muted")}>{s.tab}</button>
            ))}
          </div>
          <Button asChild variant="outline"><Link href="/contact">Book a call</Link></Button>
        </div>
      </header>

      <div className="mt-6 grid flex-1 gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <main id="main" className="notch flex flex-col bg-surface">
          <ol className="grid grid-cols-5 gap-2 px-4 pt-6 sm:px-10">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i === step ? "step" : undefined} className={cn("border-t-4 pt-2 text-xs sm:text-sm", i <= step ? "border-ink" : "border-line", i === step ? "font-bold" : "text-muted")}>{s}</li>
            ))}
          </ol>

          <div className="flex-1 px-4 py-8 sm:px-10" aria-live="polite">
            {step === 0 && (
              <>
                <h1 className="display text-3xl sm:text-4xl">{scenario.watch.title}</h1>
                <p className="mt-4 max-w-2xl text-lg text-muted">{scenario.watch.text}</p>
                <div className="mt-10 flex flex-wrap justify-between gap-2 text-sm"><p className="font-semibold">{scenario.chart.title}</p><p className="text-muted">{scenario.chart.normal}</p></div>
                <Bars values={scenario.chart.values} limit={scenario.chart.limit} label={`${scenario.chart.title}: low until just before 3:12 am, then far above normal`} className="mt-3 h-56" />
                <div className="mt-2 flex justify-between text-sm text-muted"><span>3:00 am</span><span>3:12 am</span></div>
              </>
            )}
            {step === 1 && (
              <>
                <h1 className="display text-3xl sm:text-4xl">{scenario.investigate.title}</h1>
                <p className="mt-4 max-w-2xl text-lg text-muted">{scenario.investigate.text}</p>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {scenario.investigate.evidence.map((e) => <li key={e.id} className="flex gap-4 py-4"><span className="font-mono text-sm text-muted">{e.id}</span><span>{e.fact}</span></li>)}
                </ul>
              </>
            )}
            {step === 2 && (
              <>
                <h1 className="display text-3xl sm:text-4xl">{scenario.explain.title}</h1>
                <p className="mt-6 max-w-2xl text-2xl">{scenario.explain.summary}</p>
                <div className="mt-8 max-w-2xl rounded border border-line bg-bg p-5"><p className="font-semibold">What AEGIS does not know</p><p className="mt-1 text-muted">{scenario.explain.unknown}</p></div>
              </>
            )}
            {step === 3 && (
              <>
                <h1 className="display text-3xl sm:text-4xl">Your decision</h1>
                <div className="notch mt-6 max-w-xl border border-line">
                  <p className="notch bg-amber px-5 py-3 font-semibold">Held for your approval</p>
                  <div className="p-5">
                    <p className="text-lg font-semibold">{scenario.approve.action}</p>
                    <p className="mt-2 text-muted">{scenario.approve.impact}</p>
                    <p className="mt-1 text-muted">{scenario.approve.undo}</p>
                    <label htmlFor="signer" className="mt-5 block text-sm font-semibold">Your name</label>
                    <input id="signer" value={name} onChange={(e) => { setName(e.target.value); setError(false); }} placeholder="Type it to sign" autoComplete="off" maxLength={60}
                      aria-invalid={error} aria-describedby={error ? "signer-error" : "signer-note"} className="mt-1 min-h-12 w-full rounded border border-ink/40 px-3 placeholder:text-muted" />
                    {error ? <p id="signer-error" role="alert" className="mt-1 text-sm font-semibold">Type your name before you decide.</p> : <p id="signer-note" className="mt-1 text-sm text-muted">Stays in your browser. Nothing is sent.</p>}
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button variant="amber" size="lg" onClick={() => decide("approved")}>Approve</Button>
                      <Button variant="outline" size="lg" onClick={() => decide("rejected")}>Reject</Button>
                    </div>
                  </div>
                </div>
              </>
            )}
            {step === 4 && (
              <>
                <h1 className="display text-3xl sm:text-4xl">{decision === "approved" ? "Stopped, with your name on it" : "Rejected. Nothing changed"}</h1>
                <p className="mt-4 max-w-2xl text-lg text-muted">{decision === "approved" ? scenario.result : "The attack is still running. The case stays open, and your decision is on the record."}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button size="lg" onClick={() => restart(SCENARIOS.find((s) => s.key !== scenario.key))}>Try the other attack</Button>
                  <Button asChild variant="outline" size="lg"><a href={LOGIN_URL}>Open the full product demo</a></Button>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-4 sm:px-10">
            <p className="text-sm text-muted">Takes about two minutes</p>
            <div className="flex gap-3">
              {step > 0 && <Button variant="ghost" onClick={() => restart()}>Start again</Button>}
              {step < 3 && <Button size="lg" onClick={() => setStep(step + 1)}>{NEXT[step]}</Button>}
            </div>
          </div>
        </main>

        <aside className="flex flex-col">
          <div className="hidden border border-line p-6 lg:block"><Dial approved={decision === "approved"} /></div>
          <div className="on-dark flex flex-1 flex-col rounded bg-ink p-5 text-white">
            <h2 className="text-lg font-semibold">Audit trail</h2>
            <ol className="mt-3 flex-1 space-y-3 border-t border-white/20 pt-3 text-sm">
              {trail.map(([time, what]) => <li key={time} className="grid grid-cols-[4.5rem_1fr] gap-2"><span className="tabular text-white/70">{time}</span><span className="break-words">{what}</span></li>)}
            </ol>
            <p className="mt-6 text-xs text-white/70">In the product, entries can be added, never edited or removed.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
