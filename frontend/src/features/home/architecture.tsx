"use client";

import { useEffect, useRef, useState } from "react";
import { IntelligenceCore } from "@/components/core/intelligence-core";
import { STAGES } from "@/components/core/stages";
import { cn } from "@/lib/utils";

/** The core separates into its five layers; scrolling or choosing a stage highlights one. */
export function Architecture() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [inside, setInside] = useState(false);

  useEffect(() => {
    const steps = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }), { rootMargin: "-55% 0px -40% 0px" });
    list.current!.querySelectorAll("li").forEach((li) => steps.observe(li));
    const whole = new IntersectionObserver(([e]) => setInside(e.isIntersecting), { rootMargin: "-30% 0px -30% 0px" });
    whole.observe(list.current!);
    return () => { steps.disconnect(); whole.disconnect(); };
  }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
      <div className="sticky top-16 z-10 self-start bg-bg py-2 lg:top-24 lg:bg-transparent">
        <IntelligenceCore active={active} spread={inside ? 1 : 0.35} className="mx-auto max-w-[13rem] sm:max-w-sm lg:max-w-xl" />
        <p className="text-center font-mono text-xs uppercase tracking-widest text-muted" aria-live="polite">Layer {active + 1} of 5: {STAGES[active].name}</p>
      </div>
      <ol ref={list}>
        {STAGES.map((s, i) => (
          <li key={s.name} data-i={i} className="flex min-h-[38vh] items-center">
            <button type="button" aria-pressed={active === i} onClick={() => setActive(i)}
              className={cn("w-full rounded-xl border p-6 text-left transition-colors", active === i ? "border-accent/60 bg-surface" : "border-transparent hover:border-line")}>
              <span className="flex items-center justify-between gap-3">
                <span className="text-2xl font-semibold">{s.name}</span>
                <span className={cn("rounded-full border px-2.5 py-0.5 font-mono text-xs", s.by === "You" ? "border-accent text-accent" : "text-muted")}>{s.by === "You" ? "Your decision" : "AI"}</span>
              </span>
              <span className="mt-3 block text-muted">{s.text}</span>
              <span className="mt-4 block border-t pt-3 text-sm"><span className="text-muted">Produces: </span>{s.output}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
