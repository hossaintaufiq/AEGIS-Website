"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** "On this page", marking the section being read. */
export function Toc({ sections }: { sections: { id: string; title: string }[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const passed = sections.filter((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) < 140);
      setActive((atEnd ? sections.at(-1) : passed.at(-1) ?? sections[0])?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <nav aria-label="On this page" className="hidden xl:sticky xl:top-28 xl:block xl:self-start">
      <p className="text-xs font-semibold">On this page</p>
      <ul className="mt-3 border-l">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined} className={cn("-ml-px block border-l py-1.5 pl-3 text-sm transition-colors", active === s.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-fg")}>{s.title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
