"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, House, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { ARTICLES, GROUPS, search } from "./articles";
import { ICONS } from "./icons";

const item = "flex items-center gap-2.5 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-fg aria-[current=page]:bg-accent/10 aria-[current=page]:text-accent";

export function Sidebar() {
  const path = usePathname();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const q = query.trim().toLowerCase();
  const hits = q ? search(q) : [];
  const done = () => { setOpen(false); setQuery(""); };

  // "/" or Ctrl/Cmd + K jumps to search.
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest("input, textarea, [contenteditable]");
      if ((e.key === "/" && !typing) || (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => input.current?.focus());
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);

  return (
    <nav aria-label="Documentation" className="border-b px-4 py-4 lg:sticky lg:top-16 lg:h-[calc(100svh-4rem)] lg:self-start lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-8">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 w-full items-center justify-between rounded-lg border px-4 text-sm lg:hidden">Browse documentation<ChevronDown className={cn("size-4", open && "rotate-180")} aria-hidden /></button>
      <div className={cn("mt-3 lg:mt-0 lg:block", !open && "hidden")}>
        <label className="flex min-h-11 items-center gap-2 rounded-lg border bg-bg-2 px-3 focus-within:border-accent">
          <Search className="size-4 shrink-0 text-muted" aria-hidden />
          <span className="sr-only">Search documentation</span>
          <input ref={input} type="search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape") setQuery(""); }} placeholder="Search docs" className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted" />
          {!query && <kbd aria-hidden className="hidden rounded border px-1.5 font-mono text-[11px] text-muted lg:block">/</kbd>}
        </label>
        <p className="sr-only" role="status">{q ? `${hits.length} results` : ""}</p>

        {q ? (
          <div className="mt-4">
            {hits.length === 0 && <p className="px-3 text-sm text-muted">Nothing matches “{query}”.</p>}
            <ul className="space-y-1">
              {hits.map(({ article, section, snippet }) => (
                <li key={article.slug}>
                  <Link href={`/docs/${article.slug}${section ? `#${section.id}` : ""}`} onClick={done} className="block rounded-lg px-3 py-2 hover:bg-surface">
                    <span className="block text-sm font-medium">{article.title}{section && <span className="font-normal text-muted"> › {section.title}</span>}</span>
                    <span className="mt-0.5 line-clamp-2 block text-xs text-muted">{snippet}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <Link href="/docs" onClick={done} aria-current={path === "/docs" ? "page" : undefined} className={cn(item, "mt-4 min-h-10")}><House className="size-4" aria-hidden />Docs home</Link>
            {GROUPS.map((g) => (
              <div key={g} className="mt-6">
                <p className="px-3 text-xs font-semibold text-fg">{g}</p>
                <ul className="mt-2 space-y-0.5">
                  {ARTICLES.filter((a) => a.group === g).map((a) => {
                    const Icon = ICONS[a.slug];
                    return (
                      <li key={a.slug}>
                        <Link href={`/docs/${a.slug}`} onClick={done} aria-current={path === `/docs/${a.slug}` ? "page" : undefined} className={cn(item, "min-h-10")}>
                          {Icon && <Icon className="size-4 shrink-0" aria-hidden />}{a.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </>
        )}
      </div>
    </nav>
  );
}
