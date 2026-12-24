"use client";
import { useState } from "react";
import { hero, nav } from "@/config/site";
import { DemoButton } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#main" className="font-pixel text-sm text-fg" aria-label="AEGIS, back to top">
          AEGIS<span className="text-accent">_</span>
        </a>
        <nav aria-label="Main" className="hidden gap-7 text-sm text-muted md:flex">
          {nav.map((n) => <a key={n.href} href={n.href} className="hover:text-accent">{n.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <DemoButton label={hero.primary} size="sm" />
          <button type="button" className="min-h-10 rounded-lg border border-line px-3 font-mono text-xs md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main, mobile" className="border-t border-line px-5 py-2 md:hidden">
          {nav.map((n) => <a key={n.href} href={n.href} className="block py-3 text-muted" onClick={() => setOpen(false)}>{n.label}</a>)}
        </nav>
      )}
    </header>
  );
}
