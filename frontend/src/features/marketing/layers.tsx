"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export const LAYERS = [
  { name: "Watch", text: "Fixed rules and agents look at every login and request, day and night." },
  { name: "Investigate", text: "Agents gather the events, build a timeline and keep the evidence." },
  { name: "Explain", text: "You get a short summary in plain words, including what is not yet known." },
  { name: "Approve", text: "A named person says yes or no. Without that, nothing consequential happens." },
  { name: "Record", text: "Every step, decision and result goes into a log that cannot be edited." },
];

/** Five stacked plates, one per layer. Choosing a layer lifts its plate. */
export function Layers() {
  const [active, setActive] = useState(3);
  return (
    <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-8 lg:grid-cols-2">
      <svg viewBox="0 0 320 340" className="mx-auto w-full max-w-sm" aria-hidden>
        {[4, 3, 2, 1, 0].map((i) => (
          <g key={i} className="transition-transform duration-500" style={{ transform: `translate(${i === active ? 40 : 0}px, ${i * 48}px)` }}>
            <path d="M20 70 140 10 260 70 140 130Z" transform="translate(0 9)" fill={i === active ? "#b37c00" : "#101114"} stroke={i === active ? "#b37c00" : "#101114"} strokeWidth="14" strokeLinejoin="round" />
            <path d="M20 70 140 10 260 70 140 130Z" fill={i === active ? "var(--amber)" : "var(--ink-soft)"} stroke={i === active ? "var(--amber)" : "var(--ink-soft)"} strokeWidth="14" strokeLinejoin="round" />
            {i === 0 && <g fill="none" stroke="#fff" strokeWidth="4"><path d="M105 70q35-26 70 0q-35 26-70 0Z" /><circle cx="140" cy="70" r="7" /></g>}
          </g>
        ))}
      </svg>
      <div>
        <h2 className="display text-4xl sm:text-5xl">Four layers are AI. One is always you.</h2>
        <ul className="mt-8 border-t border-line">
          {LAYERS.map((l, i) => (
            <li key={l.name} className="border-b border-line">
              <button type="button" aria-expanded={i === active} onClick={() => setActive(i)} className="flex min-h-14 w-full items-center justify-between text-left text-lg font-semibold">
                {l.name}<span aria-hidden className={cn("size-3 rounded-sm", i === active ? "bg-amber" : "bg-line")} />
              </button>
              {i === active && <p className="pb-5 text-muted">{l.text}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
