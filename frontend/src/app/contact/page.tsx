import { Suspense } from "react";
import { PageHero, Shell, wrap } from "@/components/layout";
import { ContactForm } from "@/features/contact/form";
import { cn } from "@/lib/utils";

export const metadata = { title: "Contact", description: "Product, enterprise, investor and demo enquiries." };

const TOPICS = [
  ["Product", "Whether AEGIS fits what you run."],
  ["Enterprise", "Several teams, review requirements or private deployment."],
  ["Investors", "Scope, roadmap and what still has to be proven."],
  ["Demo", "A guided walk through a simulated case."],
];

export default function Contact() {
  return (
    <Shell>
      <PageHero eyebrow="Contact" title="Talk to the people building it" lead="Book a call, or tell us what you want to protect." />
      <div className={cn(wrap, "grid gap-12 py-16 lg:grid-cols-[1fr_1.3fr]")}>
        <dl className="self-start border-t">{TOPICS.map(([t, d]) => <div key={t} className="border-b py-5"><dt className="font-medium">{t}</dt><dd className="mt-1 text-muted">{d}</dd></div>)}</dl>
        <Suspense fallback={<div className="plate min-h-96" />}><ContactForm /></Suspense>
      </div>
    </Shell>
  );
}
