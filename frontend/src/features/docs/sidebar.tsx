"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { ARTICLES, GROUPS, textOf } from "./articles";

const INDEX = ARTICLES.map((a) => ({ a, text: textOf(a) }));

export function Sidebar() {
  const path = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const q = query.trim().toLowerCase();
  const hits = INDEX.filter((i) => i.text.includes(q)).map((i) => i.a);

  return (
    <nav aria-label="Documentation" className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 w-full items-center justify-between rounded-lg border px-4 text-sm lg:hidden">Browse documentation<ChevronDown className={cn("size-4", open && "rotate-180")} aria-hidden /></button>
      <div className={cn("mt-3 lg:mt-0 lg:block", !open && "hidden")}>
        <label className="flex min-h-11 items-center gap-2 rounded-lg border bg-bg-2 px-3 focus-within:border-accent">
          <Search className="size-4 text-muted" aria-hidden />
          <span className="sr-only">Search documentation</span>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search docs" className="w-full bg-transparent text-sm outline-none placeholder:text-muted" />
        </label>
        <p className="sr-only" role="status">{q ? `${hits.length} results` : ""}</p>
        {hits.length === 0 && <p className="mt-4 text-sm text-muted">Nothing matches “{query}”.</p>}
        {GROUPS.filter((g) => hits.some((a) => a.group === g)).map((g) => (
          <div key={g} className="mt-6">
            <p className="px-3 font-mono text-xs uppercase tracking-widest text-muted">{g}</p>
            <ul className="mt-2">
              {hits.filter((a) => a.group === g).map((a) => (
                <li key={a.slug}><Link href={`/docs/${a.slug}`} onClick={() => setOpen(false)} aria-current={path === `/docs/${a.slug}` ? "page" : undefined}
                  className="flex min-h-10 items-center rounded-md border-l-2 border-transparent px-3 text-sm text-muted hover:text-fg aria-[current=page]:border-accent aria-[current=page]:bg-surface aria-[current=page]:text-fg">{a.title}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
