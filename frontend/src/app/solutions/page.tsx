import { ArrowDown, ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/button";
import { Shell } from "@/components/layout";
import { LOGIN_URL } from "@/config/app";
import { Explorer } from "@/features/solutions/explorer";
import { Industries } from "@/features/solutions/industries";
import { WorldDiagram } from "@/features/solutions/iso";
import { CaseStudy, Comparison } from "@/features/solutions/sections";

export const metadata = { title: "Solutions", description: "See how your business stays protected: from the first suspicious signal to the final human decision." };

const wrap = "mx-auto w-full max-w-[96rem] px-4 sm:px-8";
const h2 = "max-w-4xl text-3xl font-semibold sm:text-5xl";

const ADVANTAGES = [
  ["Machine-speed investigation", "Agents do the gathering and explaining as soon as something looks wrong."],
  ["Human-controlled consequential actions", "A person approves before anything that affects customers or systems."],
  ["Traceable decisions", "What was recommended, who decided and what followed stay together."],
];

export default function Solutions() {
  return (
    <Shell>
      <div className="bg-[#101216]">
        <section className={`${wrap} grid items-center gap-8 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-16`}>
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Solutions · Inside AEGIS</p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-6xl">See how your business stays protected.</h1>
            <p className="mt-6 max-w-xl text-lg text-muted">From the first suspicious signal to the final human decision, discover how AEGIS turns autonomous investigation into accountable action.</p>
            <a href="#inside" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded bg-amber px-6 font-semibold text-bg hover:brightness-110">Explore the system<ArrowDown className="size-4" aria-hidden /></a>
          </div>
          <WorldDiagram labels={false} className="mx-auto w-full max-w-xl" />
        </section>

        <section id="inside" aria-labelledby="inside-title" className="scroll-mt-16 border-t border-white/10 py-10 sm:py-14">
          <div className={wrap}>
            <h2 id="inside-title" className="mb-6 text-2xl font-semibold sm:text-3xl">Inside AEGIS</h2>
            <Explorer />
          </div>
        </section>

        <section aria-labelledby="case-title" className="border-t border-white/10 py-20 sm:py-28">
          <div className={wrap}>
            <h2 id="case-title" className={h2}>One attack. Five stages. One accountable decision.</h2>
            <p className="mt-4 text-muted">A simulated login attack on a fictional shop.</p>
            <CaseStudy />
          </div>
        </section>

        <section aria-labelledby="industry-title" className="border-t border-white/10 bg-[#0d0f13] py-20 sm:py-28">
          <div className={wrap}>
            <h2 id="industry-title" className={h2}>Solutions by industry</h2>
            <Industries />
          </div>
        </section>

        <section aria-labelledby="why-title" className="border-t border-white/10 py-20 sm:py-28">
          <div className={wrap}>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted">Why AEGIS</p>
            <h2 id="why-title" className={`${h2} mt-4`}>AI handles the investigation. People own the decision.</h2>
            <dl className="mt-12 grid gap-10 md:grid-cols-3">
              {ADVANTAGES.map(([t, d], i) => (
                <div key={t}>
                  <span aria-hidden className="block font-mono text-5xl text-white/20">{i + 1}</span>
                  <dt className="mt-4 text-xl font-semibold">{t}</dt>
                  <dd className="mt-2 text-muted">{d}</dd>
                </div>
              ))}
            </dl>
            <Comparison />
          </div>
        </section>

        <section aria-labelledby="end-title" className="border-t border-amber/50 bg-[linear-gradient(180deg,#1c1710,#101216)] py-20">
          <div className={`${wrap} flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`}>
            <h2 id="end-title" className={h2}>See accountability in action.</h2>
            <div className="flex flex-wrap gap-3">
              <LinkButton href={LOGIN_URL}>Launch interactive demo<ArrowRight className="size-4" aria-hidden /></LinkButton>
              <LinkButton href="/contact" variant="secondary">Book a call</LinkButton>
            </div>
          </div>
        </section>
      </div>
    </Shell>
  );
}
