import { cn } from "@/lib/utils";

const STORY = [
  { time: "3:12", title: "Suspicious logins appear", text: "Password after password is tried against customer accounts.", tone: "red" },
  { time: "3:12", title: "AEGIS investigates", text: "Agents gather the attempts, the addresses and the accounts reached.", tone: "plain" },
  { time: "3:13", title: "The findings are explained", text: "In plain words: stolen passwords are being tested, and two worked.", tone: "plain" },
  { time: "3:14", title: "A person decides", text: "Block 14 addresses and reset 2 passwords: approve or reject.", tone: "amber" },
  { time: "3:14", title: "The outcome is recorded", text: "The decision, the person and what followed are written down together.", tone: "plain" },
];

export function CaseStudy() {
  return (
    <ol className="mt-12 grid lg:grid-cols-5">
      {STORY.map((s) => (
        <li key={s.title} className="relative border-l border-white/20 pb-10 pl-6 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-6 lg:pt-7">
          <span aria-hidden className={cn("absolute -left-[7px] top-1 size-3.5 rotate-45 border lg:-top-[7px] lg:left-0", s.tone === "red" ? "border-[#ff4d4d] bg-[#ff4d4d]" : s.tone === "amber" ? "border-accent bg-accent" : "border-white/50 bg-bg-2")} />
          <p className="tabular font-mono text-xs text-muted">{s.time} am</p>
          <h3 className={cn("mt-2 text-lg font-semibold", s.tone === "amber" && "text-accent")}>{s.title}</h3>
          <p className="mt-2 text-sm text-muted">{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

const PATHS = [
  { name: "Alert-only tools", steps: ["Signal", "Alert", "Waiting for someone", "Manual investigation"], note: "A person is in control, but starts from nothing.", tone: "text-muted" },
  { name: "Unrestricted automation", steps: ["Signal", "Automatic action"], note: "Fast, but no person owns what was done.", tone: "text-muted" },
  { name: "AEGIS", steps: ["Signal", "Investigation", "Explanation", "Your decision", "Action", "Record"], note: "The work is done before you are asked. The decision stays yours.", tone: "text-accent" },
];

export function Comparison() {
  return (
    <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
      {PATHS.map((p) => (
        <div key={p.name} className="grid gap-4 py-7 lg:grid-cols-[15rem_1fr] lg:gap-8">
          <h3 className={cn("font-mono text-sm uppercase tracking-widest", p.tone)}>{p.name}</h3>
          <div>
            <ol className="flex flex-wrap items-center gap-y-2" aria-label={`${p.name}: what happens`}>
              {p.steps.map((s, i) => (
                <li key={s} className="flex items-center">
                  {i > 0 && <span aria-hidden className={cn("h-px w-3 sm:w-6", p.name === "AEGIS" ? "bg-accent" : "bg-white/25")} />}
                  <span className={cn("rounded-sm border px-2.5 py-1.5 text-xs sm:text-sm", s === "Your decision" ? "border-accent bg-accent font-semibold text-bg" : s === "Waiting for someone" ? "border-dashed border-white/40 text-muted" : "border-white/20")}>{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-muted">{p.note}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
