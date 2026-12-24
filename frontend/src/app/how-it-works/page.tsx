import Link from "next/link";
import { Cards, Page, Section } from "@/components/page";
import { Button } from "@/components/button";
import { AGENTS, AGENT_ORDER } from "@/config/agents";

export const metadata = { title: "How it works", description: "From the first suspicious login to a signed decision and a record of it." };

const CASE = [
  { time: "3:12:04", title: "Watch", text: "Failed logins jump far above normal. A fixed rule raises the alarm, so detection does not depend on an AI's mood." },
  { time: "3:12:41", title: "Investigate", text: "Agents collect the events, link the addresses and accounts, and weigh other explanations." },
  { time: "3:13:02", title: "Explain", text: "A short summary is written. Each claim points to an event, and open questions are listed." },
  { time: "3:13:05", title: "Approve", text: "The action is held. The right person sees its effect and how to undo it, then signs yes or no." },
  { time: "3:14:12", title: "Record", text: "The action runs, the result is checked and every step is added to the audit trail." },
];

export default function HowItWorks() {
  return (
    <Page title="From a strange login to a signed decision" lead="AI does the reading and reasoning. Plain code and people hold the authority. This is one night, step by step.">
      <Section title="One case, in order" tone="white">
        <ol className="divide-y divide-line border-y border-line">
          {CASE.map((c) => (
            <li key={c.title} className="grid gap-2 py-5 md:grid-cols-[7rem_12rem_1fr]">
              <span className="tabular font-mono text-sm text-muted">{c.time}</span>
              <h3 className="text-lg font-semibold">{c.title}</h3>
              <p className="text-muted">{c.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-sm text-muted">Times are from the simulated case in the demo.</p>
      </Section>
      <Section title="Eight agents, one job each" tone="dark">
        <Cards dark items={AGENT_ORDER.map((k) => ({ title: AGENTS[k].name, text: AGENTS[k].description }))} />
      </Section>
      <Section title="What the AI is not allowed to do">
        <Cards items={[
          { title: "Invent an action", text: "Actions come from a short list that you enable one at a time." },
          { title: "Run an action itself", text: "A separate step checks the approval before anything changes." },
          { title: "Take orders from logs", text: "Text found in your data is treated as data, never as an instruction." },
        ]} />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link href="/demo">Try it yourself</Link></Button>
          <Button asChild variant="outline" size="lg"><Link href="/security">See the safeguards</Link></Button>
        </div>
      </Section>
    </Page>
  );
}
