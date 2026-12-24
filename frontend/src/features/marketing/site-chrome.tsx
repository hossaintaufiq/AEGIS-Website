"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/button";
import { LOGIN_URL } from "@/config/app";

const LINKS = [
  { href: "/#platform", label: "Platform" },
  { href: "/#agents", label: "Agents" },
  { href: "/#guarantee", label: "Security Guarantee" },
  { href: "/#audit", label: "Audit Trail" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/docs", label: "Docs" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
        <Link href="/" aria-label="AEGIS home"><Logo /></Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <div className="hidden items-center lg:flex">
            {LINKS.map((l) => <Button key={l.href} asChild variant="ghost" className="px-2.5"><Link href={l.href}>{l.label}</Link></Button>)}
          </div>
          <Button asChild variant="primary" className="glow"><Link href={LOGIN_URL}>Try demo</Link></Button>
          <Button asChild variant="outline" className="hidden sm:inline-flex"><Link href="/#access">Request access</Link></Button>
          <details className="relative lg:hidden">
            <summary aria-label="Menu" className="grid size-11 cursor-pointer list-none place-items-center rounded-md border border-line-strong"><Menu className="size-5" aria-hidden /></summary>
            <ul onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className="absolute right-0 mt-2 w-56 rounded-xl border border-line-strong bg-surface p-2 shadow-2xl">
              {[...LINKS, { href: "/#access", label: "Request access" }, { href: LOGIN_URL, label: "Sign in" }].map((l) => (
                <li key={l.label}><Link href={l.href} className="flex min-h-11 items-center rounded-md px-3 hover:bg-raised">{l.label}</Link></li>
              ))}
            </ul>
          </details>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl space-y-3 px-4 py-10 text-sm text-muted sm:px-8">
        <p>AEGIS is in development. The demo runs on simulated data, and every person and organization in it is fictional.</p>
        <p className="flex flex-wrap gap-4">
          <Link className="text-accent hover:underline" href="/docs">Documentation</Link>
          <Link className="text-accent hover:underline" href={LOGIN_URL}>Sign in to the demo</Link>
        </p>
      </div>
    </footer>
  );
}
