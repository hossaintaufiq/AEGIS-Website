export const AREAS = ["business", "threat", "agents", "human", "record"] as const;
export type AreaId = (typeof AREAS)[number];
export type Decision = "approved" | "rejected" | null;

export const STAGES: { id: AreaId; title: string; label: string; text: string; see: string; next: string }[] = [
  { id: "business", title: "Business", label: "Your business", text: "This is what AEGIS protects: an online shop, its customer accounts and the servers behind them.", see: "White tokens are ordinary customers arriving at the shop.", next: "Most visitors are customers. Some are not." },
  { id: "threat", title: "Threat", label: "Suspicious activity", text: "Someone starts trying stolen passwords and sending odd requests to the database.", see: "Red blocks are suspicious attempts travelling toward the business.", next: "The AI stations pick up the signal." },
  { id: "agents", title: "Investigation", label: "AI investigation", text: "Three AI stations work on it: one watches, one investigates, one writes a plain explanation.", see: "Tower: watching. Prism: investigating. Slab: explaining.", next: "Their recommendation goes to a person." },
  { id: "human", title: "Human approval", label: "Your decision", text: "The AI stops here. A person reads the recommendation and approves or rejects it.", see: "The closed gate shows that no action can reach the business yet.", next: "Either answer is written down." },
  { id: "record", title: "Accountability", label: "The record", text: "What was found, what was recommended, what the person chose and what happened are kept together.", see: "Each tablet in the archive is one entry. Entries are added, not quietly changed.", next: "The next case starts again at the business." },
];
