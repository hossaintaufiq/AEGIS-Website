"use client";

import { useRef, useState } from "react";
import { Bot, Check, CircleDot, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/button";
import { AGENTS, type AgentKey } from "@/config/agents";
import { cn } from "@/lib/utils";

const LEFT: { key: AgentKey; did: string }[] = [
  { key: "sentinel", did: "Flagged unusual logins from WS-049" },
  { key: "pathfinder", did: "WS-049 can reach the file server" },
];
const RIGHT: { key: AgentKey; did: string }[] = [
  { key: "investigator", did: "Built the timeline from 4 events" },
  { key: "oracle", did: "Source address not yet known as hostile" },
];

function AgentNode({ agent, did }: { agent: AgentKey; did: string }) {
  return (
    <li className="panel rounded-lg p-3">
      <p className="flex items-center gap-2 font-semibold"><Bot className="size-4 text-accent" aria-hidden />{AGENTS[agent].name}</p>
      <p className="mt-1 text-xs text-muted">{did}</p>
    </li>
  );
}

/** A scripted incident the visitor decides. Nothing leaves the browser. */
export function Sandbox({ label, variant = "primary", className }: { label: string; variant?: "primary" | "outline"; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [decision, setDecision] = useState<"approved" | "denied" | null>(null);

  return (
    <>
      <Button variant={variant} size="lg" className={className} onClick={() => dialog.current?.showModal()}>
        {label}<CircleDot className="size-4" aria-hidden />
      </Button>
      <dialog ref={dialog} aria-label="Demo sandbox" className="m-auto max-h-[92svh] w-[min(64rem,94vw)] overflow-y-auto rounded-2xl border border-line-strong bg-bg p-0 text-left text-fg shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm">
        <p className="border-b border-line bg-surface px-5 py-2 text-center text-xs uppercase tracking-widest text-muted">Demo mode: simulated security incident</p>
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
          <h2 className="font-semibold">Active investigation: Threat #4092, suspicious lateral movement</h2>
          <Button variant="ghost" size="icon" className="size-11 shrink-0" onClick={() => dialog.current?.close()} aria-label="Close sandbox"><X className="size-4" aria-hidden /></Button>
        </div>

        <div className="sandbox-grid grid gap-4 p-5 md:grid-cols-[1fr_1.6fr_1fr] md:items-center">
          <ul className="space-y-4">{LEFT.map((a) => <AgentNode key={a.key} agent={a.key} did={a.did} />)}</ul>
          <div className="order-first space-y-3 md:order-none">
            <div className="panel rounded-xl p-4">
              <p className="font-mono text-xs uppercase text-accent">{AGENTS.guardian.name} proposes</p>
              <p className="mt-1">Isolate workstation WS-049 and revoke its session token.</p>
              <p className="mt-3 font-mono text-xs uppercase text-accent">Reason</p>
              <p className="mt-1 text-sm text-muted">Possible credential harvesting. The same token was used on two machines. It is not yet known who used it.</p>
            </div>
            <div aria-live="polite" className={cn("rounded-xl border p-4 text-center", decision === "approved" ? "border-ok bg-ok-soft" : decision === "denied" ? "border-line-strong bg-raised" : "border-warn bg-warn-soft")}>
              {decision === null ? (
                <>
                  <p className="font-semibold uppercase tracking-wide text-warn">Waiting for human approval</p>
                  <p className="text-xs text-muted">Required before anything runs</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    <Button variant="primary" size="lg" onClick={() => setDecision("approved")}><Check className="size-4" aria-hidden />Approve action</Button>
                    <Button variant="danger" size="lg" onClick={() => setDecision("denied")}>Deny and investigate</Button>
                  </div>
                </>
              ) : (
                <>
                  <p className="font-semibold">{decision === "approved" ? "Approved. WS-049 is isolated." : "Denied. Nothing changed."}</p>
                  <p className="mt-1 text-sm text-muted">{decision === "approved" ? "The result is checked and written to the audit log." : "The case stays open for more evidence, and your decision is logged."}</p>
                  <Button variant="ghost" size="sm" className="mt-2" onClick={() => setDecision(null)}><RotateCcw className="size-3.5" aria-hidden />Start again</Button>
                </>
              )}
            </div>
          </div>
          <ul className="space-y-4">{RIGHT.map((a) => <AgentNode key={a.key} agent={a.key} did={a.did} />)}</ul>
        </div>

        <p className="border-t border-line bg-ok-soft px-5 py-3 text-center text-sm">Agents investigate on their own. Nothing executes without approval. Every decision is logged.</p>
      </dialog>
    </>
  );
}
