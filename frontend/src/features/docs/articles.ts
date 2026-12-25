/** Documentation content as data. Add an article here and it appears in the sidebar, search and pager. */
import { LOGIN_URL } from "@/config/app";

export type Block =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "note"; text: string }
  | { type: "link"; href: string; label: string };
export interface Article { slug: string; group: string; title: string; summary: string; sections: { id: string; title: string; blocks: Block[] }[] }

const p = (text: string): Block => ({ type: "p", text });
const ul = (...items: string[]): Block => ({ type: "ul", items });
const ol = (...items: string[]): Block => ({ type: "ol", items });
const note = (text: string): Block => ({ type: "note", text });
const link = (href: string, label: string): Block => ({ type: "link", href, label });

export const ARTICLES: Article[] = [
  {
    slug: "getting-started", group: "Start here", title: "Getting started", summary: "See AEGIS work in a few minutes, on simulated data.",
    sections: [
      { id: "what-you-need", title: "What you need", blocks: [p("A web browser. The demo has ready-made accounts and needs no installation or connection to your systems."), note("AEGIS is in development. Nothing here protects a live system yet.")] },
      { id: "first-case", title: "Run your first case", blocks: [ol("Open the demo sign-in page.", "Pick a demo account and choose Sign in with SSO.", "Open an incident and follow its evidence.", "Switch to the Approver account and decide a waiting action.", "Find the decision in the audit log."), link(LOGIN_URL, "Open the demo")] },
      { id: "next", title: "Where to go next", blocks: [ul("Product overview explains what AEGIS is.", "Core concepts defines the terms used in a case.", "Human approval model sets out who can decide.")] },
    ],
  },
  {
    slug: "overview", group: "Start here", title: "Product overview", summary: "What AEGIS is for and what exists today.",
    sections: [
      { id: "purpose", title: "Purpose", blocks: [p("AEGIS is an autonomous AI defense platform built around human accountability. Specialized agents watch, investigate and explain suspicious activity. A named person approves consequential actions, and decisions are recorded.")] },
      { id: "today", title: "What exists today", blocks: [ul("A product demo with client and staff views, on simulated data.", "Scripted attack scenarios that stop at an approval step."), p("Live detection and connections to customer systems are still being built.")] },
    ],
  },
  {
    slug: "concepts", group: "Understand", title: "Core concepts", summary: "The words used in every case.",
    sections: [
      { id: "terms", title: "Terms", blocks: [{ type: "table", head: ["Term", "Meaning"], rows: [["Event", "One thing that happened, such as a failed login"], ["Evidence", "Events that support a finding"], ["Case", "One incident with its evidence, explanation and decisions"], ["Proposal", "An action waiting for a decision"], ["Approver", "The named person allowed to decide"], ["Accountability trail", "The log of what happened and who allowed it"]] }] },
      { id: "principles", title: "Principles", blocks: [ul("Claims point to evidence.", "Unknowns are stated.", "Agents propose; people decide.", "Text found in logs is treated as data, never as an instruction.")] },
    ],
  },
  {
    slug: "workflow", group: "Understand", title: "Five-stage workflow", summary: "Watch, Investigate, Explain, Approve, Record.",
    sections: [
      { id: "watch", title: "Watch", blocks: [p("Fixed rules and agents look for suspicious patterns. An alarm opens a case.")] },
      { id: "investigate", title: "Investigate", blocks: [p("Agents collect related events, build a timeline and weigh other explanations.")] },
      { id: "explain", title: "Explain", blocks: [p("The finding is written in plain words with its evidence and open questions.")] },
      { id: "approve", title: "Approve", blocks: [p("A named person accepts or rejects the proposed action. Nothing consequential runs without this.")] },
      { id: "record", title: "Record", blocks: [p("The result is checked and each step is added to the accountability trail.")] },
    ],
  },
  {
    slug: "approvals", group: "Understand", title: "Human approval model", summary: "What needs a signature and what AEGIS can never do.",
    sections: [
      { id: "defaults", title: "Default rules", blocks: [p("A policy that the organization sets decides who must approve, by action and by how critical the system is."), { type: "table", head: ["Action", "Risk", "Default"], rows: [["Alert the security team", "None", "Automatic"], ["End a user's sessions", "Low", "One approval"], ["Block an IP for one hour", "Medium", "One approval"], ["Lock an account", "Medium", "One approval"], ["Remove admin rights", "High", "Two approvals"], ["Delete data or change infrastructure", "Very high", "Never available"]] }] },
      { id: "always", title: "Rules that always hold", blocks: [ul("Nobody can approve their own request.", "A rejection needs a written reason.", "The stop switch blocks every action while it is on.", "Each proposal states its effect and how to undo it.")] },
      { id: "roles", title: "Roles", blocks: [{ type: "table", head: ["Role", "What they do"], rows: [["Client Admin", "Manages users, policies and settings, and can decide"], ["Security Analyst", "Investigates and requests actions, but cannot approve"], ["Approver", "Reviews cases and approves or rejects"], ["Auditor", "Reads the audit log and reports"]] }] },
    ],
  },
  {
    slug: "demo-guide", group: "Use", title: "Demo guide", summary: "Signing in and finding your way round the application demo.",
    sections: [
      { id: "sign-in", title: "Sign in", blocks: [p("The demo lives in the AEGIS application. Pick a demo account on its sign-in page and choose Sign in with SSO. The sign-in is simulated."), link(LOGIN_URL, "Open the demo"), note("All companies, people and events in the demo are fictional. No action affects a real system.")] },
      { id: "walkthrough", title: "A short walkthrough", blocks: [ol("As Client Admin, open the overview.", "Open an incident and follow its evidence links.", "Switch to Approver from the account menu and decide a waiting action.", "Switch back and find the decision in the audit log.")] },
      { id: "shortcuts", title: "Shortcuts", blocks: [ul("Ctrl or Cmd + Shift + D starts a guided tour.", "Ctrl or Cmd + K jumps to any page.", "Reset demo, in the account menu, restores the starting state.")] },
    ],
  },
  {
    slug: "faq", group: "Use", title: "Frequently asked questions", summary: "Short answers to common questions.",
    sections: [
      { id: "firewall", title: "Is AEGIS a firewall?", blocks: [p("No. It works on copies of events, investigates them and proposes a response. It does not sit in your traffic.")] },
      { id: "alone", title: "Can the AI act on its own?", blocks: [p("Alerting your team is automatic. Anything that affects users or systems waits for approval.")] },
      { id: "live", title: "Can I use it on my systems today?", blocks: [p("Not yet. The demo runs on simulated data and live protection is still being built."), link("/contact", "Contact us")] },
      { id: "secrets", title: "What is never stored?", blocks: [p("The design rejects or masks passwords, card numbers and session tokens as events arrive.")] },
    ],
  },
];

export const GROUPS = [...new Set(ARTICLES.map((a) => a.group))];
/** The readable words of a block, for search and reading time. */
const words = (b: Block) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "rows" in b ? [...b.head, ...b.rows.flat()].join(" ") : b.label);
const body = (s: Article["sections"][number]) => `${s.title}. ${s.blocks.map(words).join(" ")}`;

export const minutes = (a: Article) => Math.max(1, Math.round(a.sections.map(body).join(" ").split(/\s+/).length / 200));

/** One result per matching article, pointing at the first section that matches. `q` is lower case. */
export function search(q: string) {
  return ARTICLES.flatMap((article) => {
    const section = article.sections.find((s) => body(s).toLowerCase().includes(q));
    if (!section && !`${article.title} ${article.summary}`.toLowerCase().includes(q)) return [];
    const text = section ? section.blocks.map(words).join(" ") : article.summary;
    const at = Math.max(0, text.toLowerCase().indexOf(q) - 30);
    return [{ article, section, snippet: (at ? "…" : "") + text.slice(at, at + 100) }];
  });
}
