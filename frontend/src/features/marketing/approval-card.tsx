"use client";

import { useState } from "react";
import { Button } from "@/components/button";
import { Dial } from "@/components/dial";

/** The hero: a held action the visitor signs, with the dial that seats when they do. */
export function HeroApproval({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState("");
  const [signed, setSigned] = useState("");
  const [error, setError] = useState(false);

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
      <div>
        {children}
        <form
          className="notch mt-8 max-w-md bg-surface shadow-xl"
          onSubmit={(e) => { e.preventDefault(); const n = name.trim(); if (n) setSigned(n); else setError(true); }}
        >
          <p className="notch flex items-center justify-between bg-amber px-4 py-3 font-semibold">{signed ? "Approved" : "Held for your approval"}<span className="size-3 rounded-full bg-surface" aria-hidden /></p>
          <div className="p-4" aria-live="polite">
            {signed ? (
              <>
                <p><strong>{signed}</strong> approved blocking 14 addresses. In the product this goes into the audit trail.</p>
                <Button type="button" variant="outline" className="mt-3" onClick={() => { setSigned(""); setName(""); }}>Undo and start again</Button>
              </>
            ) : (
              <>
                <p className="text-sm">AEGIS wants to block 14 addresses trying stolen passwords on your login page.</p>
                <label htmlFor="hero-name" className="mt-4 block text-sm font-semibold">Your name</label>
                <div className="mt-1 flex gap-2">
                  <input id="hero-name" value={name} onChange={(e) => { setName(e.target.value); setError(false); }} placeholder="Type it to sign" autoComplete="off" maxLength={60}
                    aria-invalid={error} className="min-h-11 min-w-0 flex-1 rounded border border-ink/40 px-3 placeholder:text-muted" />
                  <Button type="submit" variant="amber">Approve</Button>
                </div>
                <p className="mt-2 text-xs text-muted">{error ? <strong role="alert">Type your name to sign.</strong> : "An example. Your name stays in your browser."}</p>
              </>
            )}
          </div>
        </form>
      </div>
      <Dial approved={!!signed} className="mx-auto max-w-md" />
    </div>
  );
}
