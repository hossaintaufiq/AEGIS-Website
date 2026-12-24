"use client";

import { LOGIN_URL } from "@/config/app";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { button, LinkButton } from "./button";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

type Item = { label: string; href?: string; children?: { label: string; href: string; hint: string }[] };

const NAV: Item[] = [
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions" },
  { label: "Resources", children: [{ label: "Documentation", href: "/docs", hint: "Guides to the product and demo" }, { label: "How It Works", href: "/how-it-works", hint: "One case, five stages" }] },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", children: [{ label: "Investors", href: "/investors", hint: "Vision, scope and roadmap" }, { label: "Contact", href: "/contact", hint: "Product, enterprise and investor enquiries" }] },
];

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
      <div className="mx-auto flex h-16 max-w-[96rem] items-center justify-between gap-4 px-4 sm:px-8">
        <Link href="/" aria-label="AEGIS home" className="flex min-h-11 items-center" onClick={close}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => item.children
            ? <Dropdown key={item.label} item={item} open={menu === item.label} onToggle={(o) => setMenu(o ? item.label : null)} />
            : <Link key={item.label} href={item.href!} aria-current={path === item.href ? "page" : undefined} className={cn(button({ variant: "ghost" }), "aria-[current=page]:text-fg")}>{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LinkButton href="/contact" variant="ghost" size="md" className="hidden sm:inline-flex">Book a Call</LinkButton>
          <LinkButton href={LOGIN_URL} size="md">Launch Demo</LinkButton>
          <button type="button" className="grid size-11 place-items-center rounded-lg border lg:hidden" aria-expanded={mobile} aria-controls="mobile-menu" aria-label="Menu" onClick={() => setMobile(!mobile)}>
            {mobile ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      {mobile && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t bg-bg px-5 py-3 lg:hidden">
          {NAV.flatMap((i) => i.children ?? [{ label: i.label, href: i.href! }]).concat({ label: "Book a Call", href: "/contact" } as never).map((l) => (
            <Link key={l.label} href={l.href} onClick={close} className="flex min-h-12 items-center border-b text-base last:border-b-0">{l.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
