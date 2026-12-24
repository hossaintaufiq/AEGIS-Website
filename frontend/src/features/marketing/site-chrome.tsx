"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/button";
import { Logo } from "@/components/logo";
import { COMPANY, CONTACT_EMAIL, LOGIN_URL } from "@/config/app";

const LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/security", label: "Security" },
  { href: "/investors", label: "For investors" },
  { href: "/docs", label: "Docs" },
];

export function SiteHeader() {
  return (
    <header className="bg-bg">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/" aria-label="AEGIS home" className="flex min-h-11 items-center"><Logo /></Link>
        <nav aria-label="Main" className="flex items-center gap-2">
          <div className="hidden items-center md:flex">
            {LINKS.map((l) => <Button key={l.href} asChild variant="ghost" className="px-3 font-medium"><Link href={l.href}>{l.label}</Link></Button>)}
          </div>
          <Button asChild><Link href="/demo">Try the demo</Link></Button>
          <details className="relative md:hidden">
            <summary aria-label="Menu" className="grid size-11 cursor-pointer list-none place-items-center rounded border border-ink"><Menu className="size-5" aria-hidden /></summary>
            <ul onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className="absolute right-0 z-30 mt-2 w-56 rounded bg-surface p-2 shadow-2xl">
              {LINKS.map((l) => <li key={l.href}><Link href={l.href} className="flex min-h-11 items-center rounded px-3 hover:bg-bg">{l.label}</Link></li>)}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-amber">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-20 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="display max-w-2xl text-4xl sm:text-6xl">Put your name on your defense.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/demo">Try the demo</Link></Button>
            <Button asChild variant="outline" size="lg"><Link href="/contact">Book a call</Link></Button>
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-3 border-t border-ink/40 pt-5 text-sm">
          <p>AEGIS{COMPANY && ` by ${COMPANY}`}. In development. Demo data is simulated and fictional.</p>
          <p className="flex flex-wrap gap-4">
            <Link className="underline" href="/docs">Documentation</Link>
            <a className="underline" href={LOGIN_URL}>Sign in</a>
            {CONTACT_EMAIL && <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>}
          </p>
        </div>
      </div>
    </footer>
  );
}
