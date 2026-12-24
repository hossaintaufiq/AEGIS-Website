import { SiteFooter, SiteHeader } from "@/features/marketing/site-chrome";

/** Shared frame for the product pages: header, a titled intro, sections and footer. */
export function Page({ title, lead, children }: { title: string; lead: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-8">
          <h1 className="display max-w-4xl text-4xl sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p>
        </div>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

export function Section({ title, tone = "plain", children }: { title: string; tone?: "plain" | "white" | "dark"; children: React.ReactNode }) {
  return (
    <section className={tone === "dark" ? "on-dark bg-ink py-16 text-white" : tone === "white" ? "bg-surface py-16" : "py-16"}>
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <h2 className="display mb-8 max-w-3xl text-3xl sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function Cards({ items, dark = false }: { items: { title: string; text: string }[]; dark?: boolean }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.title} className={dark ? "rounded bg-ink-soft p-6" : "notch border border-line bg-surface p-6"}>
          <h3 className="text-lg font-semibold">{i.title}</h3>
          <p className={dark ? "mt-2 text-white/75" : "mt-2 text-muted"}>{i.text}</p>
        </li>
      ))}
    </ul>
  );
}
