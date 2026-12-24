import { cn } from "@/lib/utils";

/** A simple per-minute bar chart. Bars over the normal limit are drawn dark. */
export function Bars({ values, limit, label, className }: { values: number[]; limit: number; label: string; className?: string }) {
  const max = Math.max(...values);
  return (
    <div role="img" aria-label={label} className={cn("flex h-40 items-end gap-[3px] border-b border-ink", className)}>
      {values.map((v, i) => <span key={i} className={cn("flex-1 rounded-t-[2px]", v > limit ? "bg-ink" : "bg-ink/35")} style={{ height: `${Math.max((v / max) * 100, 2)}%` }} />)}
    </div>
  );
}
