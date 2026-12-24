import Link from "next/link";
import { Cards, Page, Section } from "@/components/page";
import { Button } from "@/components/button";

export const metadata = { title: "For investors", description: "The problem, the first buyers, where AEGIS stands today and what it still has to prove." };

const STAGES = [
  { when: "Built", title: "Product demo", text: "Client and staff portals, approvals, policies, audit trail and simulated attacks." },
  { when: "Building now", title: "Version one", text: "Login attacks and SQL injection attempts on a live site, with approved response." },
  { when: "Later", title: "Wider coverage", text: "Cloud and identity connectors, more attack types and private installation." },
];

export default function Investors() {
  return (
    <Page title="Round-the-clock security shouldn't need a round-the-clock team" lead="AEGIS does the night shift's reading and hands a person one clear decision.">
      <Section title="The problem" tone="white">
        <Cards items={[
          { title: "Too many alerts", text: "Teams receive more than they can investigate, and attacks do not wait for office hours." },
          { title: "Automation is hard to trust", text: "One wrong automatic block can lock out real customers or stop the business." },
          { title: "Someone must answer", text: "Boards and regulators want to know who decided what, and why." },
        ]} />
      </Section>
      <Section title="Our answer" tone="dark">
        <Cards dark items={[
          { title: "Who buys it first", text: "E-commerce platforms and banks. Attackers go after their logins and databases." },
          { title: "Why approval is the product", text: "AEGIS does not ask you to hand control to an AI. Trust grows one signed decision at a time." },
          { title: "Why start narrow", text: "Two attacks that are measured beat twenty that are promised." },
        ]} />
      </Section>
      <Section title="Where we are">
        <ol className="grid gap-4 md:grid-cols-3">
          {STAGES.map((s, i) => (
            <li key={s.title} className={`border-t-4 pt-4 ${i === 0 ? "border-ink" : i === 1 ? "border-amber" : "border-ink/25"}`}>
              <p className="text-sm text-muted">{s.when}</p>
              <h3 className="mt-1 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section title="What we will show before asking you to believe it" tone="white">
        <ul className="max-w-3xl divide-y divide-line border-y border-line">
          {["Attacks caught and missed, on a written set of test cases", "False alarms on normal traffic", "Time from attack to a case a person can decide", "Proof that one client cannot see another's data", "Cost of the AI work per case"].map((p) => <li key={p} className="py-4">{p}</li>)}
        </ul>
        <p className="mt-6 max-w-2xl text-muted">No customers, revenue or performance results are claimed here. Team and funding details are shared on a call.</p>
        <Button asChild size="lg" className="mt-8"><Link href="/contact">Book a call</Link></Button>
      </Section>
    </Page>
  );
}
