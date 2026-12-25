import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ARTICLES, GROUPS } from "@/features/docs/articles";
import { ICONS } from "@/features/docs/icons";

export const metadata = { title: "Documentation", description: "Guides to AEGIS, its approval model and the interactive demo." };

const card = "group rounded-xl border bg-bg-2 transition-colors hover:border-accent/60";
const questions = ARTICLES.find((a) => a.slug === "faq")!.sections;

export default function DocsHome() {
  return (
    <div className="max-w-4xl">
      <p className="eyebrow">Documentation</p>
      <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">Understand AEGIS</h1>
      <p className="mt-3 max-w-2xl text-muted">What it does, who decides and how to try it. Press <kbd className="rounded border px-1.5 font-mono text-xs text-fg">/</kbd> to search.</p>

      <Link href="/docs/getting-started" className={`${card} mt-8 flex flex-wrap items-center justify-between gap-4 p-6`}>
        <span>
          <span className="block text-lg font-semibold">Quickstart</span>
          <span className="mt-1 block text-sm text-muted">Run your first case in the demo, step by step.</span>
        </span>
        <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">Get started<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
      </Link>

      {GROUPS.map((g) => (
        <section key={g} className="mt-10">
          <h2 className="text-sm font-semibold">{g}</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {ARTICLES.filter((a) => a.group === g).map((a) => {
              const Icon = ICONS[a.slug];
              return (
                <li key={a.slug}>
                  <Link href={`/docs/${a.slug}`} className={`${card} flex h-full gap-4 p-5`}>
                    {Icon && <span className="grid size-10 shrink-0 place-items-center rounded-lg border text-accent"><Icon className="size-5" aria-hidden /></span>}
                    <span>
                      <span className="block font-medium group-hover:text-accent">{a.title}</span>
                      <span className="mt-1 block text-sm text-muted">{a.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section className="mt-10">
        <h2 className="text-sm font-semibold">Common questions</h2>
        <ul className="mt-3 divide-y rounded-xl border">
          {questions.map((s) => (
            <li key={s.id}>
              <Link href={`/docs/faq#${s.id}`} className="group flex min-h-12 items-center justify-between gap-4 px-5 text-sm hover:text-accent">
                {s.title}<ArrowRight className="size-4 shrink-0 text-muted group-hover:text-accent" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
