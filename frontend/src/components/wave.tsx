/** A slow double wave marking where the footer begins. Each path holds two identical halves, so the drift loops without a seam. */
const BACK = "M0 40C120 8 240 8 360 40S600 72 720 40 960 8 1080 40 1320 72 1440 40 1680 8 1800 40 2040 72 2160 40 2400 8 2520 40 2760 72 2880 40V80H0Z";
const FRONT = "M0 48C240 76 480 76 720 48S1200 20 1440 48C1680 76 1920 76 2160 48S2640 20 2880 48";

export function Wave() {
  return (
    <div aria-hidden className="h-20 overflow-hidden">
      <svg viewBox="0 0 2880 80" preserveAspectRatio="none" className="h-full w-[200%]" fill="none">
        <defs>
          <linearGradient id="wave-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0.2" stopColor="var(--accent)" stopOpacity="0.14" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></linearGradient>
        </defs>
        <g className="wave-slow">
          <path d={BACK} fill="url(#wave-fill)" />
          <path d={BACK.slice(0, BACK.indexOf("V80"))} stroke="var(--accent)" strokeOpacity="0.7" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </g>
        <path d={FRONT} stroke="var(--line-strong)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" className="wave-fast" />
      </svg>
    </div>
  );
}
