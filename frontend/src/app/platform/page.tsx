import { LOGIN_URL } from "@/config/app";
import { LinkButton } from "@/components/button";
import { IntelligenceCore } from "@/components/core/intelligence-core";
import { STAGES } from "@/components/core/stages";
import { FinalCta, PageHero, Rows, Section, Shell } from "@/components/layout";
import { AGENTS, AGENT_ORDER } from "@/config/agents";
import { cn } from "@/lib/utils";

export const metadata = { title: "Platform", description: "How AEGIS turns signals into a decision a named person can stand behind." };

const AUTHORITY = [
  { who: "AI agents", can: ["Read copies of events", "Investigate and explain", "Propose an action from a fixed list"], cannot: "Cannot run a consequential action" },
  { who: "Policy, in plain code", can: ["Check the action is allowed", "Decide who must approve", "Re-check approval before anything runs"], cannot: "Cannot be talked round by text in a log" },
  { who: "Your people", can: ["Approve or reject by name", "Require a second approver", "Stop all agent actions"], cannot: "Cannot approve their own request" },
];

export default function Platform() {
  return (
    <Shell>
      <PageHero eyebrow="Platform" title="Machine-speed investigation. Human-speed authority." lead="AEGIS is a defense platform in which agents do the reading and reasoning, and people keep the right to decide.">
        <LinkButton href={LOGIN_URL} arrow>Launch Demo</LinkButton>
        <LinkButton href="/contact" variant="secondary">Book a Call</LinkButton>
      </PageHero>

      <Section eyebrow="Workflow" title="Five stages, one case">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <IntelligenceCore spread={0.8} className="mx-auto max-w-md" />
          <ol className="border-t">
            {STAGES.map((s, i) => (
              <li key={s.name} className="grid gap-1 border-b py-4 sm:grid-cols-[3rem_9rem_1fr]">
                <span className="tabular font-mono text-sm text-muted">{i + 1}</span>
                <h3 className={cn("font-medium", s.by === "You" && "text-accent")}>{s.name}</h3>
                <p className="text-muted">{s.output}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section alt eyebrow="Decision model" title="Who holds which power" lead="Authority is split so that no single part, AI or human, can act unchecked.">
        <div className="grid border-y lg:grid-cols-3 lg:divide-x">
          {AUTHORITY.map((a) => (
            <div key={a.who} className="reveal border-b py-8 last:border-b-0 lg:border-b-0 lg:px-8 lg:first:pl-0">
              <h3 className="text-xl font-semibold">{a.who}</h3>
              <ul className="mt-5 space-y-3 text-muted">{a.can.map((c) => <li key={c}>{c}</li>)}</ul>
              <p className="mt-6 border-t pt-4 text-sm text-accent">{a.cannot}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Agents" title="Eight specialists, each with one job" lead="One coordinates. Seven investigate, advise and verify.">
        <dl className="grid gap-x-10 border-t md:grid-cols-2">
          {AGENT_ORDER.map((k) => (
            <div key={k} className="reveal border-b py-5">
              <dt className="flex items-baseline justify-between gap-3"><span className="text-lg font-medium">{AGENTS[k].name}</span><span className="font-mono text-xs uppercase text-muted">{AGENTS[k].role}</span></dt>
              <dd className="mt-2 text-muted">{AGENTS[k].description}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section alt eyebrow="Built around trust" title="What keeps it safe">
        <Rows items={[
          { title: "Evidence before claims", text: "Findings point at events you can open, and open questions are stated." },
          { title: "Actions off until you enable them", text: "The design starts read-only. Response actions are switched on one at a time." },
          { title: "Out of your traffic", text: "AEGIS works on copies of events. If it stops, your site keeps running." },
        ]} />
        <LinkButton href="/security" variant="secondary" arrow className="mt-10">Read the security principles</LinkButton>
      </Section>
      <FinalCta />
    </Shell>
  );
}
