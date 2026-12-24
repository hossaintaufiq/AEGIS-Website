import { LOGIN_URL } from "@/config/app";
import { LinkButton } from "@/components/button";
import { FinalCta, PageHero, Section, Shell } from "@/components/layout";
import { SEGMENTS } from "@/features/solutions/segments";

export const metadata = { title: "Solutions", description: "AEGIS for e-commerce platforms, financial institutions and enterprise technology teams." };

export default function Solutions() {
  return (
    <Shell>
      <PageHero eyebrow="Solutions" title="Where a wrong action costs as much as a slow one" lead="AEGIS is being built first for teams that must act quickly and still explain what they did. These are intended uses, not customer references." />
      {SEGMENTS.map((s, i) => (
        <Section key={s.id} id={s.id} alt={i % 2 === 1} eyebrow={`0${i + 1}`} title={s.name} lead={s.need}>
          <dl className="grid border-t lg:grid-cols-3 lg:divide-x">
            {[["The problem", s.problem], ["Why accountability matters", s.value], ["What you would see", s.experience]].map(([term, text]) => (
              <div key={term} className="border-b py-6 lg:border-b-0 lg:px-8 lg:first:pl-0">
                <dt className="font-mono text-xs uppercase tracking-widest text-amber">{term}</dt>
                <dd className="mt-3 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={LOGIN_URL} size="md" arrow>Launch Demo</LinkButton>
            <LinkButton href="/contact?type=enterprise" variant="secondary" size="md">Talk to us</LinkButton>
          </div>
        </Section>
      ))}
      <FinalCta />
    </Shell>
  );
}
