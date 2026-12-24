import { LinkButton } from "@/components/button";
import { PageHero, Section, Shell } from "@/components/layout";
import { COMPARISON, PLANS } from "@/config/pricing";
import { cn } from "@/lib/utils";

export const metadata = { title: "Pricing", description: "Proposed AEGIS plans. Pricing is not final; book a call." };

const FAQ = [
  ["What does it cost?", "Pricing is not finalized. Tell us what you run and we will talk it through."],
  ["Is the demo free?", "Yes. Sign in with one of the demo accounts on the application's login page. It runs on simulated data."],
  ["Can I buy live protection today?", "Not yet. Live detection is still being built, and the plans below describe the intended offer."],
  ["Will the plan contents change?", "They may. The comparison is proposed scope, not a contract."],
];

export default function Pricing() {
  return (
    <Shell>
      <PageHero eyebrow="Pricing" title="Plans that keep the same promise" lead="Every plan is designed around human approval and a record of it. Prices are not set yet." />
      <Section title="Choose by how you work">
        <ul className="grid border-y lg:grid-cols-3">
          {PLANS.map((p) => (
            <li key={p.name} className={cn("flex flex-col border-b p-8 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0", p.recommended && "relative rounded-xl border border-accent bg-surface lg:-my-4")}>
              <p className={cn("font-mono text-xs uppercase tracking-widest", p.recommended ? "text-accent" : "text-muted")}>{p.recommended ? "Recommended" : "Plan"}</p>
              <h3 className="mt-3 text-2xl font-semibold">{p.name}</h3>
              <p className="mt-4 text-xl">{p.price}</p>
              <p className="mb-8 mt-4 text-muted">{p.forWho}</p>
              <LinkButton href="/contact?type=product" variant={p.recommended ? "primary" : "secondary"} className="mt-auto">Book a call</LinkButton>
            </li>
          ))}
        </ul>
      </Section>
      <Section alt title="Compare" lead="Proposed scope for each plan.">
        <div tabIndex={0} className="overflow-x-auto">
          <table className="w-full min-w-xl text-left text-sm">
            <thead><tr><th className="border-b py-3 pr-4 font-medium">Feature</th>{PLANS.map((p) => <th key={p.name} className="border-b py-3 pr-4 font-medium">{p.name}</th>)}</tr></thead>
            <tbody>{COMPARISON.map((r) => <tr key={r.feature}><th scope="row" className="border-b py-3 pr-4 font-normal">{r.feature}</th>{r.plans.map((v, i) => <td key={i} className={cn("border-b py-3 pr-4", v === "Included" ? "text-fg" : "text-muted")}>{v}</td>)}</tr>)}</tbody>
          </table>
        </div>
      </Section>
      <Section title="Questions">
        <div className="max-w-3xl border-t">
          {FAQ.map(([q, a]) => <details key={q} className="border-b"><summary className="flex min-h-14 cursor-pointer items-center font-medium">{q}</summary><p className="pb-5 text-muted">{a}</p></details>)}
        </div>
        <LinkButton href="/contact" arrow className="mt-10">Contact us</LinkButton>
      </Section>
    </Shell>
  );
}
