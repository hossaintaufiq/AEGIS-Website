"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { IndustryScene } from "./iso";
import { SEGMENTS } from "./segments";

/** Three business environments. Links such as /solutions#financial select the matching one. */
export function Industries() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const i = SEGMENTS.findIndex((s) => `#${s.id}` === window.location.hash);
      if (i < 0) return;
      setAt(i);
      tabs.current[i]?.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", fromHash); };
  }, []);

  const key = (e: React.KeyboardEvent) => {
    const n = SEGMENTS.length;
    const to = { ArrowRight: (at + 1) % n, ArrowLeft: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="mt-12">
      <div role="tablist" aria-label="Industries" onKeyDown={key} className="grid gap-3 sm:grid-cols-3">
        {SEGMENTS.map((s, i) => (
          <button key={s.id} id={s.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" aria-selected={at === i} aria-controls={`${s.id}-panel`} tabIndex={at === i ? 0 : -1} onClick={() => setAt(i)}
            className={cn("scroll-mt-24 rounded-lg border p-3 text-left transition-colors", at === i ? "border-amber bg-white/[0.07]" : "border-white/10 hover:border-white/30")}>
            <span className={cn("hidden transition-opacity sm:block", at !== i && "opacity-50")}><IndustryScene id={s.id} /></span>
            <span className="block px-1 font-medium">{s.name}</span>
          </button>
        ))}
      </div>
      {SEGMENTS.map((s, i) => (
        <div key={s.id} id={`${s.id}-panel`} role="tabpanel" aria-labelledby={s.id} hidden={at !== i} tabIndex={0} className="fade mt-3 rounded-lg border border-white/10 bg-[#15181d] p-5 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.3fr]">
            <IndustryScene id={s.id} />
            <dl className="divide-y divide-white/10">
              {[["What needs protection", s.protect], ["Example suspicious activity", s.activity], ["How AEGIS assists", s.assist], ["Where human approval fits", s.approval]].map(([t, d], n) => (
                <div key={t} className="grid gap-1 py-4 md:grid-cols-[14rem_1fr]">
                  <dt className={cn("text-sm", n === 3 ? "text-amber" : "text-muted")}>{t}</dt><dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-4 text-sm text-muted">An illustrative scenario, not a customer story.</p>
        </div>
      ))}
    </div>
  );
}
