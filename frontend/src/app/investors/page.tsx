import { LOGIN_URL } from "@/config/app";
import { LinkButton } from "@/components/button";
import { PageHero, Rows, Section, Shell } from "@/components/layout";
import { TEAM, TRACTION } from "@/config/investors";

export const metadata = { title: "Investors", description: "Vision, problem, first customers, differentiation, scope and roadmap for AEGIS." };

function Placeholder({ text }: { text: string }) {
  return <p className="max-w-2xl rounded-xl border border-dashed border-muted/60 p-6 text-muted"><span className="mr-2 font-mono text-xs uppercase text-accent">To be added</span>{text}</p>;
}

const ROADMAP = [
  { when: "Built", title: "Product demo", text: "Client and staff views, approvals, policies, audit trail and simulated attacks.", width: "100%" },
  { when: "Building now", title: "Version one", text: "Login attacks and SQL injection attempts on a live site, with approved response.", width: "45%" },
  { when: "Later", title: "Wider coverage", text: "Cloud and identity connectors, more attack types and private deployment.", width: "8%" },
];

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
          { title: "Commercial model", text: "Intended as a subscription in three plans, with private deployment for larger organizations. Prices are not set." },
          { title: "Initial scope", text: "Two attack types, login attacks and SQL injection, proven before anything broader is promised." },
        ]} />
      </Section>
      <Section alt eyebrow="Roadmap" title="Narrow first, then wider">
        <ol className="space-y-8">
          {ROADMAP.map((r) => (
            <li key={r.title} className="reveal">
              <div className="flex flex-wrap items-baseline justify-between gap-2"><h3 className="text-xl font-medium">{r.title}</h3><p className="font-mono text-xs uppercase text-muted">{r.when}</p></div>
              <div className="mt-3 h-1 rounded bg-line" aria-hidden><div className="h-full rounded bg-accent" style={{ width: r.width }} /></div>
              <p className="mt-3 text-muted">{r.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-muted">Bars show order of work, not measured completion.</p>
      </Section>
      <Section eyebrow="Team" title="Who is building it">
        {TEAM.length ? <ul className="border-t">{TEAM.map((t) => <li key={t.name} className="border-b py-5"><h3 className="text-lg font-medium">{t.name}</h3><p className="text-accent">{t.role}</p><p className="mt-1 text-muted">{t.background}</p></li>)}</ul>
          : <Placeholder text="Founder and team details." />}
      </Section>
      <Section alt eyebrow="Verified traction" title="Only what can be checked">
        {TRACTION.length ? <dl className="grid gap-8 md:grid-cols-3">{TRACTION.map((t) => <div key={t.detail}><dt className="text-4xl font-semibold">{t.metric}</dt><dd className="mt-2 text-muted">{t.detail}</dd></div>)}</dl>
          : <Placeholder text="Test results, pilots and customer evidence. No customers, revenue or performance figures are claimed today." />}
        <LinkButton href="/contact?type=investor" arrow className="mt-10">Contact us about investing</LinkButton>
      </Section>
    </Shell>
  );
}
