import Link from "next/link";
import { Cards, Page, Section } from "@/components/page";
import { Button } from "@/components/button";

export const metadata = { title: "Security", description: "Who can approve, what AEGIS can touch and how your data is kept apart." };

export default function Security() {
  return (
    <Page title="A security tool has to be safe itself" lead="These are the rules AEGIS is designed around. The demo shows them on simulated data. Live protection is still being built.">
      <Section title="Control stays with you" tone="white">
        <Cards items={[
          { title: "A named approver", text: "Nothing consequential happens until a person signs it. Nobody can approve their own request." },
          { title: "Two people for big changes", text: "High-impact actions can require two different approvers." },
          { title: "A stop switch", text: "One switch halts all actions for your organization at once." },
          { title: "Actions off by default", text: "AEGIS starts read-only. Each response action is enabled separately, with its own key." },
          { title: "A way back", text: "Every proposal states its effect and how to undo it before you decide." },
          { title: "A record nobody edits", text: "The audit trail only grows. You can export it." },
        ]} />
      </Section>
      <Section title="Your data stays yours" tone="dark">
        <Cards dark items={[
          { title: "Kept apart", text: "Each organization has its own workspace and cannot see another's." },
          { title: "Staff locked out by default", text: "To look inside, our staff must open a read-only session with a reason and a time limit. You see it in your log." },
          { title: "Secrets never stored", text: "Passwords, card numbers and session tokens are rejected or masked as events arrive." },
          { title: "Out of your traffic", text: "AEGIS reads copies of your events. If it stops, your site keeps running." },
          { title: "Permission first", text: "No connection is switched on before written permission and a data processing agreement." },
          { title: "No hacking back", text: "AEGIS defends the systems you authorize. It never attacks anyone." },
        ]} />
      </Section>
      <Section title="What we have not proven yet">
        <p className="max-w-2xl text-lg text-muted">AEGIS holds no security certification, and it has no measured results from live attacks yet. We will publish results, including misses and false alarms, once version one has been tested.</p>
        <Button asChild variant="outline" size="lg" className="mt-8"><Link href="/contact">Ask us about it</Link></Button>
      </Section>
    </Page>
  );
}
