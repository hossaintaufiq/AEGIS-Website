import Link from "next/link";
import { CONTACT_EMAIL, COMPANY } from "@/config/app";

export interface LegalSection { title: string; paragraphs: string[] }

export const PROVIDER = COMPANY || "AEGIS";

/** A plain white document page, without the site header, footer or animation. */
export function LegalPage({ title, updated, intro, sections, other }: { title: string; updated: string; intro: string; sections: LegalSection[]; other: { href: string; label: string } }) {
  return (
    <div className="legal min-h-screen bg-white text-neutral-800">
      <header className="border-b border-neutral-200">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between gap-4 px-5">
          <Link href="/" className="font-pixel text-sm text-neutral-900">AEGIS</Link>
          <Link href={other.href} className="text-sm underline underline-offset-4">{other.label}</Link>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
        <h1 className="text-3xl font-semibold text-neutral-950 sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-neutral-600">Last updated: {updated}</p>
        <p className="mt-8 leading-8">{intro}</p>
        {sections.map((s, i) => (
          <section key={s.title} className="mt-10">
            <h2 className="text-xl font-semibold text-neutral-950">{i + 1}. {s.title}</h2>
            {s.paragraphs.map((p) => <p key={p.slice(0, 40)} className="mt-4 leading-8">{p}</p>)}
          </section>
        ))}
        <section className="mt-10 border-t border-neutral-200 pt-8">
          <h2 className="text-xl font-semibold text-neutral-950">Contact</h2>
          <p className="mt-4 leading-8">
            Questions about this document can be sent to {PROVIDER} {CONTACT_EMAIL
              ? <>at <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>
              : <>through our <Link className="underline" href="/contact">contact page</Link>.</>}
          </p>
        </section>
      </main>
    </div>
  );
}
