/** Decorative code drifting around a short case log. All of it is illustrative, not a real API. */
const SNIPPETS = [
  { code: "watch(session.events)", at: "left-0 top-6", delay: 0 },
  { code: "if (risk > limit) investigate()", at: "left-8 top-1/2", delay: -3 },
  { code: "evidence.link(alert)", at: "left-2 bottom-4", delay: -6 },
  { code: "require(approval.by)", at: "right-0 top-10", delay: -2 },
  { code: "actions: off  // until enabled", at: "right-10 top-1/2", delay: -5 },
  { code: "log.append(outcome)", at: "right-4 bottom-2", delay: -8 },
];

const LOG = [
  ["03:12:04", "alarm raised"],
  ["03:12:41", "evidence linked"],
  ["03:13:02", "brief written"],
  ["03:14:10", "approved by a person"],
  ["03:14:12", "action checked"],
];

export function FooterCode() {
  return (
    <div className="relative grid min-h-80 place-items-center py-14">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden font-mono text-xs text-muted lg:block">
        {SNIPPETS.map((s) => (
          <span key={s.code} className={`drift absolute whitespace-pre rounded-lg border bg-bg-2 px-3 py-2 ${s.at}`} style={{ animationDelay: `${s.delay}s` }}>{s.code}</span>
        ))}
      </div>
      <figure className="relative w-full max-w-md overflow-hidden rounded-xl border bg-bg-2 shadow-[0_0_80px_-30px_var(--accent)]">
        <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
        <figcaption className="flex items-center justify-between border-b px-4 py-2.5 font-mono text-xs text-muted">
          <span>case.log</span><span>Simulated</span>
        </figcaption>
        <ol className="space-y-1.5 p-4 font-mono text-xs">
          {LOG.map(([time, what], i) => (
            <li key={time} className="line flex gap-3" style={{ animationDelay: `${i * 0.7}s` }}>
              <span className="tabular text-muted">{time}</span><span className={i === 3 ? "text-accent" : undefined}>{what}</span>
            </li>
          ))}
          <li aria-hidden className="flex gap-2 pt-1 text-accent">$<span className="caret h-4 w-2 bg-accent" /></li>
        </ol>
      </figure>
    </div>
  );
}
