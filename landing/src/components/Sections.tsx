import { cta, faq, features, footer, how, response, speeds, statement, ticker, useCases } from "@/config/site";
import { Reveal } from "./Reveal";
import { DemoButton, Section } from "./ui";

const icons = {
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zm10 2.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  link: "M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.700l-1 1m2 4a4 4 0 00-5.700 0l-3 3a4 4 0 005.700 5.700l1-1",
  text: "M5 6h14M5 12h14M5 18h9",
  bolt: "M13 3L5 13.5h6L10 21l8-10.500h-6z",
  user: "M12 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zm-7 9c.8-4 3.500-6 7-6s6.200 2 7 6",
  lock: "M6 11h12v9H6zm2.500 0V8a3.500 3.500 0 017 0v3",
} as const;

export function Statement() {
  return (
    <section aria-label={statement.label} className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-20">
      <Reveal>
        <p className="text-balance rounded-3xl bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--bg)_92%,transparent),transparent_75%)] font-display text-base leading-relaxed text-muted sm:text-lg sm:leading-loose">
          {statement.parts.map((p) =>
            p.mark ? (
              <mark key={p.text} className="bg-transparent text-accent">{p.text}</mark>
            ) : (
              <span key={p.text} className="text-fg">{p.text}</span>
            ),
          )}
        </p>
      </Reveal>
    </section>
  );
}

export function How() {
  return (
    <Section id="how" eyebrow={how.eyebrow} title={how.title}>
      <ol className="grid gap-4 md:grid-cols-3">
        {how.steps.map((s, i) => (
          <li key={s.name}>
            <Reveal delay={i * 0.15} className="h-full">
              <div className="card h-full p-6">
                <span className="grid size-10 place-items-center rounded-full border border-accent/60 font-mono text-sm text-accent">{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Features() {
  return (
    <Section id="features" eyebrow={features.eyebrow} title={features.title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.items.map((f, i) => (
          <li key={f.title}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <div className="card h-full p-6">
                <svg viewBox="0 0 24 24" className="size-6 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={icons[f.icon]} />
                </svg>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function UseCases() {
  const { labels } = useCases;
  return (
    <Section id="use-cases" eyebrow={useCases.eyebrow} title={useCases.title} intro={useCases.intro}>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {useCases.items.map((u, i) => (
          <li key={u.threat}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <div className="card flex h-full flex-col p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-teal">{u.who}</p>
                <h3 className="mt-3 text-lg font-semibold">{u.threat}</h3>
                <p className="mb-5 mt-2 text-sm leading-relaxed text-muted">{u.text}</p>
                <dl className="mt-auto space-y-3 border-t border-line pt-4 text-sm">
                  {(["signal", "response"] as const).map((k) => (
                    <div key={k}>
                      <dt className={`font-mono text-[11px] uppercase ${k === "signal" ? "text-warn" : "text-accent"}`}>{labels[k]}</dt>
                      <dd className="mt-1">{u[k]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Ticker() {
  return (
    <div aria-label="What AEGIS watches" role="region" className="overflow-hidden border-y border-line bg-panel/80 py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="ticker">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
            {ticker.map((t) => (
              <li key={t} className="flex items-center gap-3 whitespace-nowrap px-6 font-mono text-xs uppercase tracking-widest text-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />{t}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Speeds() {
  return (
    <Section id="speeds" eyebrow={speeds.eyebrow} title={speeds.title} intro={speeds.intro}>
      <ul className="grid gap-4 md:grid-cols-2">
        {speeds.paths.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 0.12} className="h-full">
              <div className="card h-full p-6">
                <div className="flex items-center justify-between gap-3 font-mono text-xs uppercase">
                  <span className="text-muted">{p.where}</span>
                  <span className={i ? "text-teal" : "text-accent"}>{p.when}</span>
                </div>
                <h3 className={`mt-4 text-xl font-semibold ${i ? "text-teal" : "text-accent"}`}>{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
                  {p.points.map((pt) => <li key={pt} className="flex gap-3"><span aria-hidden="true" className="text-accent">→</span>{pt}</li>)}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Response() {
  return (
    <Section id="response" eyebrow={response.eyebrow} title={response.title} intro={response.intro}>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {response.levels.map((l, i) => (
          <li key={l.name}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="card flex h-full flex-col p-5">
                <div aria-hidden="true" className="flex h-10 items-end gap-1">
                  {response.levels.map((x, j) => <span key={x.name} className={`w-1.5 rounded-sm ${j <= i ? "bg-accent" : "bg-line"}`} style={{ height: `${(j + 1) * 25}%` }} />)}
                </div>
                <h3 className="mt-4 font-semibold">{l.name}</h3>
                <p className="mb-4 mt-1 text-sm leading-relaxed text-muted">{l.text}</p>
                <p className={`mt-auto font-mono text-[11px] uppercase text-teal`}>{l.tag}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Faq() {
  return (
    <Section id="faq" eyebrow={faq.eyebrow} title={faq.title}>
      <div className="mx-auto max-w-3xl space-y-3">
        {faq.items.map((f) => (
          <details key={f.q} className="group rounded-xl border border-line bg-panel/90 px-5 open:border-accent/40">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-[0.95rem] font-medium">
              {f.q}
              <span aria-hidden="true" className="text-lg text-accent transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-4 text-sm leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function Cta() {
  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <div className="rounded-3xl border border-accent/30 bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--accent)_14%,transparent),color-mix(in_srgb,var(--bg)_85%,transparent)_70%)] px-6 py-14 text-center sm:py-16">
          <h2 id="cta-title" className="text-3xl font-bold sm:text-[2.5rem]">{cta.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-muted">{cta.text}</p>
          <div className="mt-9"><DemoButton label={cta.button} size="lg" /></div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg/80">
      <div className="mx-auto max-w-6xl px-5 py-10 text-xs leading-relaxed text-muted sm:px-8">
        <p className="font-pixel text-xs text-fg">AEGIS<span className="text-accent">_</span></p>
        <div className="mt-4 max-w-3xl space-y-2">
          {footer.notes.map((n) => <p key={n}>{n}</p>)}
        </div>
      </div>
    </footer>
  );
}
