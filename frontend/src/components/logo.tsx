export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
        <circle cx="12" cy="12" r="9" fill="none" stroke="var(--ink)" strokeWidth="5" />
        <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="var(--amber)" strokeWidth="5" />
        <circle cx="12" cy="12" r="3" fill="var(--ink)" />
      </svg>
      <span className="display text-lg tracking-wide">AEGIS</span>
    </span>
  );
}
