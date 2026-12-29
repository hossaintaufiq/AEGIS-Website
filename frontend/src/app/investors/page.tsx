import { LOGIN_URL } from "@/config/app";
import { LinkButton } from "@/components/button";
import { PageHero, Rows, Section, Shell } from "@/components/layout";
import { TEAM, TRACTION } from "@/config/investors";

export const metadata = { title: "Investors", description: "Vision, problem, first customers, differentiation and scope of AEGIS." };

export default function Investors() {
  return (
    <Shell>
      <PageHero eyebrow="Investors" title="Accountable autonomy is the product" lead="Our vision: defense that works at machine speed, in which a person still answers for every consequential action.">
        <LinkButton href="/contact?type=investor" arrow>Start a conversation</LinkButton>
        <LinkButton href={LOGIN_URL} variant="secondary">Launch Demo</LinkButton>
      </PageHero>
      <Section eyebrow="Market problem" title="Alerts outnumber the people who can read them" lead="Teams cannot investigate everything, attacks ignore office hours, and buyers are wary of software that acts on its own." >
        <Rows items={[
          { title: "Initial customers", text: "E-commerce platforms, financial institutions and enterprise technology teams that must explain the actions they take." },
          { title: "Differentiation", text: "Human-governed autonomy: evidence on every claim, a named approver and a trail. Not automation for its own sake." },
          { title: "Commercial model", text: "A subscription in three plans, with private deployment for larger organizations." },
          { title: "Initial scope", text: "Two attack types first: login attacks and SQL injection." },
        ]} />
      </Section>
      {TEAM.length > 0 && (
        <Section eyebrow="Team" title="Who is building it">
          <ul className="border-t">{TEAM.map((t) => <li key={t.name} className="border-b py-5"><h3 className="text-lg font-medium">{t.name}</h3><p className="text-accent">{t.role}</p><p className="mt-1 text-muted">{t.background}</p></li>)}</ul>
        </Section>
      )}
      {TRACTION.length > 0 && (
        <Section alt eyebrow="Verified traction" title="Only what can be checked">
          <dl className="grid gap-8 md:grid-cols-3">{TRACTION.map((t) => <div key={t.detail}><dt className="text-4xl font-semibold">{t.metric}</dt><dd className="mt-2 text-muted">{t.detail}</dd></div>)}</dl>
        </Section>
      )}
    </Shell>
  );
}
