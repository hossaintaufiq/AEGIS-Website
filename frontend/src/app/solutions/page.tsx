import { ArrowDown } from "lucide-react";
import { LinkButton } from "@/components/button";
import { IntelligenceCore } from "@/components/core/intelligence-core";
import { Shell, wrap } from "@/components/layout";
import { LOGIN_URL } from "@/config/app";
import { SegmentTabs } from "@/features/solutions/segment-tabs";
import { Story } from "@/features/solutions/story";
import { cn } from "@/lib/utils";

export const metadata = { title: "Solutions", description: "AI investigates. Humans decide. See how AEGIS turns suspicious activity into a recorded, human decision." };

const VALUE = [
  { term: "Speed", text: "Agents do the initial investigation and prepare a recommendation." },
  { term: "Control", text: "A person owns the consequential decision." },
  { term: "Accountability", text: "The decision and outcome are recorded." },
];

export default function Solutions() {
  return (
    <Shell>
      <section className="relative overflow-hidden">
        <div className="tech-grid absolute inset-0" aria-hidden />
        <div className={cn(wrap, "relative grid grid-cols-[minmax(0,1fr)] items-center gap-6 py-12 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2")}>
          <div>
            <p className="eyebrow rise">AEGIS / Solutions</p>
            <h1 className="rise mt-6 text-5xl font-semibold leading-[1.04] sm:text-7xl" style={{ animationDelay: "80ms" }}>AI investigates. <span className="block text-amber">Humans decide.</span></h1>
            <p className="rise mt-7 max-w-lg text-lg text-muted" style={{ animationDelay: "160ms" }}>AEGIS turns suspicious activity into an explained recommendation. A named person approves consequential actions, and the decision is recorded.</p>
          </div>
          <div className="text-center">
            <div className="relative">
              <div className="glow-amber absolute -inset-8" aria-hidden />
              <IntelligenceCore accent={3} spread={0.4} className="relative mx-auto max-w-[22rem] sm:max-w-lg lg:max-w-[40rem]" />
            </div>
            <a href="#workflow" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg">Explore the workflow<ArrowDown className="size-4" aria-hidden /></a>
          </div>
        </div>
      </section>

      <Story />

      <section aria-labelledby="value-title" className="py-24 sm:py-32">
        <div className={wrap}>
          <h2 id="value-title" className="max-w-4xl text-4xl font-semibold sm:text-6xl">Autonomy without surrendering control.</h2>
          <dl className="mt-14 border-t">
            {VALUE.map((v) => (
              <div key={v.term} className="reveal grid gap-3 border-b py-8 md:grid-cols-[1fr_1.4fr] md:items-baseline">
                <dt className="text-2xl font-medium sm:text-3xl">{v.term}</dt>
                <dd className="text-lg text-muted">{v.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="segments-title" className="border-t bg-bg-2 py-20 sm:py-28">
        <div className={wrap}>
          <h2 id="segments-title" className="max-w-3xl text-3xl font-semibold sm:text-5xl">Who it is meant for</h2>
          <SegmentTabs />
        </div>
      </section>

      <section className="relative overflow-hidden border-t py-24 text-center">
        <div className="glow-amber absolute inset-0" aria-hidden />
        <div className={cn(wrap, "relative")}>
          <h2 className="text-3xl font-semibold sm:text-5xl">See the decision from the inside.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton href={LOGIN_URL} arrow>Launch interactive demo</LinkButton>
            <LinkButton href="/contact" variant="secondary">Book a call</LinkButton>
          </div>
        </div>
      </section>
    </Shell>
  );
}
