"use client";

import { useEffect, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/button";
import { IntelligenceCore } from "@/components/core/intelligence-core";
import { cn } from "@/lib/utils";
import { Exploded } from "./exploded";

const STAGES = [
  { name: "Watch", text: "AEGIS notices unusual activity.", detail: "Many failed sign-ins arrive for one account, followed by a success from a device not seen before." },
  { name: "Investigate", text: "Agents examine the available context.", detail: "Related events are gathered: where the attempts came from, what the account did next and what else could explain it." },
  { name: "Explain", text: "AEGIS summarizes what happened and recommends a response.", detail: "A short brief states the finding, what is still unknown and a recommendation: end the account's sessions." },
  { name: "Approve", text: "A named person accepts or rejects the recommendation.", detail: "Nothing consequential happens until this decision is made." },
  { name: "Record", text: "The decision and its outcome appear in the accountability trail.", detail: "Who decided, what they decided and what followed." },
];
const APPROVER = "Sam Rivera (fictional)";
type Decision = "approved" | "rejected" | null;

export function Story() {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLHeadingElement>(null);
  const [active, setActive] = useState(0);
  const [decision, setDecision] = useState<Decision>(null);
  const [open, setOpen] = useState(false);
  const follow = useRef(false);

  // The core comes apart when the story arrives on screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setOpen(true); }, { threshold: 0.15 });
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);
  // After a decision, or a reset, focus follows to the panel that changed.
  useEffect(() => { if (follow.current) { follow.current = false; panel.current?.focus(); } }, [active, decision]);

  const decide = (d: Decision) => { setDecision(d); setActive(d ? 4 : 3); follow.current = true; };
  const approving = active === 3;
  const tone = active === 4 && decision === "rejected" ? "#c9ced8" : "#ff8a00";
  const stage = STAGES[active];

  return (
    <section ref={section} id="workflow" aria-labelledby="workflow-title" className="scroll-mt-16 border-y bg-bg-2 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="workflow-title" className="max-w-2xl text-3xl font-semibold sm:text-5xl">Five layers, one of them yours</h2>
          <span className="rounded-full border border-amber/60 px-3 py-1 font-mono text-xs uppercase tracking-widest text-amber">Illustrative simulation</span>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <IntelligenceCore active={active} spread={open ? 1 : 0.15} accent={3} dim={approving} tone={tone} fallback={<Exploded active={active} dim={approving} tone={tone} />} className="mx-auto max-w-[19rem] sm:max-w-md lg:max-w-xl" />
          </div>

          <div>
            <div role="group" aria-label="Workflow stages" className="grid grid-cols-5 gap-1 lg:grid-cols-1 lg:gap-0 lg:border-t">
              {STAGES.map((s, i) => (
                <button key={s.name} type="button" aria-pressed={active === i} onClick={() => setActive(i)}
                  className={cn("flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg border px-0.5 text-[0.6875rem] sm:text-sm lg:flex-row lg:justify-start lg:gap-4 lg:rounded-none lg:border-0 lg:border-b lg:px-3 lg:text-lg",
                    active === i ? "border-amber bg-surface text-fg" : "text-muted hover:text-fg")}>
                  <span className={cn("font-mono text-xs", (active === i || i === 3) && "text-amber")}>{i + 1}</span>{s.name}
                </button>
              ))}
            </div>

            <div className={cn("plate mt-6 min-h-72 p-6", approving && "!border-amber")}>
              <h3 ref={panel} tabIndex={-1} className="text-xl font-semibold outline-none sm:text-2xl">{stage.text}</h3>
              <p className="mt-3 text-muted">{stage.detail}</p>

              {approving && (
                <div className="mt-6 rounded-lg border border-amber bg-bg p-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber">{decision ? `Decision: ${decision}` : "Awaiting human decision"}</p>
                  <p className="mt-2 font-medium">End all sessions for the affected account</p>
                  <p className="mt-1 text-sm text-muted">The customer signs in again. Nothing is deleted. Approver: {APPROVER}.</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <Button size="lg" onClick={() => decide("approved")}><Check className="size-4" aria-hidden />Approve</Button>
                    <Button size="lg" variant="secondary" onClick={() => decide("rejected")}><X className="size-4" aria-hidden />Reject</Button>
                  </div>
                </div>
              )}

              {active === 4 && (decision ? (
                <>
                  <dl className="mt-5 divide-y border-y text-sm">
                    {[["Decision", decision === "approved" ? "Approved" : "Rejected"], ["Decided by", APPROVER], ["Outcome", decision === "approved" ? "Sessions ended in the simulation, result checked" : "Nothing changed, case stays open"]].map(([k, v]) => (
                      <div key={k} className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr]"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                  <Button variant="ghost" className="mt-3" onClick={() => decide(null)}><RotateCcw className="size-4" aria-hidden />Change the decision</Button>
                </>
              ) : (
                <div className="mt-5">
                  <p className="text-sm">No decision yet, so there is nothing to record.</p>
                  <Button variant="secondary" className="mt-3" onClick={() => { setActive(3); follow.current = true; }}>Go to approval</Button>
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted">Fictional example. Nothing happens on a real system.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
