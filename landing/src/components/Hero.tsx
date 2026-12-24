import { hero } from "@/config/site";
import { HeroBackground } from "./HeroBackground";
import { DemoButton } from "./ui";

const STEP = 0.038; // seconds per typed character

function Typed() {
  const total = hero.headline.join("").replace(/ /g, "").length;
  let i = 0;
  return (
    <h1 className="mt-6 text-[clamp(1.9rem,5.6vw,3.4rem)] font-bold leading-[1.15]">
      <span className="sr-only">{hero.headline.join(" ")}</span>
      <span aria-hidden="true">
        {hero.headline.map((line, l) => (
          <span key={line} className={`block ${l === 1 ? "text-accent [text-shadow:0_0_32px_color-mix(in_srgb,var(--accent)_40%,transparent)]" : ""}`}>
            {line.split(" ").map((word, w) => (
              <span key={w}>
                <span className="inline-block whitespace-nowrap">
                  {[...word].map((ch, c) => {
                    const n = i++;
                    return (
                      <span key={c} className={`type-char ${n === total - 1 ? "is-last" : ""}`} style={{ animationDelay: `${(n * STEP).toFixed(3)}s` }}>
                        {ch}
                      </span>
                    );
                  })}
                </span>{" "}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden">
      <HeroBackground />
      {/* Clicks pass through to the graph except on the buttons. */}
      <div className="pointer-events-none relative mx-auto w-full max-w-5xl bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--bg)_88%,transparent),transparent_70%)] px-5 pb-10 pt-14 text-center sm:px-8 sm:pt-20">
        <Typed />
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-[1.05rem]">{hero.subhead}</p>
        <div className="pointer-events-auto mt-8 inline-flex flex-wrap justify-center gap-3">
          <DemoButton label={hero.primary} />
          <a href="#how" className="inline-flex min-h-12 items-center rounded-lg border border-line bg-bg/70 px-6 font-medium hover:border-accent/50">
            {hero.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
