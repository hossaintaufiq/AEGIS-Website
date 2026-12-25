import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Line drawings for the three jobs. Motion is CSS only and stops when reduced motion is on. */
const Watch = () => (
  <>
    {[50, 90, 130, 170, 210].map((y, i) => (
      <g key={y}>
        <path d={`M24 ${y}C120 ${y} 140 130 230 130`} stroke="var(--line-strong)" />
        <path d={`M24 ${y}C120 ${y} 140 130 230 130`} pathLength={100} stroke="var(--accent)" strokeWidth="1.5" className="signal" style={{ animationDelay: `${i * 0.55}s` }} />
      </g>
    ))}
    <circle cx="260" cy="130" r="30" fill="var(--bg)" stroke="var(--accent)" />
    <circle cx="260" cy="130" r="44" stroke="var(--line-strong)" strokeDasharray="3 6" className="turn" />
    <path d="M260 117l12 5v8c0 7-5 12-12 14-7-2-12-7-12-14v-8z" stroke="var(--accent)" />
  </>
);
const Investigate = () => (
  <>
    <path d="M180 62 110 130 70 200M110 130l50 70M180 62l70 68 40 70M250 130l-40 70" stroke="var(--line-strong)" />
    <path d="M180 62 110 130l50 70" stroke="var(--accent)" strokeDasharray="4 5" className="flow" />
    {[[180, 62], [110, 130], [250, 130], [70, 200], [160, 200], [210, 200], [290, 200]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="17" fill="var(--bg-2)" stroke={[[180, 62], [110, 130], [160, 200]].some(([a, b]) => a === x && b === y) ? "var(--accent)" : "var(--line-strong)"} />
    ))}
  </>
);
const Decide = () => (
  <>
    <rect x="64" y="46" width="232" height="168" rx="12" fill="var(--bg-2)" stroke="var(--line-strong)" />
    <path d="M64 82h232" stroke="var(--line-strong)" />
    {[82, 96, 110].map((x) => <circle key={x} cx={x} cy="64" r="3" fill="var(--line-strong)" />)}
    <path d="M86 108h150M86 126h112M86 144h130" stroke="var(--line-strong)" strokeWidth="6" strokeLinecap="round" />
    <rect x="86" y="168" width="90" height="28" rx="14" fill="var(--accent)" />
    <path d="m122 182 6 6 12-12" stroke="var(--bg)" strokeWidth="2.5" pathLength={1} className="tick" />
    <rect x="188" y="168" width="86" height="28" rx="14" stroke="var(--line-strong)" />
  </>
);

const CARDS = [
  { title: "Watches", href: "/platform", art: Watch, text: "Rules and agents follow logins and requests day and night, and raise an alarm with the events behind it." },
  { title: "Investigates", href: "/how-it-works", art: Investigate, text: "Related events are linked into one timeline, with other explanations weighed and open questions stated." },
  { title: "Waits for you", href: "/security", art: Decide, text: "Consequential actions run only after a named person approves. A rejection is just as valid." },
];

export function Capabilities() {
  return (
    <ul className="grid gap-x-6 gap-y-12 lg:grid-cols-3">
      {CARDS.map((c) => (
        <li key={c.title} className="reveal">
          <Link href={c.href} className="group block">
            <span className="grid aspect-[5/4] place-items-center overflow-hidden rounded-xl border transition-colors group-hover:border-accent/50">
              <svg viewBox="0 0 360 260" className="w-full" fill="none" aria-hidden><c.art /></svg>
            </span>
            <span className="mt-6 flex items-center gap-2 font-medium">{c.title}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
            <span className="mt-3 block text-muted">{c.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
