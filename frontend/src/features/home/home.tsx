import { LOGIN_URL } from "@/config/app";
import { Check, FileText, UserRound } from "lucide-react";
import { LinkButton } from "@/components/button";
import { FinalCta, Section, wrap } from "@/components/layout";
import { SEGMENTS } from "@/features/solutions/segments";
import { cn } from "@/lib/utils";
import { Architecture } from "./architecture";
import { Capabilities } from "./capabilities";
import { Preview } from "./preview";
import { TypedLine } from "./typed-line";
import { HeroBackground } from "@/components/backdrop/hero-background";
import { Wordmark } from "@/components/wordmark";

const APPROACHES = [
  { name: "Alert-only tools", lead: "You are told. Then the work starts.", text: "Human teams receive alerts but must investigate them.", speed: "Waits for someone to dig in", owner: "Your team" },
  { name: "Unrestricted automation", lead: "It acts. Then you explain.", text: "Actions happen quickly, but accountability becomes difficult.", speed: "Immediate", owner: "Unclear" },
  { name: "AEGIS", lead: "Investigated first. Decided by a person.", text: "Agents investigate and explain. A named human approves consequential decisions.", speed: "Ready for a decision", owner: "A named person", ours: true },
];

const CHAIN = [
  { icon: FileText, label: "AI recommendation", value: "Block 14 addresses", note: "With the evidence, the effect and how to undo it." },
  { icon: UserRound, label: "Human decision", value: "Approved by name", note: "Nothing runs before this. A rejection is just as valid." },
  { icon: Check, label: "Recorded outcome", value: "Checked and logged", note: "What ran, who allowed it and what happened next." },
];

export function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="tech-grid absolute inset-0" aria-hidden />
        <HeroBackground />
        <div className={cn(wrap, "pointer-events-none relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center py-16 text-center")}>
          <Wordmark />
          <h1 className="rise relative -mt-[2vw] text-[2.5rem] leading-[1.02] sm:text-6xl lg:-mt-6 lg:text-7xl" style={{ animationDelay: "300ms" }}>
            Autonomous AI defense. <TypedLine text="Human accountability." />
          </h1>
          <p className="rise mt-7 max-w-2xl text-lg text-muted" style={{ animationDelay: "400ms" }}>Specialized AI agents monitor, investigate and explain threats around the clock. <strong className="font-medium text-fg">Every consequential decision remains under human control.</strong></p>
          <div className="rise pointer-events-auto mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: "500ms" }}>
            <LinkButton href={LOGIN_URL} arrow>Launch Demo</LinkButton>
            <LinkButton href="/platform" variant="secondary">Explore platform</LinkButton>
          </div>
          <p className="rise mt-8 font-mono text-xs text-muted" style={{ animationDelay: "600ms" }}>In development. The demo runs on simulated data.</p>
        </div>
      </section>

      <Section alt title="Investigation at machine speed, decisions by people">
        <Capabilities />
      </Section>

      <Section alt eyebrow="The problem" title="When threats move fast, who makes the call?">
        <div className="border-t">
          {APPROACHES.map((a) => (
            <article key={a.name} className={cn("reveal grid gap-4 border-b py-8 lg:grid-cols-[14rem_1fr_15rem] lg:gap-10", a.ours && "border-b-accent/60")}>
              <h3 className={cn("font-mono text-sm uppercase tracking-widest", a.ours ? "text-accent" : "text-muted")}>{a.name}</h3>
              <div>
                <p className={cn("text-2xl font-medium sm:text-3xl", !a.ours && "text-muted")}>{a.lead}</p>
                <p className="mt-3 text-muted">{a.text}</p>
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm lg:block lg:space-y-3">
                <div><dt className="text-muted">Response</dt><dd>{a.speed}</dd></div>
                <div><dt className="text-muted">Who answers for it</dt><dd className={a.ours ? "text-accent" : undefined}>{a.owner}</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </Section>

      {/* overflow stays visible so the core can stick while the stages scroll */}
      <Section eyebrow="Intelligence architecture" title={<>Four stages powered by AI. <span className="text-accent">One decision owned by you.</span></>}>
        <Architecture />
      </Section>

      <Section alt eyebrow="Product preview" title="One screen from alarm to signed record" lead="Watch a simulated case play out, then explore the application demo.">
        <Preview />
      </Section>

      <Section eyebrow="Solutions" title="For teams that have to answer for every action">
        <div className="space-y-4">
          {SEGMENTS.map((seg, i) => (
            <article key={seg.id} className="plate reveal grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1fr]">
              <div className={i % 2 ? "lg:order-2" : undefined}>
                <h3 className="text-2xl font-semibold sm:text-3xl">{seg.name}</h3>
                <p className="mt-4 text-muted">{seg.need}</p>
                <LinkButton href={`/solutions#${seg.id}`} variant="secondary" size="md" arrow className="mt-6">How AEGIS fits</LinkButton>
              </div>
              <ul className="space-y-2" aria-label={`Example signals for ${seg.name}`}>
                {seg.signals.map((sig, n) => (
                  <li key={sig} className="flex items-center justify-between gap-4 rounded-lg border bg-bg px-4 py-3 text-sm" style={{ marginLeft: `${n * 1.25}rem` }}>
                    <span>{sig}</span><span className={cn("size-2 shrink-0 rounded-full", n === 2 ? "bg-accent" : "bg-line")} aria-hidden />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section alt eyebrow="Accountability" title="Autonomy without losing control." lead="Named human approval, clear decision context, recorded actions and accountability anyone can follow.">
        <ol className="relative grid gap-6 lg:grid-cols-3">
          <div className="absolute left-6 top-6 h-[calc(100%-3rem)] w-px bg-gradient-to-b from-line via-accent to-line lg:h-px lg:w-[calc(100%-3rem)] lg:bg-gradient-to-r" aria-hidden />
          {CHAIN.map((c, i) => (
            <li key={c.label} className="reveal relative pl-20 lg:pl-0">
              <span className={cn("absolute left-0 top-0 grid size-12 place-items-center rounded-full border bg-bg lg:static", i === 1 && "border-accent text-accent")}><c.icon className="size-5" aria-hidden /></span>
              <p className="font-mono text-xs uppercase tracking-widest text-muted lg:mt-6">{c.label}</p>
              <h3 className="mt-2 text-2xl font-medium">{c.value}</h3>
              <p className="mt-2 text-muted">{c.note}</p>
            </li>
          ))}
        </ol>
      </Section>

      <FinalCta />
    </>
  );
}
