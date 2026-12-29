import { LinkButton } from "@/components/button";
import { PageHero, Rows, Section, Shell } from "@/components/layout";

export const metadata = { title: "Security", description: "The safeguards AEGIS is built on." };

export default function Security() {
  return (
    <Shell>
      <PageHero eyebrow="Security" title="A security tool has to be safe itself" lead="These are the principles AEGIS is built on. The demo shows them on simulated data." />
      <Section title="Control stays with you">
        <Rows items={[
          { title: "A named approver", text: "Nothing consequential happens until a person signs it. Nobody can approve their own request." },
          { title: "A stop switch", text: "One switch halts all agent actions for your organization." },
          { title: "A record that only grows", text: "Entries are added, never edited or removed." },
          { title: "Separate workspaces", text: "Each organization sees only its own data." },
          { title: "Secrets are not kept", text: "Passwords, card numbers and session tokens are rejected or masked as events arrive." },
          { title: "No retaliation", text: "AEGIS defends systems you authorize. It never attacks anyone." },
        ]} />
      </Section>
      <Section alt title="Certification and testing" lead="AEGIS holds no security certification and has no published results from live attacks.">
        <LinkButton href="/contact" variant="secondary">Ask us about it</LinkButton>
      </Section>
    </Shell>
  );
}
