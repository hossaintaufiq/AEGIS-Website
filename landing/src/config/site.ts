/**
 * All colors and copy for the landing page live here.
 * Only list capabilities that customers can actually get.
 */

export const theme = {
  bg: "#05070a",
  panel: "#0a0d0f",
  fg: "#e8f0ec",
  muted: "#9aa8a2",
  accent: "#00ff9c",
  teal: "#2dd4bf",
  danger: "#ff6b6b",
  warn: "#f5b942",
  line: "rgba(255, 255, 255, 0.08)",
} as const;

export const links = {
  demo: "https://frontend-umber-delta-k9ufs6e4u2.vercel.app/login",
} as const;

export const meta = {
  title: "AEGIS: Autonomous AI defense. Human accountability.",
  description: "AEGIS spots account attacks from inside your app, explains them in plain language, and keeps your team in control.",
};

export const nav = [
  { href: "#product", label: "Product" },
  { href: "#how", label: "How it works" },
  { href: "#use-cases", label: "Use cases" },
  { href: "#faq", label: "FAQ" },
] as const;

export const hero = {
  headline: ["Autonomous AI defense.", "Human accountability."],
  subhead: "AEGIS watches your app from the inside, spots attacks as they happen and explains them in plain language. Your team makes the big calls.",
  primary: "View demo",
  secondary: "See how it works",
  graphPhases: ["Watching sessions", "Connecting the evidence", "One attacker identified", "Threat contained"],
  graphCaption: "simulation",
};

/** The big statement under the hero. Parts marked `mark: true` are highlighted. */
export const statement = {
  label: "What AEGIS is",
  parts: [
    { text: "AEGIS is a " },
    { text: "digital immune system for software.", mark: true },
    { text: " Security that lives inside the application at runtime, with an AI brain that decides per request in milliseconds, and a federated network where an attack on one customer instantly immunizes all of them." },
  ],
};

/** The 3D simulation. Stage titles are in components/inside/world/stages.ts. */
export const inside = {
  title: "Inside AEGIS",
  intro: "Watch how an attack moves through the system, and make the call yourself.",
  stages: [
    "Your shop, accounts and servers, with customers arriving.",
    "Stolen passwords and odd requests start coming in.",
    "AI agents watch, investigate and explain.",
    "The AI stops. A person approves or rejects.",
    "Findings, decision and outcome are kept together.",
  ],
};

export const how = {
  eyebrow: "How it works",
  title: "Live in your app, not at the edge.",
  steps: [
    { name: "Add the library", text: "A few lines in each service. AEGIS starts seeing logins, requests and sensitive actions." },
    { name: "It investigates", text: "It learns what normal looks like for you and connects unusual activity into one case." },
    { name: "You stay in charge", text: "Low-risk containment runs within limits you set. Anything bigger waits for a named person." },
  ],
};

export const features = {
  eyebrow: "Platform",
  title: "Everything your team needs to respond.",
  items: [
    { icon: "eye", title: "Sees inside sessions", text: "Catch attackers who look like a normal, logged-in user." },
    { icon: "link", title: "Follows the attacker", text: "A new IP address does not reset the trail. Activity stays tied to one actor." },
    { icon: "text", title: "Explains itself", text: "What happened, how sure it is, and what is still unknown." },
    { icon: "bolt", title: "Acts within your limits", text: "Challenge, slow down or isolate. You define how far it can go." },
    { icon: "user", title: "Human approval", text: "Consequential actions always have a named decision-maker." },
    { icon: "lock", title: "Append-only record", text: "Every action, by a person or by AEGIS, is logged for your auditors." },
  ],
} as const;

