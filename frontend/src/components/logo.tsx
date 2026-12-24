/** Five broken rings around a lit centre: the Intelligence Core, flattened. */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden fill="none">
        {[15, 12.4, 9.8, 7.2, 4.8].map((r, i) => (
          <circle key={r} cx="16" cy="16" r={r} stroke={i === 3 ? "#ffb000" : "#8b919d"} strokeWidth="1.3" pathLength="100" strokeDasharray="78 22" transform={`rotate(${i * 67} 16 16)`} />
        ))}
        <circle cx="16" cy="16" r="2.4" fill="#ffb000" />
      </svg>
      <span className="text-[15px] font-semibold tracking-[0.24em]">AEGIS</span>
    </span>
  );
}
