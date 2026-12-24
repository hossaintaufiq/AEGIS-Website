/** Static exploded diagram: the five layers stacked apart, shown until or instead of 3D. */
export function Exploded({ active = null, dim = false, tone = "#ffb000" }: { active?: number | null; dim?: boolean; tone?: string }) {
  return (
    <svg viewBox="0 0 400 400" className="size-full" aria-hidden fill="none">
      <line x1="200" y1="40" x2="200" y2="360" stroke="#292d35" strokeDasharray="3 6" />
      <circle cx="200" cy="200" r="16" fill="#ffb000" />
      {[0, 1, 2, 3, 4].map((i) => {
        const on = active === i, approval = i === 3;
        return (
          <g key={i} transform={`translate(${on ? 22 : 0} ${72 + i * 64})`} opacity={dim && !on ? 0.35 : 1}>
            <ellipse cx="200" cy="7" rx={150 - i * 8} ry="34" stroke="#171a20" strokeWidth="14" />
            <ellipse cx="200" cy="0" rx={150 - i * 8} ry="34" stroke={on ? tone : approval ? "#a86f00" : "#5a606c"} strokeWidth="12" />
          </g>
        );
      })}
    </svg>
  );
}
