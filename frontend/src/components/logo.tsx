import { ShieldCheck } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <ShieldCheck className="size-7 text-accent drop-shadow-[0_0_8px_var(--accent)]" aria-hidden />
      <p className="text-lg font-bold leading-tight tracking-wide">AEGIS</p>
    </div>
  );
}
