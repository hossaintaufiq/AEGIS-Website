import { LOGIN_URL } from "@/config/app";
import { LinkButton } from "@/components/button";
import { FinalCta, PageHero, Section, Shell } from "@/components/layout";

export const metadata = { title: "How It Works", description: "One simulated case, from the first suspicious login to the record of a human decision." };

const CASE = [
  { time: "3:12:04", stage: "Watch", title: "Failed logins jump", text: "A fixed rule raises the alarm, so detection does not depend on an AI's judgement.", artifact: "Alarm: failed logins far above normal" },
  { time: "3:12:41", stage: "Investigate", title: "The pieces are connected", text: "Agents collect the events, link addresses and accounts, and consider other explanations.", artifact: "14 addresses, 2 accounts, one shared list" },
  { time: "3:13:02", stage: "Explain", title: "A brief a person can read", text: "Each claim points to an event. What is not known is listed, not guessed.", artifact: "Unknown: where the passwords came from" },
  { time: "3:13:05", stage: "Approve", title: "The work stops and waits", text: "The right person sees the effect and how to undo it, then signs yes or no.", artifact: "Held: block 14 addresses, reset 2 passwords" },
  { time: "3:14:12", stage: "Record", title: "Run, check, write it down", text: "If approved, the action runs, the result is verified and every step joins the trail.", artifact: "Approved by name, action checked" },
];

export default function HowItWorks() {
  return (
    <Shell>
      <PageHero eyebrow="How it works" title="One night, one case, five stages" lead="A simulated login attack, told in order.">
        <LinkButton href={LOGIN_URL} arrow>Launch Demo</LinkButton>
        <LinkButton href="/docs/workflow" variant="secondary">Read the workflow guide</LinkButton>
      </PageHero>
      <Section title="The timeline">
        <ol className="relative ml-2 border-l">
          {CASE.map((c) => (
            <li key={c.stage} className="reveal relative pb-14 pl-8 last:pb-0">
              <span className={`absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 ${c.stage === "Approve" ? "border-accent bg-accent" : "border-muted bg-bg"}`} aria-hidden />
              <p className="tabular font-mono text-sm text-muted">{c.time} · {c.stage}</p>
              <div className="mt-2 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
                <div><h3 className="text-2xl font-medium">{c.title}</h3><p className="mt-2 max-w-xl text-muted">{c.text}</p></div>
                <p className={`plate self-start p-4 font-mono text-sm ${c.stage === "Approve" ? "!border-accent text-accent" : ""}`}>{c.artifact}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <FinalCta title="Make the call yourself." />
    </Shell>
  );
}
