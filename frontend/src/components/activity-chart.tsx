/** Events per minute. Values above the normal limit are amber. */
export function ActivityChart({ values, limit, label, className = "h-32" }: { values: number[]; limit: number; label: string; className?: string }) {
  const max = Math.max(...values);
  return (
    <div role="img" aria-label={label} className={`relative flex items-end gap-[2px] border-b ${className}`}>
      <div className="absolute inset-x-0 border-t border-dashed border-muted/50" style={{ bottom: `${(limit / max) * 100}%` }} />
      {values.map((v, i) => <span key={i} className={`flex-1 rounded-t-[1px] ${v > limit ? "bg-accent" : "bg-muted/45"}`} style={{ height: `${Math.max((v / max) * 100, 2)}%` }} />)}
    </div>
  );
}
