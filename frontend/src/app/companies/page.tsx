import { PageHero, Section, Shell } from "@/components/layout";
import { LinkButton } from "@/components/button";
import { COMPANIES } from "@/config/companies";

export const metadata = { title: "Companies", description: "Companies that have agreed to use AEGIS." };

export default function Companies() {
  return (
    <Shell>
      <PageHero eyebrow="Company" title="Companies that have agreed to use AEGIS" lead="Organizations that want AI to do the investigating, with their own people making the decisions." />
      <Section title="Who is coming on board">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANIES.map((name) => (
            <li key={name} className="reveal grid min-h-28 place-items-center rounded-xl border bg-bg-2/80 px-4 text-center text-lg font-medium transition-colors hover:border-accent/60">{name}</li>
          ))}
        </ul>
        <LinkButton href="/contact?type=enterprise" arrow className="mt-10">Talk to us</LinkButton>
      </Section>
    </Shell>
  );
}
