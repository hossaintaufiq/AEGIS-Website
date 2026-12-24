import Link from "next/link";
import { ARTICLES } from "@/features/docs/articles";

export const metadata = { title: "Documentation", description: "Guides to AEGIS, its approval model and the interactive demo." };

export default function DocsHome() {
  return (
    <>
      <p className="eyebrow">Documentation</p>
      <h1 className="mt-4 text-4xl font-semibold">Understand AEGIS</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">What it does, who decides and how to try it.</p>
      <ul className="mt-10 border-t">
        {ARTICLES.map((a) => (
          <li key={a.slug} className="border-b">
            <Link href={`/docs/${a.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[16rem_1fr]">
              <span className="font-medium group-hover:text-accent">{a.title}</span>
              <span className="text-muted">{a.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
