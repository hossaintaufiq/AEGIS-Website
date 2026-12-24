"use client";

import { Terminal } from "lucide-react";
import { setTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Switches the green-on-black "hacker" theme on and off. */
export function ThemeToggle() {
  const on = useTheme() === "matrix";
  return (
    <button type="button" aria-pressed={on} aria-label="Hacker theme" title="Hacker theme" onClick={() => setTheme(on ? "amber" : "matrix")} className={cn("grid size-11 shrink-0 place-items-center rounded-lg border", on && "border-amber text-amber")}>
      <Terminal className="size-5" aria-hidden />
    </button>
  );
}
