"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { SEGMENTS } from "./segments";

/** Tabs for the customer segments. Links such as /solutions#financial open the matching one. */
export function SegmentTabs() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const fromHash = () => {
      const i = SEGMENTS.findIndex((s) => `#${s.id}` === window.location.hash);
      if (i < 0) return;
      setAt(i);
      tabs.current[i]?.scrollIntoView({ block: "center" });
    };
    const frame = requestAnimationFrame(fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", fromHash); };
  }, []);

  const key = (e: React.KeyboardEvent) => {
    const n = SEGMENTS.length;
    const to = { ArrowRight: (at + 1) % n, ArrowDown: (at + 1) % n, ArrowLeft: (at + n - 1) % n, ArrowUp: (at + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    setAt(to);
    tabs.current[to]?.focus();
  };

  return (
    <div className="mt-14 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-14">
      <div role="tablist" aria-label="Customer segments" onKeyDown={key} className="grid content-start gap-2 sm:grid-cols-3 lg:grid-cols-1">
        {SEGMENTS.map((s, i) => (
          <button key={s.id} id={s.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" aria-selected={at === i} aria-controls={`${s.id}-panel`} tabIndex={at === i ? 0 : -1} onClick={() => setAt(i)}
            className={cn("min-h-14 scroll-mt-24 border-l-2 px-4 text-left", at === i ? "border-amber bg-surface text-fg" : "border-line text-muted hover:text-fg")}>{s.name}</button>
        ))}
      </div>
      {SEGMENTS.map((s, i) => (
        <div key={s.id} id={`${s.id}-panel`} role="tabpanel" aria-labelledby={s.id} hidden={at !== i} tabIndex={0} className="fade">
          <p className="max-w-2xl text-2xl leading-snug">{s.need}</p>
          <ol className="mt-8 border-t">
            {s.scenario.map((line, n) => (
              <li key={line} className="grid gap-2 border-b py-5 sm:grid-cols-[9rem_1fr]">
                <span className={cn("font-mono text-xs uppercase tracking-widest", n === 2 ? "text-amber" : "text-muted")}>{["The moment", "What AEGIS does", "Who decides"][n]}</span>
                <span className="text-muted">{line}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm text-muted">An intended use case, not a customer story or a measured result.</p>
        </div>
      ))}
    </div>
  );
}
