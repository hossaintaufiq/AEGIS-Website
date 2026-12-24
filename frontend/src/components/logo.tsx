import { ShieldCheck } from "lucide-react";

export function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid size-8 place-items-center rounded-lg bg-accent text-accent-fg"><ShieldCheck className="size-4.5" aria-hidden /></div>
      <p className="text-sm font-semibold leading-tight tracking-wide">AEGIS</p>
    </div>
  );
}
