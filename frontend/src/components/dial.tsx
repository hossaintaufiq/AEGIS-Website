import { cn } from "@/lib/utils";

const polar = (r: number, deg: number) => `${(200 + r * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(200 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
const sector = (inner: number, outer: number, from: number, to: number) =>
  `M${polar(outer, from)}A${outer} ${outer} 0 0 1 ${polar(outer, to)}L${polar(inner, to)}A${inner} ${inner} 0 0 0 ${polar(inner, from)}Z`;

/** The shield dial from the design. The amber segment stands proud until a person approves, then seats. */
export function Dial({ approved = false, className }: { approved?: boolean; className?: string }) {
  return (
    <svg viewBox="0 -28 400 468" className={cn("w-full", className)} aria-hidden>
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f5f7" /><stop offset="0.45" stopColor="#6c707a" /><stop offset="1" stopColor="#c9ccd2" /></linearGradient>
        <radialGradient id="face" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#4a4d55" /><stop offset="1" stopColor="#0f1012" /></radialGradient>
        <radialGradient id="dome" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#80848e" /></radialGradient>
        <radialGradient id="shadow"><stop offset="0" stopColor="#000" stopOpacity="0.3" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="200" cy="415" rx="170" ry="20" fill="url(#shadow)" />
      <circle cx="208" cy="208" r="172" fill="#15161a" />
      <circle cx="200" cy="200" r="172" fill="url(#metal)" />
      <circle cx="200" cy="200" r="158" fill="url(#face)" />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={sector(122, 150, i * 22.5 + 2, i * 22.5 + 20.5)} fill="#2b2d33" stroke="#7b7f89" strokeWidth="1.5" />)}
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={sector(64, 112, i * 45 + 3, i * 45 + 42)} fill="url(#face)" stroke="#565a63" strokeWidth="1.5" />)}
      <circle cx="200" cy="200" r="56" fill="url(#metal)" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={sector(34, 50, i * 30 + 4, i * 30 + 26)} fill="#1c1d21" />)}
      <circle cx="200" cy="200" r="30" fill="url(#dome)" />
      <g className="transition-transform duration-700" style={{ transform: approved ? "none" : "translate(18px, -30px)" }}>
        <path d={sector(122, 176, -92, -46)} transform="translate(0 9)" fill="#8a5f00" />
        <path d={sector(122, 176, -92, -46)} fill="var(--amber)" />
      </g>
    </svg>
  );
}
