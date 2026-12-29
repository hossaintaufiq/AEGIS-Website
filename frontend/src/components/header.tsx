"use client";

import { LOGIN_URL } from "@/config/app";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { button, LinkButton } from "./button";
import { Logo } from "./logo";

type Item = { label: string; href?: string; children?: { label: string; href: string; hint: string }[] };

const NAV: Item[] = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", children: [{ label: "Documentation", href: "/docs", hint: "Guides to the product and demo" }, { label: "How It Works", href: "/how-it-works", hint: "One case, five stages" }] },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", children: [{ label: "Companies", href: "/companies", hint: "Who has agreed to use AEGIS" }, { label: "Investors", href: "/investors", hint: "Vision and scope" }, { label: "Contact", href: "/contact", hint: "Product, enterprise and investor enquiries" }] },
];

const row = "flex min-h-12 w-full items-center border-b text-base";

/** Phone menu: the same items as the desktop bar, with each group opening in place. */
function MobileNav({ path, onNavigate }: { path: string; onNavigate: () => void }) {
  // The group holding the current page starts open.
  const [open, setOpen] = useState<string | null>(() => NAV.find((i) => i.children?.some((c) => c.href === path))?.label ?? null);
  return (
    <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t bg-bg px-5 py-3 lg:hidden">
      {NAV.map((item) => item.children ? (
        <div key={item.label}>
          <button type="button" aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className={cn(row, "justify-between")}>
            {item.label}<ChevronDown className={cn("size-4 text-muted transition-transform", open === item.label && "rotate-180")} aria-hidden />
          </button>
          {open === item.label && (
            <ul className="fade border-b py-1 pl-4">
              {item.children.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} onClick={onNavigate} aria-current={path === c.href ? "page" : undefined} className="flex min-h-11 items-center text-[0.95rem] text-muted aria-[current=page]:text-accent">{c.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <Link key={item.label} href={item.href!} onClick={onNavigate} aria-current={path === item.href ? "page" : undefined} className={cn(row, "aria-[current=page]:text-accent")}>{item.label}</Link>
      ))}
      <Link href="/contact" onClick={onNavigate} className="flex min-h-12 items-center text-base">Book a Call</Link>
    </nav>
  );
}

/** A disclosure menu: opens on click, closes on Escape, outside click or navigation. */
function Dropdown({ item, open, onToggle }: { item: Item; open: boolean; onToggle: (open: boolean) => void }) {
  return (
    <div className="relative" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) onToggle(false); }}>
      <button type="button" aria-expanded={open} onClick={() => onToggle(!open)} className={button({ variant: "ghost" })}>
        {item.label}<ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden />
      </button>
      {open && (
        <ul className="plate fade absolute left-0 top-full mt-2 w-72 p-2 shadow-2xl">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link href={c.href} onClick={() => onToggle(false)} className="block rounded-lg px-3 py-2.5 hover:bg-bg">
                <span className="block text-sm font-medium">{c.label}</span>
                <span className="block text-xs text-muted">{c.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const root = useRef<HTMLElement>(null);
  const close = () => { setMenu(null); setMobile(false); };

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); setMobile(false); } };
    const click = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setMenu(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("click", click);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("click", click); };
  }, []);

  return (
    <header ref={root} className="sticky top-0 z-40 border-b bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" aria-label="AEGIS home" className="flex min-h-11 items-center" onClick={close}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => item.children
            ? <Dropdown key={item.label} item={item} open={menu === item.label} onToggle={(o) => setMenu(o ? item.label : null)} />
            : <Link key={item.label} href={item.href!} aria-current={path === item.href ? "page" : undefined} className={cn(button({ variant: "ghost" }), "aria-[current=page]:text-fg")}>{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <LinkButton href="/contact" variant="ghost" size="md" className="hidden sm:inline-flex">Book a Call</LinkButton>
          <LinkButton href={LOGIN_URL} size="md">Launch Demo</LinkButton>
          <button type="button" className="grid size-11 place-items-center rounded-lg border lg:hidden" aria-expanded={mobile} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setMobile(!mobile)}>
            {mobile ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      {mobile && <MobileNav path={path} onNavigate={close} />}
    </header>
  );
}
