import { useId } from "react";

/** AEGIS as outlined letters that draw themselves in, fading out towards the bottom. */
const LETTERS = [
  "M0 120 40 0H60L100 120H78L70 94H30L22 120Z M36 76H64L50 32Z",
  "M125 0H205V22H147V49H195V71H147V98H205V120H125Z",
  "M325 22H252V98H303V74H275V52H325V120H230V0H325Z",
  "M350 0H372V120H350Z",
  "M397 0H482V22H419V49H482V120H397V98H460V71H397Z",
];

export function Wordmark() {
  const id = useId(); // the hero and the footer both draw it
  return (
    <svg viewBox="-2 -2 486 124" className="mx-auto w-[min(100%,50rem)]" aria-hidden fill="none">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="120">
          <stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      {LETTERS.map((d, i) => <path key={d} d={d} pathLength={1} stroke={`url(#${id})`} strokeWidth="1" className="draw" style={{ animationDelay: `${i * 140}ms` }} />)}
    </svg>
  );
}
