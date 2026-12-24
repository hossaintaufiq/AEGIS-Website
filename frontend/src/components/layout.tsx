import { LOGIN_URL } from "@/config/app";
import { cn } from "@/lib/utils";
import { LinkButton } from "./button";
import { Footer } from "./footer";
import { Header } from "./header";

export const wrap = "mx-auto w-full max-w-[96rem] px-4 sm:px-8";

export function Shell({ children }: { children: React.ReactNode }) {
  return (<><Header /><main id="main">{children}</main><Footer /></>);
}

export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="tech-grid absolute inset-0" aria-hidden />
      <div className={cn(wrap, "relative py-20 sm:py-28")}>
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="rise mt-5 max-w-4xl text-4xl font-semibold sm:text-6xl" style={{ animationDelay: "60ms" }}>{title}</h1>
        <p className="rise mt-6 max-w-2xl text-lg text-muted" style={{ animationDelay: "120ms" }}>{lead}</p>
        {children && <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "180ms" }}>{children}</div>}
      </div>
    </section>
  );
}

export function Section({ eyebrow, title, lead, alt, id, children }: { eyebrow?: string; title: React.ReactNode; lead?: string; alt?: boolean; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", alt && "border-y bg-bg-2")}>
      <div className={wrap}>
        <div className="reveal mb-12 max-w-3xl">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h2 className="text-3xl font-semibold sm:text-5xl">{title}</h2>
          {lead && <p className="mt-5 text-lg text-muted">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Numbered editorial rows, used instead of card grids. */
export function Rows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="border-t">
      {items.map((item, i) => (
        <li key={item.title} className="reveal grid gap-2 border-b py-7 md:grid-cols-[5rem_1fr_1.4fr] md:gap-8">
          <span className="tabular font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="text-xl font-medium">{item.title}</h3>
          <p className="text-muted">{item.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function FinalCta({ title = "Experience AEGIS." }: { title?: string }) {
  return (
    <section className="relative overflow-hidden border-t py-28 text-center sm:py-36">
      <div className="glow-amber absolute inset-0" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber to-transparent" aria-hidden />
      <div className={cn(wrap, "relative")}>
        <h2 className="text-4xl font-semibold sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-muted">AI works at machine speed. Humans remain accountable.</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <LinkButton href={LOGIN_URL} arrow>Launch Demo</LinkButton>
          <LinkButton href="/contact" variant="secondary">Book a Call</LinkButton>
        </div>
      </div>
    </section>
  );
}
