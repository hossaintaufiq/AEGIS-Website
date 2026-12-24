import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, type Block } from "@/features/docs/articles";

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
    case "note": return <p className="rounded-lg border-l-2 border-accent bg-surface px-4 py-3 text-fg">{block.text}</p>;
    case "link": return <p><Link href={block.href} className="text-accent underline underline-offset-4">{block.label}</Link></p>;
    case "ul": return <ul className="list-disc space-y-2 pl-5">{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol": return <ol className="list-decimal space-y-2 pl-5">{block.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "table": return (
      <div tabIndex={0} className="overflow-x-auto">
        <table className="w-full min-w-md text-left text-sm">
          <thead><tr>{block.head.map((h) => <th key={h} className="border-b border-muted/60 py-2 pr-4 font-medium text-fg">{h}</th>)}</tr></thead>
          <tbody>{block.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className="border-b py-2.5 pr-4 align-top">{c}</td>)}</tr>)}</tbody>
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
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 xl:grid-cols-[minmax(0,1fr)_13rem]">
      <article className="max-w-2xl">
        <p className="eyebrow">{article.group}</p>
        <h1 className="mt-4 text-4xl font-semibold">{article.title}</h1>
        <p className="mt-4 text-lg text-muted">{article.summary}</p>
        {article.sections.map((s) => (
          <section key={s.id} id={s.id} className="mt-10 scroll-mt-24 space-y-4 text-[1.0313rem] leading-7 text-muted">
            <h2 className="text-2xl font-semibold text-fg">{s.title}</h2>
            {s.blocks.map((b, i) => <Render key={i} block={b} />)}
          </section>
        ))}
        <nav aria-label="Previous and next article" className="mt-14 grid gap-3 border-t pt-6 sm:grid-cols-2">
          {prev ? <Link href={`/docs/${prev.slug}`} className="plate p-4 hover:border-muted"><span className="block text-xs text-muted">Previous</span>{prev.title}</Link> : <span />}
          {next && <Link href={`/docs/${next.slug}`} className="plate p-4 text-right hover:border-muted"><span className="block text-xs text-muted">Next</span>{next.title}</Link>}
        </nav>
      </article>
      <nav aria-label="On this page" className="hidden xl:sticky xl:top-24 xl:block xl:self-start">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">On this page</p>
        <ul className="mt-3 border-l">{article.sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block py-1.5 pl-3 text-sm text-muted hover:text-fg">{s.title}</a></li>)}</ul>
      </nav>
    </div>
  );
}
