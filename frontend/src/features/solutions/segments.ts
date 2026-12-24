export const SEGMENTS = [
  {
    id: "e-commerce", name: "E-commerce platforms",
    need: "Customer accounts and checkout are targets, and blocking the wrong visitor costs a sale.",
    problem: "Stolen-password attempts and probing arrive at any hour. A blunt automatic block can shut out real shoppers during your busiest time.",
    value: "Someone who knows the shop decides, with the affected customers and the undo plan in front of them.",
    experience: "A plain summary of who is being targeted, what AEGIS proposes, and a record to show a customer who asks.",
    signals: ["Failed logins climbing", "Sign-in from a new device", "Account email changed"],
  },
  {
    id: "financial", name: "Financial institutions",
    need: "Every action on an account may need to be explained later, sometimes long after it happened.",
    problem: "Speed matters, but an unexplained automated action is hard to defend to a customer or a reviewer.",
    value: "Each consequential step carries a named approver, and high-impact actions can require two different people.",
    experience: "Evidence attached to each claim, separate roles for analysts, approvers and auditors, and an exportable trail.",
    signals: ["Unusual payout request", "Admin role granted", "Large data export"],
  },
  {
    id: "enterprise", name: "Enterprise technology teams",
    need: "Many systems, many alerts and too few people to investigate them all.",
    problem: "Context is spread across tools, so each investigation starts by gathering the same facts by hand.",
    value: "Agents assemble the case; your team keeps ownership of what changes in production.",
    experience: "One case per incident, what is known and not known, and a stop switch for every agent action.",
    signals: ["New access key created", "Logging disabled", "Request for a secret file"],
  },
] as const;
