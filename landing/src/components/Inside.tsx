import { inside } from "@/config/site";
import { Explorer } from "./inside/explorer";
import { Section } from "./ui";

export function Inside() {
  return (
    <Section id="product" title={inside.title} intro={inside.intro}>
      <div className="mx-auto max-w-5xl">
        <Explorer />
      </div>
    </Section>
  );
}
