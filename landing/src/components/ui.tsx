import type { ReactNode } from "react";
import { links } from "@/config/site";
import { Reveal } from "./Reveal";

export function DemoButton({ label, size = "md" }: { label: string; size?: "sm" | "md" | "lg" }) {
  const pad = { sm: "min-h-10 px-4 text-sm", md: "min-h-12 px-6", lg: "min-h-14 px-10 text-lg" }[size];
  return (
    <a href={links.demo} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center justify-center gap-2 rounded-lg bg-accent font-semibold text-bg shadow-[0_0_28px_-8px_var(--accent)] transition-shadow hover:shadow-[0_0_36px_-4px_var(--accent)] ${pad}`}>
      {label}
      <span aria-hidden="true">→</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="aurora">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal className="text-center">
          {eyebrow && <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{eyebrow}</p>}
          <h2 id={`${id}-title`} className="mx-auto max-w-2xl text-balance text-2xl font-semibold sm:text-[2.1rem] sm:leading-tight">{title}</h2>
          {intro && <p className="mx-auto mt-3 max-w-xl text-pretty leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