export const useCases = {
  eyebrow: "Use cases",
  title: "Built for teams that can't afford to guess.",
  intro: "From the first odd login to the final decision, here is where AEGIS helps.",
  labels: { signal: "AEGIS sees", response: "Response" },
  items: [
    { who: "Banks and fintech", threat: "Account takeover", text: "Stop a hijacked session before money moves.", signal: "A new device signs in and heads for payout settings.", response: "End the session, with a person approving." },
    { who: "E-commerce", threat: "Credential stuffing", text: "Stop automated login waves without locking out real shoppers.", signal: "Many failed passwords from rotating addresses.", response: "Challenge and slow the automated attempts." },
    { who: "E-commerce", threat: "Fraud from real accounts", text: "Catch misuse that looks like an ordinary signed-in customer.", signal: "Behaviour that does not match what is normal for you.", response: "Ask for extra verification." },
    { who: "Any team", threat: "Returning attackers", text: "A fresh IP address does not give an attacker a fresh start.", signal: "Sessions and devices that belong to one actor.", response: "Keep them linked in the same case." },
    { who: "Enterprise engineering", threat: "Abuse inside your services", text: "Put defense in your own code, where edge tools cannot see.", signal: "Unusual sensitive calls from an authenticated session.", response: "Isolate the affected scope, reversibly." },
    { who: "Risk and compliance", threat: "Audit questions", text: "Show who decided what, and why, without rebuilding the story.", signal: "Every finding, recommendation and decision.", response: "Kept together in an append-only record." },
  ],
};

export const ticker = [
  "Logins", "API requests", "Sensitive actions", "New devices", "Payout changes",
  "Password attempts", "Session behaviour", "Rotating addresses",
];

export const speeds = {
  eyebrow: "Two speeds",
  title: "Fast to react. Careful to reason.",
  intro: "AEGIS works in two places at once, so speed never replaces judgement.",
  paths: [
    { where: "Inside your app", when: "Milliseconds", title: "Reflex", text: "Acts at the moment of the request, only within bounds you approved in advance.", points: ["Challenge a suspicious request", "Slow down automated attempts", "Isolate a session"] },
    { where: "In the AEGIS brain", when: "Seconds", title: "Reasoning", text: "Looks across sessions, works out who is behind them and updates what the reflex should do.", points: ["Link sessions to one actor", "Weigh the evidence", "Write the explanation"] },
  ],
};

export const response = {
  eyebrow: "Response",
  title: "A measured response, not an off switch.",
  intro: "Each step is stronger than the last, so real customers are not locked out by mistake.",
  levels: [
    { name: "Challenge", text: "Ask for extra verification.", tag: "Within your limits" },
    { name: "Slow down", text: "Throttle automated attempts.", tag: "Within your limits" },
    { name: "End session", text: "Cut off a hijacked login.", tag: "Person approves" },
    { name: "Isolate", text: "Contain the affected scope, reversibly.", tag: "Person approves" },
  ],
};

export const faq = {
  eyebrow: "FAQ",
  title: "Questions teams ask first.",
  items: [
    { q: "Does the AI act on its own?", a: "Only for low-risk containment, and only within limits you set. Consequential actions wait for a named person." },
    { q: "How is it installed?", a: "As a library added to your services, a few lines in each, so it can see what happens inside a signed-in session." },
    { q: "How is this different from a firewall?", a: "A firewall watches traffic at the edge. AEGIS is built to watch what a session actually does inside your application." },
    { q: "What can our auditors see?", a: "What was found, what was recommended, who decided and what followed, kept in an append-only record." },
    { q: "Do you ever attack back?", a: "No. Defensive measures run only within your own environment and within applicable law." },
  ],
};

export const cta = {
  title: "See AEGIS in action",
  text: "Built by engineers and researchers from Google and Databricks.",
  button: "View demo",
};

export const footer = {
  notes: [
    "Defensive actions run only within your own environment.",
  ],
};

/** Lines typed faintly into the page background. Addresses are reserved documentation ranges. */
export const terminalLines = [
  "POST /login 198.51.100.7 401",
  "session 7f3a new device",
  "trace 203.0.113.24 -> actor#12",
  "actor#12 linked: 4 sessions",
  "GET /account/payouts flagged",
  "policy: step-up required",
  "containment within limits: ok",
  "record appended #004821",
];
