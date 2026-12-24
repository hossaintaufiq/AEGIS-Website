/** Static rendering of the core, shown while 3D loads and where WebGL is unavailable. */
export function CoreFallback({ active = null, spread = 0 }: { active?: number | null; spread?: number }) {
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden fill="none">
      <defs>
        <linearGradient id="ti" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b3f43" /><stop offset="0.45" stopColor="#141618" /><stop offset="1" stopColor="#2a2d31" /></linearGradient>
        <radialGradient id="heart"><stop offset="0" stopColor="var(--fg)" /><stop offset="0.3" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((i) => {
        const r = 172 - i * 27;
        return (
          <g key={i} transform={`translate(${(i - 2) * spread * 8} ${(2 - i) * spread * 14})`}>
            <circle cx="200" cy="200" r={r} stroke={active === i ? "var(--accent)" : "url(#ti)"} strokeWidth="9" pathLength="360" strokeDasharray="104 16" transform={`rotate(${i * 37} 200 200)`} />
            <circle cx="200" cy="200" r={r - 11} stroke="#1f2a26" strokeWidth="3" strokeDasharray="1 7" />
          </g>
        );
      })}
      <circle cx="200" cy="200" r="66" fill="url(#heart)" />
      <circle cx="200" cy="200" r="19" fill="var(--accent-hi)" />
    </svg>
  );
}
