import Link from "next/link";
import { Bars } from "@/components/bars";
import { Button } from "@/components/button";
import { LOGIN_BARS } from "@/features/demo/scenarios";
import { HeroApproval } from "./approval-card";
import { Layers } from "./layers";
import { SiteFooter, SiteHeader } from "./site-chrome";

const wrap = "mx-auto max-w-6xl px-4 sm:px-8";

const CHOICES = [
  { title: "Alert tools tell you", text: "The alert joins a queue. Someone reads it in the morning and starts working out what happened.", verdict: "You have control, but you're late." },
  { title: "Full automation acts for you", text: "It blocks whatever looks wrong, which can include real customers. Afterwards, nobody can say who decided.", verdict: "It's fast, but nobody answers for it." },
];

const REASONS = [
  { title: "Who buys it first", text: "E-commerce platforms and banks. Attackers go after their logins and databases, and they have to explain every action they take." },
  { title: "Why approval is the product", text: "Handing control to an AI is the hard sell in security. AEGIS doesn't ask for it. Trust grows one signed decision at a time." },
  { title: "Where we start", text: "Version one handles two attacks: login attacks and SQL injection. We'd rather prove two than promise twenty." },
];

export function Landing() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <HeroApproval>
          <h1 className="display text-[2.4rem] sm:text-[3.4rem]">Autonomous AI cyber defense. Always accountable.</h1>
          <p className="mt-6 max-w-md text-lg text-muted">AEGIS agents watch, investigate and explain attacks around the clock. Nothing consequential happens until a named person approves it.</p>
        </HeroApproval>

        <section id="why" className="on-dark bg-ink py-20 text-white">
          <div className={wrap}>
            <h2 className="display max-w-3xl text-3xl sm:text-5xl">It&apos;s 3:12 am. Someone is trying stolen passwords on your store. What does your security do?</h2>
            <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_1fr_1.35fr]">
              {CHOICES.map((c) => (
                <article key={c.title} className="flex flex-col rounded bg-ink-soft p-6">
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <p className="mt-3 text-white/75">{c.text}</p>
                  <p className="mt-auto pt-12 font-semibold">{c.verdict}</p>
                </article>
              ))}
              <article className="notch flex flex-col bg-amber p-6 text-ink">
                <h3 className="display text-2xl">AEGIS asks you</h3>
                <p className="mt-3">Agents have already investigated. The right person gets a plain summary, the evidence and one decision to make. Their name goes on it.</p>
                <p className="mt-auto pt-12 font-bold">It works at machine speed, and a person stays in charge.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="how" className="bg-surface"><Layers /></section>

        <section className={`${wrap} grid items-center gap-12 py-20 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <h2 className="display text-4xl sm:text-5xl">Stop an attack yourself</h2>
            <p className="mt-5 max-w-sm text-muted">Pick a login attack or an SQL injection, follow the agents and make the call. The data is simulated and you don&apos;t need an account.</p>
            <Button asChild size="lg" className="mt-6"><Link href="/demo">Try the demo</Link></Button>
          </div>
          <div className="notch overflow-hidden bg-surface shadow-2xl">
            <p className="flex flex-wrap justify-between gap-2 bg-ink px-5 py-3 text-sm text-white"><span>Login attack on Sample Store</span><span className="text-amber">Waiting for approval</span></p>
            <div className="p-5">
              <Bars values={LOGIN_BARS} limit={10} label="Failed logins rising sharply above normal" className="h-32 border-b-0" />
              <p className="mt-4 text-lg">Someone is testing stolen passwords against your customers&apos; accounts. Two of them worked.</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-sm">Block 14 addresses and reset 2 passwords</p>
                <Button asChild variant="amber"><Link href="/demo">Review and approve</Link></Button>
              </div>
            </div>
          </div>
        </section>

        <section id="investors" className="bg-surface py-20">
          <div className={wrap}>
            <h2 className="display max-w-3xl text-3xl sm:text-5xl">Round-the-clock security shouldn&apos;t need a round-the-clock team.</h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {REASONS.map((r) => <div key={r.title}><h3 className="text-lg font-semibold">{r.title}</h3><p className="mt-2 text-muted">{r.text}</p></div>)}
            </div>
            <div className="notch mt-12 flex flex-col gap-6 bg-bg p-6 sm:flex-row sm:items-center sm:justify-between">
              <dl className="grid gap-6 sm:grid-cols-2 sm:gap-16">
                <div><dt className="text-sm text-muted">Today</dt><dd className="font-semibold">Product demo on simulated data</dd></div>
                <div><dt className="text-sm text-muted">Next proof</dt><dd className="font-semibold">Measured results on a live site</dd></div>
              </dl>
              <div className="flex flex-wrap gap-3"><Button asChild variant="outline" size="lg"><Link href="/investors">Read the investor page</Link></Button><Button asChild size="lg"><Link href="/contact">Book a call</Link></Button></div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
