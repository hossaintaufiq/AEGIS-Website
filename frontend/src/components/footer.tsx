import Link from "next/link";
import { COMPANY, CONTACT_EMAIL, LEGAL_LINKS, LOGIN_URL } from "@/config/app";
import { Logo } from "./logo";

const GROUPS = [
  { title: "Product", links: [["Platform", "/platform"], ["Solutions", "/solutions"], ["Pricing", "/pricing"], ["Demo", LOGIN_URL]] },
  { title: "Resources", links: [["Documentation", "/docs"], ["How It Works", "/how-it-works"], ["Security", "/security"]] },
  { title: "Company", links: [["Investors", "/investors"], ["Contact", "/contact"]] },
];

export function Footer() {
  return (
    <footer className="border-t bg-bg-2">
      <div className="mx-auto max-w-[96rem] px-4 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">Autonomous AI cyber defense. Always accountable.</p>
          </div>
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted">{g.title}</h2>
              <ul className="mt-3">{g.links.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-9 items-center text-sm hover:text-amber">{label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-3 border-t pt-6 text-sm text-muted">
          <p>AEGIS{COMPANY && ` by ${COMPANY}`}. In development. The demo runs on simulated, fictional data.</p>
          <ul className="flex flex-wrap gap-4">
            {CONTACT_EMAIL && <li><a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>}
            {LEGAL_LINKS.map((l) => <li key={l.href}><Link className="underline" href={l.href}>{l.label}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
