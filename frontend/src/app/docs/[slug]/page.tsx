import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Info } from "lucide-react";
import { Toc } from "@/features/docs/toc";
import { notFound } from "next/navigation";
import { ARTICLES, minutes, type Block } from "@/features/docs/articles";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  return { title: article?.title, description: article?.summary };
}

function Render({ block }: { block: Block }) {
  switch (block.type) {
    case "p": return <p>{block.text}</p>;
    case "note": return (
      <div role="note" className="flex gap-3 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-fg">
        <Info className="mt-1 size-4 shrink-0 text-accent" aria-hidden /><p>{block.text}</p>
      </div>
    );
    case "link": return <p><Link href={block.href} className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 text-sm font-medium text-fg hover:border-accent hover:text-accent">{block.label}<ExternalLink className="size-4" aria-hidden /></Link></p>;
    case "ul": return <ul className="space-y-2">{block.items.map((i) => <li key={i} className="flex gap-3"><span className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />{i}</li>)}</ul>;
    case "ol": return (
      <ol>
        {block.items.map((item, n) => (
          <li key={item} className="relative flex gap-4 pb-5 last:pb-0">
            {n < block.items.length - 1 && <span className="absolute left-[0.8rem] top-8 bottom-1 w-px bg-line" aria-hidden />}
            <span className="grid size-[1.65rem] shrink-0 place-items-center rounded-full border border-accent/50 font-mono text-xs text-accent" aria-hidden>{n + 1}</span>
            <span className="text-fg">{item}</span>
          </li>
        ))}
      </ol>
    );
    case "table": return (
      <div tabIndex={0} className="overflow-x-auto rounded-xl border">
        <table className="w-full min-w-md text-left text-sm">
          <thead className="bg-bg-2"><tr>{block.head.map((h) => <th key={h} className="border-b px-4 py-3 font-medium text-fg">{h}</th>)}</tr></thead>
          <tbody>{block.rows.map((r) => <tr key={r[0]} className="border-b last:border-b-0">{r.map((c, i) => <td key={i} className={i === 0 ? "px-4 py-3 align-top text-fg" : "px-4 py-3 align-top"}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const at = ARTICLES.findIndex((a) => a.slug === slug);
  if (at < 0) notFound();
  const article = ARTICLES[at], prev = ARTICLES[at - 1], next = ARTICLES[at + 1];
  const card = "rounded-xl border bg-bg-2 p-4 transition-colors hover:border-accent/60";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-12 xl:grid-cols-[minmax(0,1fr)_14rem]">
      <article className="max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap gap-2">
            <li><Link href="/docs" className="hover:text-fg">Docs</Link></li>
            <li aria-hidden>/</li>
            <li>{article.group}</li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-fg">{article.title}</li>
          </ol>
        </nav>
        <header className="mt-6 border-b pb-6">
          <h1 className="text-3xl font-semibold sm:text-4xl">{article.title}</h1>
          <p className="mt-3 text-lg text-muted">{article.summary}</p>
          <p className="mt-3 font-mono text-xs text-muted">{minutes(article)} min read</p>
        </header>
        {article.sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-10 scroll-mt-24 space-y-4 text-[0.95rem] leading-7 text-muted">
            <h2 className="text-xl font-semibold text-fg">
              <a href={`#${s.id}`} className="group">{s.title}<span className="ml-2 text-accent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden>#</span></a>
            </h2>
            {s.blocks.map((b, i) => <Render key={i} block={b} />)}
          </section>
        ))}
        <nav aria-label="Previous and next article" className="mt-14 grid gap-3 border-t pt-6 sm:grid-cols-2">
          {prev ? <Link href={`/docs/${prev.slug}`} className={card}><span className="flex items-center gap-1.5 text-xs text-muted"><ArrowLeft className="size-3.5" aria-hidden />Previous</span><span className="mt-1 block font-medium">{prev.title}</span></Link> : <span />}
          {next && <Link href={`/docs/${next.slug}`} className={`${card} text-right`}><span className="flex items-center justify-end gap-1.5 text-xs text-muted">Next<ArrowRight className="size-3.5" aria-hidden /></span><span className="mt-1 block font-medium">{next.title}</span></Link>}
        </nav>
      </article>
      <Toc sections={article.sections.map(({ id, title }) => ({ id, title }))} />
    </div>
  );
}
