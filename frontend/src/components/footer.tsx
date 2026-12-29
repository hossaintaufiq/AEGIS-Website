import Link from "next/link";
import { COMPANY, CONTACT_EMAIL, LEGAL_LINKS, LOGIN_URL } from "@/config/app";
import { FooterCode } from "./footer-code";
import { Logo } from "./logo";
import { Wave } from "./wave";
import { Wordmark } from "./wordmark";

const GROUPS = [
  { title: "Product", links: [["Platform", "/platform"], ["Solutions", "/solutions"], ["Pricing", "/pricing"], ["Demo", LOGIN_URL]] },
  { title: "Resources", links: [["Documentation", "/docs"], ["How It Works", "/how-it-works"], ["Security", "/security"]] },
  { title: "Company", links: [["Companies", "/companies"], ["Investors", "/investors"], ["Contact", "/contact"]] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <Wave />
      <div aria-hidden className="tech-grid absolute inset-x-0 top-20 h-80" />
      <div className="relative mx-auto max-w-6xl px-4 pb-10 sm:px-8">
        <FooterCode />
        <div className="grid gap-10 border-t pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">Autonomous AI cyber defense. Always accountable.</p>
          </div>
          {GROUPS.map((g) => (
            <div key={g.title}>
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted">{g.title}</h2>
              <ul className="mt-3">{g.links.map(([label, href]) => <li key={href}><Link href={href} className="inline-flex min-h-9 items-center text-sm hover:text-accent">{label}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-14"><Wordmark /></div>
        <div className="mt-6 flex flex-wrap justify-between gap-3 border-t pt-6 text-sm text-muted">
          <p>AEGIS{COMPANY && ` by ${COMPANY}`}. The demo runs on simulated, fictional data.</p>
          <ul className="flex flex-wrap gap-4">
            {CONTACT_EMAIL && <li><a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>}
            {LEGAL_LINKS.map((l) => <li key={l.href}><Link className="underline" href={l.href} target="_blank" rel="noopener">{l.label}</Link></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
